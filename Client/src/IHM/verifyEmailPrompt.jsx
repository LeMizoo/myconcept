// VerifyEmailPrompt.js (Page après inscription)
import React from 'react';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const VerifyEmailPrompt = () => {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Vérifiez votre adresse email</h2>
      <p>Un email de vérification a été envoyé à votre adresse. Veuillez vérifier votre boîte de réception et cliquer sur le lien de vérification.</p>
      <Button
        variant="contained"
        color="primary"
        onClick={() => navigate('/login')}  // Redirection vers la page de connexion
      >
        Retour à la connexion
      </Button>
    </div>
  );
};

export default VerifyEmailPrompt;
