// middleware/authenticate.js
import jwt from 'jsonwebtoken';

const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]; // Récupérer le token depuis l'en-tête Authorization
  console.log("Token reçu :", token);  // Ajoutez ce log pour vérifier le token
  if (!token) {
    return res.status(403).json({ message: 'Access denied, no token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);  // Vérifier le token avec la clé secrète
    req.user = decoded;  // Attacher l'utilisateur au requête
    next();  // Passer au middleware suivant ou à la route
  } catch (error) {
    return res.status(400).json({ message: 'Invalid token' });
  }
};

export default authenticate;
