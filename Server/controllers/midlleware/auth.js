 import { OAuth2Client } from 'google-auth-library';
import jwt from 'jsonwebtoken';
import express from 'express';

const googleRouter = express.Router();
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID); // Utilisez votre propre Google Client ID

// Fonction de validation du token Google
const googleAuth = async (req, res) => {
  try {
    const token = req.body.token;
    if (!token) {
      return res.status(400).json({ success: false, message: "No token provided" });
    }

    // Vérification du token Google
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID, // Doit correspondre au client_id de votre projet Google
    });

    const payload = ticket.getPayload(); // Payload contenant les informations de l'utilisateur
    const { sub: id, name, email, picture: photoURL, role } = payload;

    // Créer un JWT pour l'utilisateur (session)
    const jwtToken = jwt.sign(
      { id, name, email, photoURL, role },
      process.env.JWT_SECRET, // Clé secrète pour signer le JWT
      { expiresIn: '1h' } // Durée de validité du JWT
    );

    // Renvoi des données utilisateur et du token JWT
    return res.status(200).json({
      success: true,
      user: { id, name, email, photoURL, role },
      token: jwtToken,  // Retourne un JWT pour la gestion de la session
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: 'Google authentication failed' });
  }
};



// Endpoint pour gérer l'authentification Google
googleRouter.post('/google', googleAuth);

export default googleRouter;