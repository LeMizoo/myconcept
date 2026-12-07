import { Google } from "@mui/icons-material";
import { Button } from "@mui/material";
import React, { useState } from "react";
import { useValue } from "../../Context/ContextProvider";
import { useNavigate } from "react-router-dom";

const GoogleOneTapLogin = () => {
  const { dispatch } = useValue();
  const [disabled, setDisabled] = useState(false);
  const navigate = useNavigate();

  const handleResponse = (response) => {
    const token = response.credential;  // Récupère le token Google

    if (!token) {
      console.error("No token received");
      return;
    }

    // Envoi du token au backend pour validation
    fetch('http://localhost:5000/google', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ token }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          // Si la connexion est réussie, mettre à jour l'état global et rediriger
          const { id, email, name, photoURL, token, role } = data.user;
          dispatch({
            type: "UPDATE_USER",
            payload: { id, email, name, photoURL, token, google: true , role},
          });

          // Stocker le token dans le localStorage pour une utilisation future
          localStorage.setItem('currentUser', JSON.stringify(data));

          // Après la connexion, redirige vers la page d'accueil
          navigate("/");  // Redirection vers la page d'accueil
        } else {
          console.error("Authentication failed: ", data.message);
        }
      })
      .catch((error) => {
        console.error("Error during authentication:", error);
        // Afficher une alerte si une erreur se produit
        dispatch({
          type: "UPDATE_ALERT",
          payload: { open: true, severity: "error", message: error.message },
        });
      });
  };

  const handleGoogleLogin = () => {
    setDisabled(true);
    try {
      window.google.accounts.id.initialize({
        client_id:
          "550577401333-nvig5vc240l5jpgsg6ntv1fv3hbkksr9.apps.googleusercontent.com", // Assurez-vous que le client_id est correct
        callback: handleResponse, // Appeler la fonction handleResponse après une authentification réussie
      });

      window.google.accounts.id.prompt((notification) => {
        if (notification.isNotDisplayed()) {
          throw new Error("Try to clear the cookies or try again later!");
        }
        if (notification.isSkippedMoment() || notification.isDismissedMoment()) {
          setDisabled(false);
        }
      });
    } catch (error) {
      dispatch({
        type: "UPDATE_ALERT",
        payload: { open: true, severity: "error", message: error.message },
      });
      console.log(error);
    }
  };

  return (
    <Button
      variant="contained"
      fullWidth
      startIcon={<Google />}
      disabled={disabled}
      onClick={handleGoogleLogin}
    >
      Login with Google
    </Button>
  );
};

export default GoogleOneTapLogin;
