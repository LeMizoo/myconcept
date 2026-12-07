import QRCode from "react-qr-code";
import { useRef } from "react";

function GenerateQR(props) {
  const qrRef = useRef(null); // Une seule référence pour le QR code
  const val = `${props.name},${props.email},${props.numChai},${props.numTab},${props.pay}`; // La valeur du QR Code
  const ticketText = `Ticket n° ${props.numTab}`; // Texte à afficher
  const logoUrl = props.logoUrl; // URL du logo (passée via props)
  const posterUrl = props.posterUrl; // URL du poster de l'événement (passée via props)

  const handleExport = () => {
    console.log("Export clicked");

    const svg = qrRef.current.querySelector("svg");
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    const qrImage = new Image();
    const svgBlob = new Blob([svgData], {
      type: "image/svg+xml;charset=utf-8",
    });
    const qrUrl = URL.createObjectURL(svgBlob);

    const logoImage = new Image();
    logoImage.src = logoUrl;

    const posterImage = new Image();
    posterImage.src = posterUrl;

    // Fonction pour vérifier que toutes les images sont chargées avant de procéder
    const onImagesLoaded = () => {
      console.log("All images loaded");

      const padding = 20; // Espace autour des éléments
      const textHeight = 30; // Hauteur pour le texte
      const logoHeight = 50; // Hauteur pour le logo
      const posterHeight = 100 *2; // Hauteur pour le poster
      const posterWidth = posterImage.width * (posterHeight / posterImage.height)*1.5; // Proportions du poster

      // Taille du canvas
      canvas.width = Math.max(
        qrImage.width + padding * 2,
        posterWidth + padding * 2
      );
      canvas.height =
        qrImage.height +
        padding * 2 +
        textHeight +
        logoHeight +
        posterHeight;

      // Dessiner le fond blanc (optionnel)
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Dessiner le poster
      const posterX = (canvas.width - posterWidth) / 2; // Centrer le poster
      const posterY = padding; // Position verticale
      ctx.drawImage(
        posterImage,
        posterX,
        posterY,
        posterWidth,
        posterHeight
      );

      // Dessiner le logo
      const logoX = (canvas.width - logoHeight) / 2; // Centrer le logo
      const logoY = posterY + posterHeight + padding; // Position sous le poster
      ctx.drawImage(logoImage, logoX, logoY, logoHeight, logoHeight);

      // Dessiner le texte
      const textY = logoY + logoHeight + textHeight / 2; // Position sous le logo
      ctx.font = "bold 16px Arial";
      ctx.fillStyle = "#000000";
      ctx.textAlign = "center";
      ctx.fillText(ticketText, canvas.width / 2, textY);

      // Dessiner le QR Code
      const qrY = textY + padding;
      ctx.drawImage(qrImage, padding, qrY);

      URL.revokeObjectURL(qrUrl);

      // Export to PNG
      const pngUrl = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.href = pngUrl;
      downloadLink.download = props.name + ".png";
      downloadLink.click();
    };

    // Charger les images et appeler onImagesLoaded quand elles sont toutes chargées
    posterImage.onload = () => {
      console.log("Poster image loaded");
      if (logoImage.complete) {
        onImagesLoaded();
      }
    };

    logoImage.onload = () => {
      console.log("Logo image loaded");
      if (posterImage.complete) {
        onImagesLoaded();
      }
    };

    qrImage.onload = () => {
      console.log("QR code image loaded");
      if (posterImage.complete && logoImage.complete) {
        onImagesLoaded();
      }
    };

    // Lancer le chargement des images
    qrImage.src = qrUrl;
  };

  return (
    <div
      style={{
        height: "auto",
        margin: "0 auto",
        maxWidth: 64,
        width: "100%",
        marginBottom: "20px",
      }}
      ref={qrRef}
    >
      <QRCode
        size={256}
        style={{ height: "auto", maxWidth: "100%", width: "100%" }}
        value={val}
        viewBox={`0 0 256 256`}
      />
      <button onClick={handleExport}>Exporter QR Code</button>
    </div>
  );
}

export default GenerateQR;
