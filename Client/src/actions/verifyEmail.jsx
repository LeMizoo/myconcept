import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '@mui/material';

const VerifyEmail = () => {
  const { verificationToken } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [redirectUrl, setRedirectUrl] = useState('');

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/user/verify-email/${verificationToken}`);
        setMessage(response.data.message);
        setRedirectUrl(response.data.redirectUrl);
      } catch (error) {
        setMessage('Une erreur est survenue lors de la vérification de l\'email.');
      }
      setLoading(false);
    };

    verifyEmail();
  }, [verificationToken]);

  const handleRedirect = () => {
    navigate(redirectUrl);
  };

  if (loading) {
    return <p>Vérification en cours...</p>;
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Vérification de votre email</h2>
      <p>{message}</p>
      {redirectUrl && (
        <Button onClick={handleRedirect} variant="contained">
          Aller à la page de connexion
        </Button>
      )}
    </div>
  );
};

export default VerifyEmail;
