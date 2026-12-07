// EditClient.js

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Typography, TextField, Button, Avatar } from '@mui/material';
import { useValue } from '../../../../Context/ContextProvider';
import { updateClients } from '../../../../actions/clients';

const EditClient = () => {
  const { id } = useParams();
  const { state: { clients }, dispatch } = useValue();
  const [client, setClient] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const selectedClient = clients.find(client => client._id === id);
    if (selectedClient) {
      setClient(selectedClient);
    } else {
      fetch(`http://localhost:5000/client/${id}`)
        .then(response => response.json())
        .then(data => {
          if (data.success) {
            setClient(data.result);
          } else {
            console.error('Client non trouvé');
          }
        })
        .catch(err => console.error('Erreur lors de la récupération du client', err));
    }
  }, [clients, id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setClient((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleCancel = () => {
    navigate(-1);  // Cela renvoie l'utilisateur à la page précédente
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateClients(client, dispatch); // Mise à jour dans le state
    navigate('/clientList');
  };
  

  if (!client) {
    return <Typography variant="h6">Client non trouvé</Typography>;
  }

  return (
    <Box>
      <Typography variant="h4">Modifier le Client</Typography>
      <Avatar src={client.photoURL} sx={{ width: 56, height: 56, marginBottom: 2 }}>
        {client.name[0]}
      </Avatar>

      <form onSubmit={handleSubmit}>
        <TextField
          label="Nom"
          variant="outlined"
          fullWidth
          name="name"
          value={client.name}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          label="Contact"
          variant="outlined"
          fullWidth
          name="email"
          value={client.email}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          label="Numero billet"
          variant="outlined"
          fullWidth
          name="num_chaise"
          value={client.num_chaise}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          label="Numero Table"
          variant="outlined"
          fullWidth
          name="num_table"
          value={client.num_table}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          label="Payement"
          variant="outlined"
          fullWidth
          name="payement"
          value={client.payement}
          onChange={handleChange}
          margin="normal"
        />
        {/* <TextField
          label="Adresse"
          variant="outlined"
          fullWidth
          name="adresse"
          value={client.adresse}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          label="Numéro Téléphone"
          variant="outlined"
          fullWidth
          name="tel"
          value={client.tel}
          onChange={handleChange}
          margin="normal"
        /> */}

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

export default EditClient;
