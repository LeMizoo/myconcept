import { Button, Container, TextField, Typography, Box, FormGroup, FormControlLabel, Checkbox } from "@mui/material";
import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login, register } from "../../actions/user";
import { useValue } from "../../Context/ContextProvider";
import PasswordField from "./PasswordField";
import GoogleOneTapLogin from "./GoogleOneTapLogin";
import LoginIcon from "@mui/icons-material/Login";
import AppRegistrationIcon from "@mui/icons-material/AppRegistration";
import LogoConcept from '../../Media/ConceptLogo.png';
import "./Login.css";

const Login = () => {
  const { dispatch, state } = useValue();
  const [title, setTitle] = useState("Inscription");
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);

  const [acceptPrivacyPolicy, setAcceptPrivacyPolicy] = useState(false);
  const [acceptNewsletter, setAcceptNewsletter] = useState(false);

  const nameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  const telRef = useRef();
  const postalRef = useRef();
  const confirmPasswordRef = useRef();

  const navigate = useNavigate();

  const handleCheckboxChange = (event) => {
    const { name, checked } = event.target;
    if (name === "acceptPrivacyPolicy") {
      setAcceptPrivacyPolicy(checked);
    } else if (name === "acceptNewsletter") {
      setAcceptNewsletter(checked);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (isRegister && !acceptPrivacyPolicy) {
      dispatch({
        type: "UPDATE_ALERT",
        payload: {
          open: true,
          severity: "error",
          message: "Vous devez accepter la politique de confidentialité.",
        },
      });
      setLoading(false);
      return;
    }

    try {
      const email = emailRef.current.value;
      const password = passwordRef.current.value;

      if (!isRegister) {
        // Connexion
        const result = await login({ email, password }, dispatch);

        if (result && result.success === false) {
          // Si l'utilisateur n'existe pas ou si les identifiants sont incorrects
          if (result.message === "Cet utilisateur n'existe pas") {
            // Afficher un message spécifique pour l'utilisateur non trouvé
            dispatch({
              type: "UPDATE_ALERT",
              payload: {
                open: true,
                severity: "error",
                message: "Cet utilisateur n'existe pas. Veuillez vérifier votre email.",
              },
            });
          } else {
            // Afficher un message pour les erreurs génériques
            dispatch({
              type: "UPDATE_ALERT",
              payload: {
                open: true,
                severity: "error",
                message: "Identifiants invalides.",
              },
            });
          }
        }
      } else {
        // Inscription
        const name = nameRef.current.value;
        const confirmPassword = confirmPasswordRef.current.value;
        const postal = postalRef.current.value;
        const tel = telRef.current.value;

        if (password !== confirmPassword) {
          throw new Error("Les mots de passe ne correspondent pas.");
        }

        const registerResult = await register({
          name,
          email,
          password,
          postal,
          tel,
          privacy: acceptPrivacyPolicy,
          newsletter: acceptNewsletter,
        }, dispatch);

        if (registerResult && registerResult.success === false) {
          throw new Error(registerResult.message || "Erreur lors de l'inscription.");
        }

        navigate("/verify");
      }

      const currentUser = JSON.parse(localStorage.getItem("currentUser"));
      if (currentUser?.token) {
        navigate("/");
      }

    } catch (error) {
      // Capture de toutes les erreurs possibles et affichage des messages spécifiques
      dispatch({
        type: "UPDATE_ALERT",
        payload: {
          open: true,
          severity: "error",
          message: error.message || "Une erreur est survenue.",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    isRegister ? setTitle("Inscription") : setTitle("Connexion");
  }, [isRegister]);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser?.role === "admin") {
      navigate("/")
      window.location.reload();
    } else if (currentUser) {
      navigate("/");
      window.location.reload();
    }
  }, [navigate]);

  return (
    <div className="DFR login" style={{ height: "100vh" }}>
      <div className="L_Left">
        <Container component="main" maxWidth="xs" sx={{ mt: 8 }}>
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Typography variant="h3" gutterBottom sx={{color:'hsl(223deg 49% 45%)'}}>
              {title}
            </Typography>
            <form onSubmit={handleSubmit} style={{ width: "100%" }}>
              <Box sx={{ display: "flex", flexDirection: "column"}}>
                {isRegister && (
                  <TextField
                    autoFocus
                    margin="normal"
                    variant="outlined"
                    id="name"
                    label="Nom"
                    type="text"
                    fullWidth
                    inputRef={nameRef}
                    inputProps={{ minLength: 2 }}
                    required
                  />
                )}
                <TextField
                  autoFocus={!isRegister}
                  margin="normal"
                  variant="outlined"
                  id="email"
                  label="Email"
                  type="email"
                  fullWidth
                  inputRef={emailRef}
                  required
                />
                {isRegister && (
                  <>
                    <TextField
                      margin="normal"
                      variant="outlined"
                      id="tel"
                      label="Numéro de téléphone"
                      type="text"
                      fullWidth
                      inputRef={telRef}
                      required
                    />
                    <TextField
                      margin="normal"
                      variant="outlined"
                      id="postal"
                      label="Adresse postale"
                      type="text"
                      fullWidth
                      inputRef={postalRef}
                      required
                    />
                  </>
                )}
                <PasswordField {...{ passwordRef }} />
                {isRegister && (
                  <PasswordField
                    passwordRef={confirmPasswordRef}
                    id="confirmPassword"
                    label="Confirmation mot de passe"
                  />
                )}
              </Box>
              {isRegister && (
              <FormGroup>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={acceptPrivacyPolicy}
                      onChange={handleCheckboxChange}
                      name="acceptPrivacyPolicy"
                      color="primary"
                    />
                  }
                  label={<Typography variant="body2">J'accepte la <Link to='/Privacypage' >politique de confidentialité</Link>.</Typography>}
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={acceptNewsletter}
                      onChange={handleCheckboxChange}
                      name="acceptNewsletter"
                      color="primary"
                    />
                  }
                  label={<Typography variant="body2">Je souhaite recevoir des nouvelles par email </Typography>}
                />
              </FormGroup>
              )}

              <Button
                type="submit"
                variant="contained"
                fullWidth
                endIcon={!isRegister ? <LoginIcon /> : <AppRegistrationIcon />}
                sx={{ mt: 3 }}
                disabled={loading}
              >
                {!isRegister ? "Se connecter" : "S'inscrire"}
              </Button>
            </form>
            <br />
            <GoogleOneTapLogin />
          </Box>
        </Container>
      </div>
      <div className="L_Right">
        <img src={LogoConcept} alt="Logo Concept" className="logoConceptLogin" />
        {!isRegister ? (
          <div className="signIn DG">
            <h1>Vous êtes nouveau ?</h1>
            <p>Inscrivez-vous, nous sommes ravis de vous avoir à bord.
            Nous vous souhaitons une agréable exploration de nos services.
            Profitez pleinement des festivités.
            </p>
            <Button onClick={() => setIsRegister(!isRegister)} variant="contained">
              S'inscrire
            </Button>
          </div>
        ) : (
          <div className="signIn DG">
            <h1>Vous avez déjà un compte ?</h1>
            <p>Ravi de vous revoir ! Nous vous souhaitons une agréable exploration de nos services.
            Profitez pleinement des festivités.</p>
            <Button onClick={() => setIsRegister(!isRegister)} variant="contained">
              Se connecter
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
