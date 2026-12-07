import nodemailer from 'nodemailer';

/**
 * Envoi d'un email via SMTP (Gmail)
 * 
 * @param {string} email - L'adresse email du destinataire
 * @param {string} subject - L'objet de l'email
 * @param {string} text - Le contenu du message
 * @returns {Promise} - Retourne une promesse, l'email sera envoyé si tout va bien
 */
const sendEmail = async (email, subject, text) => {
  try {
    // Configuration du transporteur SMTP pour Gmail
    const transporter = nodemailer.createTransport({
      host: process.env.HOST,       // hôte SMTP (smtp.gmail.com)
      service: process.env.SERVICE, // Service utilisé (Gmail)
      port: Number(process.env.EMAIL_PORT), // Port SMTP, 587 pour STARTTLS
      secure: process.env.SECURE === 'true', // Ne pas utiliser SSL directement si 'false'
      auth: {
        user: process.env.EMAIL_USER, // Votre adresse email Gmail
        pass: process.env.EMAIL_PASS, // Le mot de passe d'application (généré par Google)
      },
    });

    // Options de l'email
    const mailOptions = {
      from: process.env.EMAIL_USER,  // L'adresse email de l'expéditeur
      to: email,                     // L'adresse email du destinataire
      subject: subject,              // L'objet de l'email
      text: text,                    // Le texte de l'email
    };

    // Envoi de l'email
    await transporter.sendMail(mailOptions);
    console.log('Email envoyé avec succès à ' + email);
  } catch (error) {
    console.log('L\'email n\'a pas pu être envoyé !');
    console.error(error);
    throw error;  // Propagation de l'erreur pour gestion ultérieure
  }
}

export default sendEmail;
