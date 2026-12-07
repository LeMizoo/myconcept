import 'dotenv/config';
import bcrypt from 'bcryptjs';
import sequelize from '../db/sequelize.js';
import { User } from '../db/models.js';

const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  throw new Error('ADMIN_NAME, ADMIN_EMAIL et ADMIN_PASSWORD doivent être définis localement');
}
if (ADMIN_PASSWORD.length < 12) {
  throw new Error('ADMIN_PASSWORD doit contenir au moins 12 caractères');
}

const run = async () => {
  await sequelize.authenticate();
  await sequelize.sync();

  const email = ADMIN_EMAIL.trim().toLowerCase();
  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    if (existingUser.role === 'admin' && existingUser.active && existingUser.verified) {
      console.log('Le compte admin existe déjà; aucune modification effectuée.');
      return;
    }
    throw new Error('Cette adresse existe déjà pour un compte non-admin; aucun compte n’a été promu.');
  }

  const password = await bcrypt.hash(ADMIN_PASSWORD, 12);
  await User.create({
    name: ADMIN_NAME.trim(),
    email,
    password,
    role: 'admin',
    active: true,
    verified: true,
  });

  console.log('Compte admin créé. Le mot de passe n’a pas été affiché.');
};

try {
  await run();
} catch (error) {
  console.error('Impossible de créer le compte admin :', error);
  process.exitCode = 1;
} finally {
  await sequelize.close();
}
