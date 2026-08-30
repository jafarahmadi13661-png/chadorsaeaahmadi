import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { findUserByUsernameOrEmail, findUserById, DbUser } from './db';
import { User } from '../src/types';

const JWT_SECRET = process.env.JWT_SECRET || 'chador-ahmadi-secret-jwt-key-2025';
const JWT_EXPIRES_IN = '7d';

export interface AuthenticatedRequest extends Request {
  user?: User;
}

export function generateToken(user: DbUser): string {
  const payload = {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
    name: user.name,
  };
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyPassword(password: string, hash: string): boolean {
  try {
    return bcrypt.compareSync(password, hash);
  } catch (err) {
    console.error('Password compare error:', err);
    return false;
  }
}

export function authMiddleware(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next();
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      return next();
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;
    if (decoded && decoded.id) {
      req.user = {
        id: decoded.id,
        username: decoded.username,
        email: decoded.email,
        name: decoded.name,
        role: decoded.role,
      };
    }
  } catch (err) {
    // Token invalid or expired, continue without user
  }
  next();
}

export function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  if (!req.user) {
    res.status(401).json({
      success: false,
      message: 'لطفاً ابتدا وارد حساب کاربری خود شوید',
    });
    return;
  }
  next();
}

export function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  if (!req.user) {
    res.status(401).json({
      success: false,
      message: 'لطفاً ابتدا وارد حساب کاربری خود شوید',
    });
    return;
  }

  if (req.user.role !== 'admin') {
    res.status(403).json({
      success: false,
      message: 'دسترسی غیرمجاز: این بخش تنها برای مدیر سایت قابل دسترس است',
    });
    return;
  }

  next();
}
