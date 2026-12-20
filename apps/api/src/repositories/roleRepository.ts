import { getDb } from '../db/connection';
import type { QueryParams } from '../db/types';

export interface RoleRow {
  id: number;
  name: string;
  description: string | null;
}

export interface PermissionRow {
  id: number;
  code: string;
  description: string | null;
}

export const roleRepository = {
  async listRoles(): Promise<RoleRow[]> {
    const db = await getDb();
    return db.query<RoleRow>('SELECT id, name, description FROM roles ORDER BY name');
  },

  async listPermissions(): Promise<PermissionRow[]> {
    const db = await getDb();
    return db.query<PermissionRow>('SELECT id, code, description FROM permissions ORDER BY code');
  },

  async getRolesForUser(userId: number): Promise<string[]> {
    const db = await getDb();
    const rows = await db.query<{ name: string }>(
      `SELECT r.name
       FROM user_roles ur
       JOIN roles r ON r.id = ur.role_id
       WHERE ur.user_id = ?
       ORDER BY r.name`,
      [userId]
    );
    return rows.map((row) => row.name);
  },

  async getPermissionsForUser(userId: number): Promise<string[]> {
    const db = await getDb();
    const rows = await db.query<{ code: string }>(
      `SELECT DISTINCT p.code
       FROM user_roles ur
       JOIN role_permissions rp ON rp.role_id = ur.role_id
       JOIN permissions p ON p.id = rp.permission_id
       WHERE ur.user_id = ?
       ORDER BY p.code`,
      [userId]
    );
    return rows.map((row) => row.code);
  },

  async replaceUserRoles(userId: number, roleNames: string[]): Promise<void> {
    const db = await getDb();
    await db.execute('DELETE FROM user_roles WHERE user_id = ?', [userId]);
    for (const roleName of roleNames) {
      const rows = await db.query<{ id: number }>('SELECT id FROM roles WHERE name = ? LIMIT 1', [roleName]);
      if (!rows[0]) continue;
      await db.execute(
        'INSERT INTO user_roles (user_id, role_id) VALUES (?, ?)',
        [userId, rows[0].id] as QueryParams
      );
    }
  },
};
