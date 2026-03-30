import { Server } from 'socket.io';
import logger from '../utils/logger';

export const setupVideoSignaling = (io: Server) => {
    io.on('connection', (socket) => {
        // User joins a specific consultation room
        socket.on('join-consultation', (rdvId: string) => {
            const roomName = `consultation_${rdvId}`;
            socket.join(roomName);
            logger.info(`Socket ${socket.id} joined room: ${roomName}`);
            
            // Notify others in the room that a user has joined
            socket.to(roomName).emit('user-joined', { socketId: socket.id });
        });

        // Relay WebRTC signals (offer, answer, ICE candidates)
        socket.on('signal', (data: { room: string; signal: any }) => {
            logger.info(`Relaying signal from ${socket.id} to room ${data.room}`);
            socket.to(data.room).emit('signal', {
                from: socket.id,
                signal: data.signal
            });
        });

        // Handle hanging up
        socket.on('leave-consultation', (rdvId: string) => {
            const roomName = `consultation_${rdvId}`;
            socket.leave(roomName);
            logger.info(`Socket ${socket.id} left room: ${roomName}`);
            socket.to(roomName).emit('user-left', { socketId: socket.id });
        });
    });
};
