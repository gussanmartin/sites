import { Router } from 'express';
import { login, createInitialUser } from '../controllers/AuthController';

const router = Router();

router.post('/login', login);
router.post('/setup', createInitialUser); // Apenas para ambiente dev/inicial

export default router;
