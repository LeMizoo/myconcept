import React, { useState, useEffect, useRef } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import axios from "axios";
import Radio from "@mui/material/Radio";
import FormControlLabel from "@mui/material/FormControlLabel";
import { Button } from "@mui/material";
import TextField from "@mui/material/TextField";

import Plan from "../Plan/Plan";
import PaymentModal from "./PaymentModal";
import UpdatePlaceModal from "./UpdatePlaceModal";

function QRScan() {
  const [scanResult, setScanResult] = useState(null);
  const eventId = "6756a058a7f466fa3c8f5d3d";
  const [clients, setClients] = useState([]);
  const [showPlan, setShowPlan] = useState(false);
  const scannerRef = useRef(null);
  const [numBillet, setNumBillet] = useState("");
  const [errorMessage, setErrorMessage] = useState(""); // Gestion des erreurs

  // Récupération des clients liés à l'événement
  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/client/event/${eventId}`
        );
        setClients(response.data.result);
      } catch (error) {
        console.error("Erreur lors de la récupération des clients", error);
      }
    };
    fetchClients();
  }, [eventId]);

  // Fonction pour démarrer le scanner
  const startScanner = () => {
    if (scannerRef.current) {
      scannerRef.current.clear(); // Nettoyage du scanner précédent
    }

    const html5QrcodeScanner = new Html5QrcodeScanner(
      "reader", // L'élément cible doit exister
      { fps: 10, qrbox: { width: 250, height: 250 } },
      false
    );

    html5QrcodeScanner.render(
      (decodedText) => {
        setScanResult(decodedText);
        html5QrcodeScanner.clear(); // Stop le scanner après un succès
      },
      (error) => {
        console.warn("Erreur de scan :", error);
      }
    );

    scannerRef.current = html5QrcodeScanner;
  };

  // Démarre le scanner uniquement lorsque scanResult est null
  useEffect(() => {
    if (scanResult === null) {
      startScanner();
    }
  }, [scanResult]);

  // Gestion de la validation manuelle avec le numéro de billet
  const handleValidate = () => {
    if (numBillet.length !== 3) {
      setErrorMessage("Le numéro de billet doit contenir exactement 3 chiffres.");
      return;
    }

    setErrorMessage(""); // Réinitialise le message d'erreur en cas de succès
    setScanResult('CL0000000'+numBillet); // Simule une validation similaire au scanner
  };

  // Gérer les changements du champ de texte pour accepter uniquement des chiffres
  const handleChange = (e) => {
    const value = e.target.value;
    // Accepter uniquement les chiffres
    if (/^\d*$/.test(value)) {
      setNumBillet(value); // Met à jour uniquement si l'entrée est valide
    }
  };

  return (
    <>
      <h1>{scanResult ? "Plan " : "Scanner le QR code ou entrer les 3 derniers chiffres du billets"}</h1>
      {scanResult ? (
        <>
          <Button
            onClick={() => (setScanResult(null),window.location.reload())}
            variant="contained"
            color="success"
            style={{ marginBottom: "2vh" }}
          >
            Terminer
          </Button>
          {clients.map((val, index) =>
            scanResult === val.num_billet && val.payement === "Non payé" ? (
              <div key={index + val}>
                <h1>Billet non payé</h1>
                <PaymentModal idClient={val._id} />
              </div>
            ) : (
              scanResult === val.num_billet && (
                <div key={index + val}>
                  <div
                    className="DFR"
                    style={{ justifyContent: "space-around" }}
                  >
                    <Button
                      onClick={() => setShowPlan(!showPlan)}
                      variant="contained"
                      color={!showPlan ? "info" : "error"}
                    >
                      {!showPlan ? "Voir le plan" : "Réduire le plan"}
                    </Button>
                    {console.log(val)}
                    <UpdatePlaceModal idClient={val._id}/>
                  </div>
                  <h2>Vous êtes sur la table n°{val.num_table}</h2>

                  {showPlan && (
                    <>
                      <FormControlLabel
                        value="Occuper"
                        control={<Radio color="error" size="small" />}
                        label="Occuper"
                        checked
                      />
                      <FormControlLabel
                        value="Libre"
                        control={<Radio color="success" size="small" />}
                        label="Libre"
                        checked
                      />
                      <Plan />
                    </>
                  )}
                </div>
              )
            )
          )}
        </>
      ) : (
        <>
          <div id="reader" style={{ width: "600px", height: "400px" }}></div>
          <div style={{ marginTop: "20px" }}>
            <TextField
              id="outlined-basic"
              label="Numéro des billets"
              variant="outlined"
              value={numBillet} // Liaison de la valeur avec l'état
              onChange={handleChange} // Appel de la fonction pour filtrer l'entrée
              error={!!errorMessage} // Affiche une erreur visuelle si `errorMessage` existe
              helperText={errorMessage} // Affiche le message d'erreur en dessous du champ
            />
            <Button
              onClick={handleValidate}
              variant="contained"
              color="success"
              style={{ marginLeft: "10px" }}
            >
              Valider
            </Button>
          </div>
        </>
      )}
    </>
  );
}

export default QRScan;
