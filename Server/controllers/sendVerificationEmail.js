import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import { Token } from '../db/models.js';

export const sendVerificationEmail = async (user) => {
  const verificationToken = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
  await Token.destroy({ where: { userId: user._id } });
  await Token.create({ userId: user._id, token: verificationToken });

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: user.email,
    subject: 'Confirmez votre adresse e-mail',
    text: `Bonjour ${user.name},\n\nCliquez sur le lien ci-dessous pour vérifier votre adresse e-mail:\n\nhttp://localhost:5000/user/verify-email/${verificationToken}\n\nCe lien expire dans 1 heure.`,
  });
};
