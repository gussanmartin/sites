import { Router } from 'express';
import { createLead, getLeads } from '../controllers/LeadController';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Rota pública para captação no site
router.post('/', createLead);

// Rota protegida para listagem no painel admin
router.get('/', authMiddleware, getLeads);

export default router;
