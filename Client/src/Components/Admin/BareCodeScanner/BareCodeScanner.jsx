import { useEffect, useRef, useState } from "react";
import Quagga from "quagga";

function BareCodeScanner() {
  const [scannedCode, setScannedCode] = useState(null);
  const scannerRef = useRef(null);

  useEffect(() => {
    // Initialiser Quagga
    Quagga.init(
      {
        inputStream: {
          name: "Live",
          type: "LiveStream", // Utilise la caméra en direct
          target: scannerRef.current, // L'élément DOM où afficher la vidéo
          constraints: {
            width: 640,
            height: 480,
            facingMode: "environment", // Utilise la caméra arrière
          },
        },
        decoder: {
          readers: ["ean_reader"], // Support pour EAN-13
        },
      },
      (err) => {
        if (err) {
          console.error("Erreur lors de l'initialisation de Quagga : ", err);
          return;
        }
        Quagga.start();
      }
    );

    // Événement déclenché lorsqu'un code-barres est détecté
    Quagga.onDetected((data) => {
      setScannedCode(data.codeResult.code); // Le code scanné
    });

    // Nettoyage à la fin du composant
    return () => {
      Quagga.stop();
    };
  }, []);
  return (
    <>
      <h1>Scanner de codes-barres</h1>
      <div ref={scannerRef} style={{ width: "640px", height: "480px" }}></div>
      <p>
        {scannedCode
          ? `Code détecté : ${scannedCode}`
          : "Aucun code détecté pour l'instant"}
      </p>
    </>
  );
}

export default BareCodeScanner;
