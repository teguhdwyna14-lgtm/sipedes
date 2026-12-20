// User routes - manajemen pengguna oleh admin/staff

import { Router } from 'express';
import { userController } from '../controllers/userController';
import { requireStaff, requirePermission } from '../middleware/auth';

export const userRouter = Router();

// Catatan: authenticate sudah diterapkan di routes/index.ts untuk /users

// Master role dan permission untuk Super Admin
userRouter.get('/roles', requirePermission('accounts.roles'), userController.listRoles);
userRouter.get('/permissions', requirePermission('accounts.roles'), userController.listPermissions);

// List semua user (staff)
userRouter.get('/', requireStaff, userController.list);

// Ambil satu user by id (staff)
userRouter.get('/:id', requireStaff, userController.get);

// Update status user (admin)
userRouter.patch('/:id/status', requirePermission('accounts.status'), userController.updateStatus);

// Update role user (admin)
userRouter.patch('/:id/role', requirePermission('accounts.roles'), userController.updateRole);

// Super Admin mengatur satu atau lebih role operasional pada akun
userRouter.patch('/:id/operational-roles', requirePermission('accounts.roles'), userController.updateOperationalRoles);

// Hapus user (admin)
userRouter.delete('/:id', requirePermission('accounts.delete'), userController.remove);
