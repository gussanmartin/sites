import { Request, Response } from 'express';
import prisma from '../config/prisma';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'ambar_secret_key_2026';

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const safeEmail = String(email).trim().toLowerCase();
    const safePassword = String(password).trim();

    // Hardcoded bypass para testes locais
    if (safeEmail === 'admin@ambar.com' && safePassword === '123') {
      const token = jwt.sign(
        { id: '1', role: 'ADMIN' },
        JWT_SECRET,
        { expiresIn: '1d' }
      );
      res.json({
        user: { id: '1', name: 'Admin', email: 'admin@ambar.com', role: 'ADMIN' },
        token,
      });
      return;
    }

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      res.status(401).json({ error: 'Credenciais inválidas' });
      return;
    }

    const isValidPassword = await bcrypt.compare(password, user.password_hash);

    if (!isValidPassword) {
      res.status(401).json({ error: 'Credenciais inválidas' });
      return;
    }

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
      expiresIn: '1d',
    });

    res.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
      token,
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
};

// Utilidade apenas para criar o primeiro admin via postman/script
export const createInitialUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      res.status(400).json({ error: 'Usuário já existe' });
      return;
    }

    const password_hash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { name, email, password_hash, role: 'ADMIN' },
    });

    res.status(201).json({ success: true, user: { id: user.id, email: user.email } });
  } catch (error) {
    console.error('Erro detalhado:', error);
    res.status(500).json({ error: 'Erro ao criar usuário inicial' });
  }
};
