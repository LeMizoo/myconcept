import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, TextField, Avatar, Button } from '@mui/material';
import { useValue } from '../../../../Context/ContextProvider';
import moment from 'moment';
import Plan from "../Plan/Plan";

const EventDetails = () => {
  const navigate = useNavigate()
  const { id } = useParams(); // Récupérer l'ID du event dans l'URL
  const { state: { events } } = useValue();
  const [event, setEvent] = useState(null);
  const [showPlan,setShowPlan] = useState(false)

  useEffect(() => {
    const selectedEvent = events.find(event => event._id === id);
    setEvent(selectedEvent);
  }, [events, id]);

  if (!event) {
    return <Typography variant="h6">event non trouvé</Typography>;
  }

  return (
    <Box>
      <Typography variant="h3">Détails de l'évènement : {event.nom_event}</Typography>
      <div className='posterEvent'>
        {console.log(event)}
        <img alt={event.nom_event + 'poster'} src={event.images} />
      </div>
      <div className='details'>
        <ul>
          <li>Date de l'évènement: {event.date} </li>
          <li>Nombre de personne attendue: {event.nbr_pers} </li>
          <li>Prix du billet: {event.prix}</li>
          <li>Description: {event.description} </li>
        </ul>
      </div>
      <Box sx={{ marginTop: 2 }}>
        <Button color='error' variant="contained" onClick={() => navigate(-1)}>
          Retour
        </Button>
        <br/>
        <Button color='info' variant="contained" onClick={() => navigate(`/clients/event/${event._id}`)}>
  Voir la liste des invités
     </Button>

        <br/>
        <Button color={showPlan?'error':'warning'} variant="contained" onClick={() => setShowPlan(!showPlan)}>
          {!showPlan?'Voir le plan de la salle': 'Reduire le plan de la salle'}
        </Button>
        <br/>
        {showPlan&&(
          <Plan />
        )}

      </Box>
    </Box>
  );
};

export default EventDetails;
