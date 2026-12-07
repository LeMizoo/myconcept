import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Box, Typography, TextField, Avatar, Button } from '@mui/material';
import { useValue } from '../../../../Context/ContextProvider';
import moment from 'moment';

const ClientDetails = () => {
  const { id } = useParams(); // Récupérer l'ID du client dans l'URL
  const { state: { clients } } = useValue();
  const [client, setClient] = useState(null);

  useEffect(() => {
    const selectedClient = clients.find(client => client._id === id);
    setClient(selectedClient);
  }, [clients, id]);

  if (!client) {
    return <Typography variant="h6">Client non trouvé</Typography>;
  }

  return (
    <Box>
      <Typography variant="h4">Détails du Client</Typography>
      <Box sx={{ display: 'flex', marginBottom: 2 }}>
        <Avatar src={client.photoURL} sx={{ width: 56, height: 56, marginRight: 2 }}>
          {client.name[0]}
        </Avatar>
        <Box>
          <Typography variant="h6">{client.name}</Typography>
          <Typography variant="body1">{client.email}</Typography>
        </Box>
      </Box>

      <TextField
        label="Nom"
        variant="outlined"
        fullWidth
        value={client.name}
        margin="normal"
        disabled
      />
      <TextField
        label="Email"
        variant="outlined"
        fullWidth
        value={client.email}
        margin="normal"
        disabled
      />
      <TextField
        label="Adresse"
        variant="outlined"
        fullWidth
        value={client.adresse}
        margin="normal"
        disabled
      />
      <TextField
        label="Numéro Téléphone"
        variant="outlined"
        fullWidth
        value={client.tel}
        margin="normal"
        disabled
      />

      <Box sx={{ marginTop: 2 }}>
        <Typography variant="body2">
          Créé le: {moment(client.createdAt).format('YYYY-MM-DD HH:mm:ss')}
        </Typography>
      </Box>

      <Box sx={{ marginTop: 2 }}>
        <Button variant="contained" onClick={() => navigate(-1)}>
          Retour à la liste
        </Button>
      </Box>
    </Box>
  );
};

export default ClientDetails;
