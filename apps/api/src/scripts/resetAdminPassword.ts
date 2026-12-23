import { closeDb, getDb } from '../db/connection';
import { hashPassword } from '../utils/auth';

async function resetAdminPassword(): Promise<void> {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) {
    throw new Error('Set ADMIN_PASSWORD di environment sebelum menjalankan perintah ini.');
  }
  if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    throw new Error('Password harus minimal 8 karakter dan mengandung huruf serta angka.');
  }

  const db = await getDb();
  try {
    const admins = await db.query<{ id: number }>(
      'SELECT id FROM users WHERE email = ? AND role = ? LIMIT 1',
      ['admin@sipedes.local', 'admin']
    );
    if (!admins[0]) {
      throw new Error('Akun admin demo tidak ditemukan. Jalankan db:seed terlebih dahulu.');
    }

    const passwordHash = await hashPassword(password);
    await db.execute(
      'UPDATE users SET password_hash = ?, password_changed_at = CURRENT_TIMESTAMP WHERE id = ?',
      [passwordHash, admins[0].id]
    );
    console.log('[admin:reset-password] Password admin berhasil direset.');
  } finally {
    await closeDb();
  }
}

resetAdminPassword().catch((error: unknown) => {
  console.error(
    `[admin:reset-password] ${error instanceof Error ? error.message : 'Terjadi kesalahan.'}`
  );
  process.exitCode = 1;
});
