import React, { useState, useEffect } from 'react';
import { Button, TextField, Paper, Typography, Box } from '@mui/material';
import { useValue } from '../../../../Context/ContextProvider';
import { createClient } from '../../../../actions/clients';
import { useNavigate, useParams } from 'react-router-dom';

import { Select, MenuItem, InputLabel, FormControl } from '@mui/material';

const CreateClient = () => {
  const { state, dispatch } = useValue();
  const { eventId } = useParams(); // Récupérer l'ID de l'événement à partir de l'URL
  const [clientData, setClientData] = useState({
    name: '',
    email: '',
    num_billet: '',
    num_table: '',
    eventId: eventId || '', // L'ID de l'événement est automatiquement assigné depuis l'URL
    payement: '', // Ajout du champ paiement
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setClientData({ ...clientData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (clientData.name && clientData.email && clientData.num_billet && clientData.num_table && clientData.eventId && clientData.payement) {
      await createClient(clientData, dispatch);
      setClientData({
        name: '',
        email: '',
        num_billet: '',
        num_table: '',
        eventId: '', // Réinitialiser l'ID de l'événement après la soumission
        payement: '', // Réinitialiser le paiement
      });
      navigate(-1);
    } else {
      alert("Veuillez remplir tous les champs obligatoires.");
      navigate(`/addclient/${eventId}`);
    }
  };
  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <Box sx={{ padding: '20px' }}>
      <Typography variant="h5" gutterBottom>
        Créer un Nouveau Client
      </Typography>

      <form onSubmit={handleSubmit}>
        <Paper sx={{ padding: '16px', marginBottom: '20px' }}>
          <TextField
            label="Nom"
            name="name"
            value={clientData.name}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            sx={{ marginBottom: '16px' }}
          />
          <TextField
            label="Email"
            name="email"
            value={clientData.email}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            sx={{ marginBottom: '16px' }}
          />
          <TextField
            label="Numéro Billet"
            name="num_billet"
            value={clientData.num_billet}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            sx={{ marginBottom: '16px' }}
          />
          <TextField
            label="Numéro Table"
            name="num_table"
            value={clientData.num_table}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            sx={{ marginBottom: '16px' }}
          />

          {/* Champ déroulant pour le paiement */}
          <FormControl fullWidth sx={{ marginBottom: '16px' }}>
            <InputLabel id="payement-label">Mode de Paiement</InputLabel>
            <Select
              labelId="payement-label"
              id="payement"
              name="payement"
              value={clientData.payement}
              onChange={handleChange}
              label="Mode de Paiement"
            >
              <MenuItem value="Espèces">Espèces</MenuItem>
              <MenuItem value="Cartes bancaires">Cartes bancaires</MenuItem>
              <MenuItem value="Chèques">Chèques</MenuItem>
              <MenuItem value="Virements bancaires">Virements bancaires</MenuItem>
              <MenuItem value="Prélèvements bancaires">Prélèvements bancaires</MenuItem>
              <MenuItem value="Monnaie électronique">Monnaie électronique</MenuItem>
              <MenuItem value="Crypto-actifs">Crypto-actifs</MenuItem>
              <MenuItem value="non payé">Non payé</MenuItem>
            </Select>
          </FormControl>
        </Paper>

        <Button type="submit" variant="contained" color="primary" fullWidth sx={{ marginBottom: '8px' }}>
          Créer le Client
        </Button>

        <Button variant="outlined" color="secondary" onClick={handleCancel} fullWidth>
          Annuler
        </Button>
      </form>
    </Box>
  );
};

export default CreateClient;
