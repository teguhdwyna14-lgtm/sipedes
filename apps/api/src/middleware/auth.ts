// Auth middleware - verifikasi JWT dan attach user ke req

import type { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/auth';
import { unauthorized, forbidden } from '../utils/response';
import type { JwtUserPayload } from '../types/auth';

export function authenticate(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    unauthorized(res, 'Token autentikasi tidak ditemukan');
    return;
  }
  const token = header.slice('Bearer '.length).trim();
  try {
    const payload = verifyToken(token);
    if (payload.status !== 'active') {
      forbidden(res, 'Akun belum diverifikasi atau dinonaktifkan');
      return;
    }
    req.user = payload as JwtUserPayload;
    next();
  } catch {
    unauthorized(res, 'Token tidak valid atau kedaluwarsa');
  }
}

export function requireRole(...roles: Array<'warga' | 'petugas' | 'admin'>) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      unauthorized(res);
      return;
    }
    if (!roles.includes(req.user.role)) {
      forbidden(res, 'Peran tidak memiliki akses ke sumber daya ini');
      return;
    }
    next();
  };
}

export const requireStaff = requireRole('petugas', 'admin');

export function requireOperationalRole(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      unauthorized(res);
      return;
    }
    const assignedRoles = req.user.roles ?? [];
    const legacyRoleMatches =
      (roles.includes('super_admin') && req.user.role === 'admin') ||
      (roles.includes('operator_desa') && req.user.role === 'petugas');
    if (!assignedRoles.some((role) => roles.includes(role)) && !legacyRoleMatches) {
      forbidden(res, 'Peran tidak memiliki akses ke sumber daya ini');
      return;
    }
    next();
  };
}

export function requirePermission(...permissions: string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      unauthorized(res);
      return;
    }
    const assigned = new Set(req.user.permissions ?? []);
    if (req.user.role === 'admin') assigned.add('*');
    if (!permissions.some((permission) => assigned.has(permission) || assigned.has('*'))) {
      forbidden(res, 'Akun tidak memiliki izin untuk tindakan ini');
      return;
    }
    next();
  };
}
