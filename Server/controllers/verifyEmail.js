import jwt from 'jsonwebtoken';
import tryCatch from './utils/tryCatch.js';
import { Token, User } from '../db/models.js';

// Route pour vérifier l'email
export const verifyEmail = tryCatch(async (req, res) => {
  const { verificationToken } = req.params;
  let decoded;

  try {
    decoded = jwt.verify(verificationToken, process.env.JWT_SECRET);
  } catch {
    return res.status(400).json({ success: false, message: 'Le token est invalide ou a expiré' });
  }

  const user = await User.findByPk(decoded.id);
  const tokenRecord = await Token.findOne({ where: { token: verificationToken } });
  if (!user || !tokenRecord || Date.now() - tokenRecord.createdAt.getTime() > 3600000) {
    return res.status(400).json({ success: false, message: 'Token de vérification invalide' });
  }

  await user.update({ verified: true, active: true });
  await tokenRecord.destroy();
  res.status(200).json({
    success: true,
    message: 'Votre adresse email a été vérifiée avec succès. Vous pouvez maintenant vous connecter.',
  });
});
