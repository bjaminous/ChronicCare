import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
import patientRoutes from './routes/patient.routes';
import medecinRoutes from './routes/medecin.routes';
import adminRoutes from './routes/admin.routes';
import constanteRoutes from './routes/constante.routes';
import assistantRoutes from './routes/assistant.routes';
import messageRoutes from './routes/messages';
import chatbotRoutes from './routes/chatbot';
import medicalTermsRoutes from './routes/medicalTerms';
import ordonnanceRoutes from './routes/ordonnance.routes';
import logger from './utils/logger';

// Load environment variables
dotenv.config();

const app: Application = express();

// Middleware
app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req: Request, _res: Response, next: NextFunction) => {
    logger.info(`${req.method} ${req.path}`);
    next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/medecins', medecinRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/constantes', constanteRoutes);
app.use('/api/assistant', assistantRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/medical-terms', medicalTermsRoutes);
app.use('/api/ordonnances', ordonnanceRoutes);

// Health check route
app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Root route
app.get('/', (_req: Request, res: Response) => {
    res.status(200).json({
        message: 'VitaCare API',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            patients: '/api/patients',
            medecins: '/api/medecins',
            admin: '/api/admin',
            constantes: '/api/constantes',
            assistant: '/api/assistant',
            messages: '/api/messages',
            ordonnances: '/api/ordonnances',
        },
    });
});

// 404 handler
app.use((_req: Request, res: Response) => {
    res.status(404).json({ error: 'Route not found' });
});

// Error handling middleware
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    logger.error('Unhandled error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
});

export default app;
