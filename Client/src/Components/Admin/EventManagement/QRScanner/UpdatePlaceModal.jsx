import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

import { useValue } from "../../../../Context/ContextProvider";
import { getChaises } from "../../../../actions/chaise";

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

export default function UpdatePlaceModal(props) {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const doSubmit = () => {
    setOpen(false);
  };

  const [choice, setChoice] = useState();
  const [choiceId, setChoiceId] = useState();
  const [numTable, setNumTable] = useState([]); // State pour stocker les valeurs
  const [chairFree, setChairFree] = useState(0); // Nombre de chaises libres
  const [freeChairsList, setFreeChairsList] = useState([]); // Liste des chaises libres
  const [freeChairsIdList, setFreeChairsIdList] = useState([]); // Liste des IDs des chaises libres

  const {
    state: { chaises = [] },
    dispatch,
  } = useValue();

  useEffect(() => {
    if (!Array.isArray(chaises) || chaises.length === 0) {
      getChaises(dispatch); // Appel à l'API pour charger les chaises
    }
  }, [dispatch, chaises]);

  const groupedArray = Array.from(
    { length: Math.ceil(chaises?.length / 10) },
    (_, index) => chaises?.slice(index * 10, index * 10 + 10).reverse()
  );

  // Remplir numTable avec des nombres de 1 à 84
  useEffect(() => {
    const tempArray = [];
    for (let i = 1; i <= 84; i++) {
      tempArray.push(i);
    }
    setNumTable(tempArray);
  }, []);

  // Calculer chairFree et freeChairsList lorsque choice change
  useEffect(() => {
    if (choice !== undefined) {
      const selectedTable = groupedArray.reverse()[choice] || [];
      const freeChairs = selectedTable.filter((val) => !val.status); // Filtrer les chaises libres
      setChairFree(freeChairs.length); // Met à jour le nombre de chaises libres
      setFreeChairsList(freeChairs.map((chair) => chair.num_chaise)); // Liste des numéros des chaises libres
      setFreeChairsIdList(freeChairs.map((chair) => chair.id)); // Liste des IDs des chaises libres
    }
  }, [choice, groupedArray]);

  // Fonction pour récupérer l'ID de la chaise choisie
  const handleChairSelection = (value) => {
    const index = freeChairsList.indexOf(value);
    if (index !== -1) {
      setChoiceId(freeChairsIdList[index]); // Trouve l'ID correspondant à la chaise choisie
    }
  };

  return (
    <div>
      <Button onClick={handleOpen} variant="contained" color="warning">
        Modifier l'emplacement
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h5" component="h2">
            Choisir la table voulue
          </Typography>
          <Autocomplete
            disablePortal
            options={numTable}
            getOptionLabel={(option) => option.toString()} // Convertit les nombres en chaînes
            sx={{ width: 300 }}
            onChange={(event, value) => setChoice(value - 1)} // Stocke la valeur dans le state (ajuster l'indice)
            renderInput={(params) => (
              <TextField {...params} label="Numéro de table" />
            )}
          />
          {choice !== undefined && (
            <div>
              <Typography variant="h6" sx={{ mt: 2 }}>
                Chaises libres : {chairFree}
              </Typography>
              <Typography variant="body1" sx={{ mt: 1 }}>
                Liste des numéros de chaises libres :{" "}
                {freeChairsList.join(", ")}
              </Typography>
              <Autocomplete
                disablePortal
                options={freeChairsList}
                getOptionLabel={(option) => option.toString()} // Convertit les nombres en chaînes
                sx={{ width: 300 }}
                onChange={(event, value) => handleChairSelection(value)} // Appelle la fonction pour obtenir l'ID
                renderInput={(params) => (
                  <TextField {...params} label="Numéro de la chaise" />
                )}
              />
              <Typography variant="body1" sx={{ mt: 1 }}>
                ID chaise choisie : {choiceId}
              </Typography>
              <Typography variant="body1" sx={{ mt: 1 }}>
                ID Client: {props.idClient}
              </Typography>
            </div>
          )}
          <div
            className="DFR"
            style={{ justifyContent: "space-around", marginTop: "20px" }}
          >
            <Button color="success" variant="contained" onClick={doSubmit}>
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
