import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Typography, TextField, Button, Avatar } from '@mui/material';
import { useValue } from '../../../../Context/ContextProvider'; // Assurez-vous que useValue est correctement configuré pour accéder au dispatch
import { updateEvents } from '../../../../actions/events';

const EditEvent = () => {
  const { id } = useParams(); // Récupérer l'ID du Event depuis l'URL
  const { state: { events }, dispatch } = useValue(); // Récupérer dispatch ici depuis le contexte
  const [event, setEvent] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const selectedEvent = events.find(event => event._id === id);
    if (selectedEvent) {
      setEvent(selectedEvent);
    } else {
      fetch(`http://localhost:5000/events/${id}`)
        .then(response => response.json())
        .then(data => {
          if (data.success) {
            setEvent(data.result); // Mise à jour du Event
          } else {
            console.error('Event non trouvé');
          }
        })
        .catch(err => {
          console.error('Erreur lors de la récupération du Event', err);
        });
    }
  }, [events, id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEvent((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (event) {
      updateEvents(event, [], {}, dispatch, event); // Passez dispatch et les autres paramètres nécessaires ici
      navigate('/eventList');
    }
  };
  const handleCancel = () => {
    navigate(-1);  // Cela renvoie l'utilisateur à la page précédente
  };

  if (!event) {
    return <Typography variant="h6">Event non trouvé</Typography>;
  }

  return (
    <Box>
      <Typography variant="h4">Modifier le Event</Typography>
      <Avatar 
        src={event.images && event.images[0] ? event.images[0] : ''} 
        sx={{ width: 56, height: 56, marginBottom: 2 }}
      >
        {event.nom_event[0]}
      </Avatar>

      <form onSubmit={handleSubmit}>
        <TextField
          label="Nom Evenement"
          variant="outlined"
          fullWidth
          name="nom_event"
          value={event.nom_event}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          label="Description"
          variant="outlined"
          fullWidth
          name="description"
          value={event.description}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          label="Adresse"
          variant="outlined"
          fullWidth
          name="adresse"
          value={event.adresse}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          label="Nombre de personnes attendues"
          variant="outlined"
          fullWidth
          name="nbr_pers"
          value={event.nbr_pers}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          label="Date de l'événement"
          variant="outlined"
          fullWidth
          name="date"
          value={event.date}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          label="Jour de l'événement"
          variant="outlined"
          fullWidth
          name="jour_event"
          value={event.jour_event}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          label="Catégorie de l'événement"
          variant="outlined"
          fullWidth
          name="categorie_event"
          value={event.categorie_event}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          label="Prix d'entrée"
          variant="outlined"
          fullWidth
          name="prix"
          value={event.prix}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          label="Promotion"
          variant="outlined"
          fullWidth
          name="promotion"
          value={event.promotion}
          onChange={handleChange}
          margin="normal"
        />

        <Button variant="contained" type="submit" sx={{ marginTop: 2 }}>
          Sauvegarder les modifications
        </Button>
        <Button
          variant="outlined"
          color="secondary"
          onClick={handleCancel}
          fullWidth
        >
          Annuler
        </Button>
      </form>
    </Box>
  );
};

export default EditEvent;
