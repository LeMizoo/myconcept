import { Send, Cancel } from '@mui/icons-material';
import {
  Box,
  Button,
  Container,
  Stack,
  Step,
  StepButton,
  Stepper,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useValue } from '../../../../../Context/ContextProvider';
import AddDetails from './addDetails/AddDetails';
import AddImages from './addImages/AddImages';
import { createEvent, updateEvents } from '../../../../../actions/events';
import { useNavigate } from 'react-router-dom';

const AddEvent = () => {
  const {
    state: { images, deletedImages, addedImages, details, currentUser, updatedEvent },
    dispatch,
  } = useValue();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [steps, setSteps] = useState([
    { label: 'Details', completed: false },
    { label: 'Images', completed: false },
  ]);
  const [showSubmit, setShowSubmit] = useState(false);

  // Vérifier si le bouton "Next" peut être désactivé
  const checkDisabled = () => {
    if (activeStep === 0) {
      // Sur la première étape (détails), vérifiez si les détails sont complets
      return !(details.nom_event && details.description && details.prix && details.date && details.adresse && details.categorie_event && details.jour_event && details.nbr_pers);
    } else if (activeStep === 1) {
      // Sur la deuxième étape (images), vérifiez si des images sont ajoutées
      return images.length === 0;
    }
    return false;
  };

  // Vérification si tous les champs sont remplis dans les deux étapes
  useEffect(() => {
    const isDetailsComplete =
      details.nom_event.length > 4 &&
      details.description.length > 5 &&
      details.prix.length > 2 &&
      details.date.length > 4 &&
      details.adresse.length > 4 &&
      details.categorie_event.length > 4 &&
      details.jour_event.length > 4 &&
      details.nbr_pers.length > 1;

    const isImagesComplete = images.length > 0;

    // Si les deux étapes sont complètes, afficher le bouton "Send"
    if (isDetailsComplete && isImagesComplete) {
      setShowSubmit(true);
    } else {
      setShowSubmit(false);
    }
  }, [details, images]);

  // Passer à l'étape suivante
  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep((prevStep) => prevStep + 1); // Passer à l'étape suivante
    }
  };

  // Soumettre l'événement
  const handleSubmit = () => {
    const Event = {
      prix: details.prix,
      nom_event: details.nom_event,
      description: details.description,
      date: details.date,
      nbr_pers: details.nbr_pers,
      jour_event: details.jour_event,
      categorie_event: details.categorie_event,
      adresse: details.adresse,
      images: images, // images doit être un tableau d'URLs
    };

    if (updatedEvent) {
      updateEvents(Event, deletedImages, currentUser, dispatch, updatedEvent);
    } else {
      createEvent(Event, currentUser, dispatch);
    }

    navigate('/eventList'); // Rediriger après soumission
  };

  const handleCancel = () => {
    navigate(-1);  // Cela renvoie l'utilisateur à la page précédente
  };

  return (
    <Container>
      <Stack direction="row" justifyContent="center" alignItems="center" spacing={3} sx={{ mb: 3 }}>
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((step, index) => (
            <Step key={index} completed={step.completed}>
              <StepButton onClick={() => setActiveStep(index)}>{step.label}</StepButton>
            </Step>
          ))}
        </Stepper>
      </Stack>

      <Box sx={{ minHeight: '60vh', display: 'flex', justifyContent: 'center' }}>
        {activeStep === 0 && <AddDetails />}
        {activeStep === 1 && <AddImages />}
      </Box>

      <Stack direction="row" justifyContent="center" alignItems="center" spacing={3} sx={{ mb: 3 }}>
        <Button
          variant="outlined"
          color="secondary"
          onClick={handleCancel}
          fullWidth
        >
          Annuler
        </Button>

        {/* Afficher le bouton "Etape précédente" seulement si on n'est pas à l'étape 0 */}
        {activeStep > 0 && (
          <Button
            variant="outlined"
            color="secondary"
            onClick={() => setActiveStep((prev) => prev - 1)}
            sx={{ px: 3, py: 2 }}
          >
            Etape précédente
            <Cancel />
          </Button>
        )}

        {/* Bouton "Next" ou "Send" */}
        {activeStep === steps.length - 1 ? (
          <Button
            variant="contained"
            color="primary"
            onClick={handleSubmit}
            sx={{ px: 3, py: 2 }}
            disabled={!showSubmit} // Désactiver si conditions non remplies
            endIcon={<Send />}
          >
            Send
          </Button>
        ) : (
          <Button
            variant="contained"
            color="primary"
            onClick={handleNext}
            sx={{ px: 3, py: 2 }}
            disabled={checkDisabled()} // Désactiver si les conditions de l'étape 1 ne sont pas remplies
          >
            Next
          </Button>
        )}
      </Stack>
    </Container>
  );
};

export default AddEvent;
