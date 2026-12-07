import { Router } from 'express';
import { login, register, updateProfile, getUsers, updateStatus, verifyEmail } from '../controllers/user.js';

const userRouter = Router();

// Route d'inscription
userRouter.post('/register', register);

// Route de connexion
userRouter.post('/login', login);

// Route pour vérifier l'email
userRouter.get('/verify-email/:verificationToken', verifyEmail);

// Route de mise à jour du profil
userRouter.patch('/updateProfile', updateProfile);

// Route pour obtenir la liste des utilisateurs
userRouter.get('/', getUsers);

// Route pour mettre à jour le statut d'un utilisateur
userRouter.patch('/updateStatus/:userId', updateStatus);

export default userRouter;
