import  React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import { Select, MenuItem, InputLabel, FormControl } from '@mui/material';
import axios from 'axios'; // Importez axios pour envoyer des requêtes HTTP

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  textAlign: "center",
  p: 4,
};

export default function PaymentModal(props) {
  const [open, setOpen] = React.useState(false);
  const [payement, setPayement] = React.useState(''); // Ajout du state pour gérer le paiement sélectionné

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handlePayementChange = (event) => {
    setPayement(event.target.value); // Met à jour le mode de paiement sélectionné
  };

  const doPayement = async () => {
    try {
      const response = await axios.patch(`http://localhost:5000/client/updatePayement/${props?.idClient}`, {
        payement: payement, // Envoi du mode de paiement sélectionné dans la requête
      });

      if (response.data.success) {
        setOpen(false); // Ferme le modal si la mise à jour est réussie
        alert('Paiement mis à jour avec succès!');
      }
    } catch (error) {
      console.error('Erreur lors de la mise à jour du paiement:', error);
      alert('Erreur lors de la mise à jour du paiement');
    }
  };

  return (
    <div>
      <Button color="info" variant="contained" onClick={handleOpen}>
        Faire le payement
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h5" component="h2">
            Méthode de paiement
          </Typography>
          <FormControl fullWidth sx={{ marginBottom: '16px' }}>
            <InputLabel id="payement-label">Mode de Paiement</InputLabel>
            <Select
              labelId="payement-label"
              id="payement"
              name="payement"
              value={payement}
              label="Mode de Paiement"
              onChange={handlePayementChange} // Ajout de l'événement pour gérer la sélection
            >
              <MenuItem value="Espèces">Espèces</MenuItem>
              <MenuItem value="Cartes bancaires">Cartes bancaires</MenuItem>
              <MenuItem value="Chèques">Chèques</MenuItem>
              <MenuItem value="Virements bancaires">Virements bancaires</MenuItem>
              <MenuItem value="Prélèvements bancaires">Prélèvements bancaires</MenuItem>
              <MenuItem value="Monnaie électronique">Monnaie électronique</MenuItem>
              <MenuItem value="Crypto-actifs">Crypto-actifs</MenuItem>
            </Select>
          </FormControl>
          <div className="DFR" style={{ justifyContent: "space-around" }}>
            <Button color="success" variant="contained" onClick={doPayement}>
              Valider
            </Button>
            <Button color="error" variant="contained" onClick={handleClose}>
              Annuler
            </Button>
          </div>
        </Box>
      </Modal>
    </div>
  );
}
