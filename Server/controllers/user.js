import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import tryCatch from './utils/tryCatch.js';
import sendEmail from './utils/sendEmail.js';
import sequelize from '../db/sequelize.js';
import { PendingUser, Token, User } from '../db/models.js';

export const register = tryCatch(async (req, res) => {
  const { name, email, password, postal, tel, privacy, newsletter } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ success: false, message: 'Nom, email et mot de passe requis.' });
  }

  const emailLowerCase = email.trim().toLowerCase();
  const existedUser = await User.findOne({ where: { email: emailLowerCase } });
  const pendingUserExists = await PendingUser.findOne({ where: { email: emailLowerCase } });

  if (existedUser || pendingUserExists)
    return res.status(400).json({ success: false, message: 'User already exists!' });

  const hashedPassword = await bcrypt.hash(password, 12);
  const pendingUser = await PendingUser.create({
    name,
    email: emailLowerCase,
    password: hashedPassword,
    postal,
    tel,
    privacy,
    newsletter,
  });

  const verificationToken = jwt.sign(
    { id: pendingUser._id, email: pendingUser.email },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );

  await Token.create({
    userId: pendingUser._id,
    token: verificationToken,
  });

  const verificationUrl = `http://localhost:5173/user/verify-email/${verificationToken}`;
  const emailText = `Bonjour ${pendingUser.name},\n\nCliquez sur le lien suivant pour vérifier votre adresse email:\n${verificationUrl}`;
  await sendEmail(pendingUser.email, 'Vérification de votre adresse email', emailText);

  res.status(201).json({
    success: true,
    message: 'Un email de validation a été envoyé à votre adresse.',
  });
});

export const login = tryCatch(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email et mot de passe requis.' });
  }

  const emailLowerCase = email.trim().toLowerCase();
  const existedUser = await User.findOne({ where: { email: emailLowerCase } });

  // Gestion de l'erreur si l'utilisateur n'existe pas
  if (!existedUser) {
    return res.status(404).json({
      success: false,
      message: "Cet utilisateur n'existe pas. Veuillez vérifier votre email.",
    });
  }

  const correctPassword = await bcrypt.compare(password, existedUser.password);

  if (!correctPassword) {
    return res.status(400).json({
      success: false,
      message: "Identifiants invalides.",
    });
  }

  // Génération du token
  const { _id: id, name, photoURL, role } = existedUser;

  const token = jwt.sign({ id, name, photoURL, role }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  return res.status(200).json({
    success: true,
    result: { id, name, email: emailLowerCase, photoURL, token, role },
  });
});



export const updateProfile = tryCatch(async (req, res) => {
  const updatedUser = await User.findByPk(req.user.id);
  if (!updatedUser) {
    return res.status(404).json({ success: false, message: 'Utilisateur non trouvé.' });
  }
  await updatedUser.update(req.body);
  const { _id: id, name, photoURL } = updatedUser;

  // To Do: update all the rooms records added by this user

  const token = jwt.sign({ id, name, photoURL }, process.env.JWT_SECRET, {
    expiresIn: '1h',
  });
  res.status(200).json({ success: true, result: { name, photoURL, token } });
});

export const getUsers = tryCatch(async (req, res) => {
  const users = await User.findAll({ order: [['_id', 'DESC']] });
  res.status(200).json({ success: true, result: users }); 
});

export const updateStatus = tryCatch(async(req, res)=>{
  const {role, active}=req.body
  const user = await User.findByPk(req.params.userId);
  if (!user) {
    return res.status(404).json({ success: false, message: 'Utilisateur non trouvé.' });
  }
  await user.update({ role, active });
  res.status(200).json({
    success:true, result:{_id:req.params.userId} 
  })
})
export default updateStatus;

export const verifyEmail = tryCatch(async (req, res) => {
  const { verificationToken } = req.params;
  let decoded;

  try {
    decoded = jwt.verify(verificationToken, process.env.JWT_SECRET);
  } catch {
    return res.status(400).json({ success: false, message: 'Le token est invalide ou a expiré' });
  }

  const verified = await sequelize.transaction(async (transaction) => {
    const pendingUser = await PendingUser.findByPk(decoded.id, {
      transaction,
      lock: transaction.LOCK.UPDATE,
    });
    const tokenRecord = await Token.findOne({
      where: { token: verificationToken },
      transaction,
      lock: transaction.LOCK.UPDATE,
    });

    if (!pendingUser || !tokenRecord || Date.now() - tokenRecord.createdAt.getTime() > 3600000) {
      return false;
    }

    await User.create({
      _id: pendingUser._id,
      name: pendingUser.name,
      email: pendingUser.email,
      password: pendingUser.password,
      postal: pendingUser.postal,
      tel: pendingUser.tel,
      privacy: pendingUser.privacy,
      newsletter: pendingUser.newsletter,
      verified: true,
      active: true,
    }, { transaction });

    await tokenRecord.destroy({ transaction });
    await pendingUser.destroy({ transaction });
    return true;
  });

  if (!verified) {
    return res.status(400).json({ success: false, message: 'Token de vérification invalide ou expiré.' });
  }

  res.status(200).json({
    success: true,
    message: 'Votre adresse email a été vérifiée avec succès. Vous pouvez maintenant vous connecter.',
    redirectUrl: 'http://localhost:5173/',
  });
});
