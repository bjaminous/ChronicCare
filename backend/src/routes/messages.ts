/**
 * messages.ts
 * Routes for the Patient ↔ Médecin messaging system.
 * All routes require a valid JWT (enforced by authMiddleware).
 * Both patients and doctors share the same endpoints — the controller
 * logic uses req.user.userId to scope results correctly.
 */
import { Router } from 'express';
import { MessageController } from '../controllers/messageController';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Protect every message route with JWT authentication
router.use(authMiddleware);

/**
 * GET /api/messages/conversations
 * Returns all unique conversation partners for the logged-in user,
 * with last message preview and unread count.
 */
router.get('/conversations', MessageController.getConversations);

/**
 * GET /api/messages/conversation/:userId
 * Returns the full message thread between the logged-in user and :userId.
 * The controller auto-marks received messages as read.
 */
router.get('/conversation/:userId', MessageController.getConversation);

/**
 * POST /api/messages
 * Sends a new message.
 * Body: { receiverId: number, content: string, subject?: string }
 */
router.post('/', MessageController.sendMessage);

/**
 * PUT /api/messages/:id/read
 * Marks a single message as read (receiver only).
 */
router.put('/:id/read', MessageController.markAsRead);

/**
 * GET /api/messages/contacts
 * Returns all possible chat contacts for the logged-in user:
 *   PATIENT  → all doctors in the DB (with specialization)
 *   MEDECIN  → all assigned patients (or all patients)
 */
router.get('/contacts', MessageController.getContacts);

export default router;
