import { Request, Response, NextFunction } from 'express';
import { Role } from '@prisma/client';

export const requireRole = (...allowedRoles: Role[]) => {
    return (req: Request, res: Response, next: NextFunction): void => {
        if (!req.user) {
            res.status(401).json({ error: 'Authentication required' });
            return;
        }

        if (!allowedRoles.includes(req.user.role as Role)) {
            res.status(403).json({ error: 'Insufficient permissions' });
            return;
        }

        next();
    };
};

// Shorthand middleware for common roles
export const requirePatient = requireRole(Role.PATIENT);
export const requireMedecin = requireRole(Role.MEDECIN);
export const requireAdmin = requireRole(Role.ADMIN);
export const requireMedecinOrAdmin = requireRole(Role.MEDECIN, Role.ADMIN);
