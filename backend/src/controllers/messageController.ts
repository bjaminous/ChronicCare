/**
 * messageController.ts
 * Handles all messaging operations between patients and doctors.
 * All routes are protected by JWT middleware (set in messages.ts).
 */
import { Request, Response } from 'express';
import prisma from '../config/database';
import logger from '../utils/logger';

export class MessageController {
    // -----------------------------------------------------------------------
    // GET /api/messages/conversations
    // Returns a list of unique conversation partners for the logged-in user,
    // with the last message preview and unread count for each.
    // -----------------------------------------------------------------------
    static async getConversations(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const currentUserId = req.user.userId;

            // Fetch all messages where the current user is sender OR receiver
            const messages = await prisma.message.findMany({
                where: {
                    OR: [{ senderId: currentUserId }, { receiverId: currentUserId }],
                },
                orderBy: { createdAt: 'desc' },
                include: {
                    sender: {
                        select: { id: true, firstName: true, lastName: true, role: true },
                    },
                },
            });

            // Build a map of partnerId → latest message summary
            const conversationMap = new Map<
                number,
                {
                    partnerId: number;
                    partnerFirstName: string;
                    partnerLastName: string;
                    partnerRole: string;
                    lastMessage: string;
                    lastMessageAt: Date;
                    unreadCount: number;
                }
            >();

            // We also need receiver info (sender relation exists but receiver doesn't have a relation)
            // Collect all unique partner IDs first, then fetch their info in bulk
            const partnerIds = new Set<number>();
            messages.forEach((msg) => {
                const partnerId =
                    msg.senderId === currentUserId ? msg.receiverId : msg.senderId;
                partnerIds.add(partnerId);
            });

            // Fetch partner user details in one query
            const partners = await prisma.user.findMany({
                where: { id: { in: Array.from(partnerIds) } },
                select: { id: true, firstName: true, lastName: true, role: true },
            });
            const partnerMap = new Map(partners.map((p) => [p.id, p]));

            // Process messages (already sorted desc, so first occurrence = latest)
            messages.forEach((msg) => {
                const partnerId =
                    msg.senderId === currentUserId ? msg.receiverId : msg.senderId;

                if (!conversationMap.has(partnerId)) {
                    const partner = partnerMap.get(partnerId);
                    if (!partner) return;

                    conversationMap.set(partnerId, {
                        partnerId: partner.id,
                        partnerFirstName: partner.firstName,
                        partnerLastName: partner.lastName,
                        partnerRole: partner.role,
                        lastMessage: msg.content,
                        lastMessageAt: msg.createdAt,
                        unreadCount: 0,
                    });
                }

                // Count unread messages sent TO the current user
                if (msg.receiverId === currentUserId && !msg.isRead) {
                    const conv = conversationMap.get(partnerId)!;
                    conv.unreadCount += 1;
                }
            });

            res.status(200).json(Array.from(conversationMap.values()));
        } catch (error: any) {
            logger.error('Get conversations error:', error);
            res.status(500).json({ error: 'Failed to fetch conversations' });
        }
    }

    // -----------------------------------------------------------------------
    // GET /api/messages/conversation/:userId
    // Returns all messages exchanged between the logged-in user and :userId.
    // Security: only the sender or receiver can access the conversation.
    // -----------------------------------------------------------------------
    static async getConversation(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const currentUserId = req.user.userId;
            const otherUserId = parseInt(req.params.userId, 10);

            if (isNaN(otherUserId)) {
                res.status(400).json({ error: 'Invalid user ID' });
                return;
            }

            // Verify the other user exists
            const otherUser = await prisma.user.findUnique({
                where: { id: otherUserId },
                select: { id: true, firstName: true, lastName: true, role: true },
            });

            if (!otherUser) {
                res.status(404).json({ error: 'User not found' });
                return;
            }

            // Fetch the conversation thread (messages between both users)
            const messages = await prisma.message.findMany({
                where: {
                    OR: [
                        { senderId: currentUserId, receiverId: otherUserId },
                        { senderId: otherUserId, receiverId: currentUserId },
                    ],
                },
                orderBy: { createdAt: 'asc' }, // chronological order for chat view
                include: {
                    sender: {
                        select: { id: true, firstName: true, lastName: true, role: true },
                    },
                },
            });

            // Auto-mark received messages as read in the background
            const unreadIds = messages
                .filter((m) => m.receiverId === currentUserId && !m.isRead)
                .map((m) => m.id);

            if (unreadIds.length > 0) {
                // Fire-and-forget: don't block the response
                prisma.message
                    .updateMany({
                        where: { id: { in: unreadIds } },
                        data: { isRead: true },
                    })
                    .catch((err) => logger.error('Auto mark-read error:', err));
            }

            res.status(200).json({ messages, partner: otherUser });
        } catch (error: any) {
            logger.error('Get conversation error:', error);
            res.status(500).json({ error: 'Failed to fetch conversation' });
        }
    }

    // -----------------------------------------------------------------------
    // POST /api/messages
    // Sends a new message from the logged-in user to a receiver.
    // Body: { receiverId, content, subject? }
    // -----------------------------------------------------------------------
    static async sendMessage(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const { receiverId, content, subject } = req.body;

            // Validate required fields
            if (!receiverId || !content) {
                res.status(400).json({ error: 'receiverId and content are required' });
                return;
            }

            const receiverIdNum = parseInt(receiverId, 10);
            if (isNaN(receiverIdNum)) {
                res.status(400).json({ error: 'Invalid receiverId' });
                return;
            }

            // Prevent messaging oneself
            if (receiverIdNum === req.user.userId) {
                res.status(400).json({ error: 'Cannot send a message to yourself' });
                return;
            }

            // Verify receiver exists
            const receiver = await prisma.user.findUnique({
                where: { id: receiverIdNum },
                select: { id: true, firstName: true, lastName: true, role: true },
            });

            if (!receiver) {
                res.status(404).json({ error: 'Receiver not found' });
                return;
            }

            // Create the message
            const message = await prisma.message.create({
                data: {
                    senderId: req.user.userId,
                    receiverId: receiverIdNum,
                    content: content.trim(),
                    subject: subject?.trim() || null,
                },
                include: {
                    sender: {
                        select: { id: true, firstName: true, lastName: true, role: true },
                    },
                },
            });

            logger.info(
                `Message sent: user ${req.user.userId} → user ${receiverIdNum}`
            );
            res.status(201).json(message);
        } catch (error: any) {
            logger.error('Send message error:', error);
            res.status(500).json({ error: 'Failed to send message' });
        }
    }

    // -----------------------------------------------------------------------
    // PUT /api/messages/:id/read
    // Marks a specific message as read.
    // Security: only the intended receiver may mark it as read.
    // -----------------------------------------------------------------------
    static async markAsRead(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const messageId = parseInt(req.params.id, 10);
            if (isNaN(messageId)) {
                res.status(400).json({ error: 'Invalid message ID' });
                return;
            }

            // Fetch the message to verify ownership
            const message = await prisma.message.findUnique({
                where: { id: messageId },
            });

            if (!message) {
                res.status(404).json({ error: 'Message not found' });
                return;
            }

            // Only the receiver can mark as read
            if (message.receiverId !== req.user.userId) {
                res.status(403).json({ error: 'Only the receiver can mark a message as read' });
                return;
            }

            const updated = await prisma.message.update({
                where: { id: messageId },
                data: { isRead: true },
            });

            res.status(200).json(updated);
        } catch (error: any) {
            logger.error('Mark as read error:', error);
            res.status(500).json({ error: 'Failed to mark message as read' });
        }
    }

    // -----------------------------------------------------------------------
    // GET /api/messages/contacts
    // Returns all potential messaging contacts for the logged-in user:
    //   PATIENT  → all doctors (users with role MEDECIN) with specialization
    //   MEDECIN  → all patients (users with role PATIENT) assigned to them,
    //              or all patients if none are assigned
    // -----------------------------------------------------------------------
    static async getContacts(req: Request, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({ error: 'Not authenticated' });
                return;
            }

            const currentUserId = req.user.userId;
            const currentUser = await prisma.user.findUnique({
                where: { id: currentUserId },
                select: { role: true, medecin: { select: { id: true } } },
            });

            if (!currentUser) {
                res.status(404).json({ error: 'User not found' });
                return;
            }

            if (currentUser.role === 'PATIENT') {
                // Return all doctors with their specialization
                const doctors = await prisma.user.findMany({
                    where: { role: 'MEDECIN' },
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        role: true,
                        medecin: { select: { specialization: true, licenseNumber: true } },
                    },
                    orderBy: [{ lastName: 'asc' }, { firstName: 'asc' }],
                });
                res.status(200).json(doctors);
                return;
            }

            if (currentUser.role === 'MEDECIN') {
                // Return patients assigned to this doctor (or all patients if none assigned)
                const medecinId = currentUser.medecin?.id;
                const patients = await prisma.user.findMany({
                    where: {
                        role: 'PATIENT',
                        ...(medecinId
                            ? { patient: { assignedMedecinId: medecinId } }
                            : {}),
                    },
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        role: true,
                        patient: {
                            select: {
                                dateOfBirth: true,
                                chronicDiseases: true,
                                bloodType: true,
                            },
                        },
                    },
                    orderBy: [{ lastName: 'asc' }, { firstName: 'asc' }],
                });
                res.status(200).json(patients);
                return;
            }

            // ADMIN or other roles: return empty list
            res.status(200).json([]);
        } catch (error: any) {
            logger.error('Get contacts error:', error);
            res.status(500).json({ error: 'Failed to fetch contacts' });
        }
    }
}
