import React, { useState, useEffect } from 'react';
import { Box, ImageListItem } from '@mui/material';
import { CheckCircleOutline } from '@mui/icons-material';
import CircularProgressWithLabel from './CircularProgressWithLabel';  // Composant de progression
import { v4 as uuidv4 } from 'uuid';
import uploadFileProgress from '../../../../../../firebase/uploadFileProgress';  // Assurez-vous de cette fonction
import { useValue } from '../../../../../../Context/ContextProvider';

const ProgressItem = ({ file, addImageToState }) => {
  const [progress, setProgress] = useState(0); // Progrès de l'upload
  const [uploadedImage, setUploadedImage] = useState(null); // URL de l'image après l'upload

  const {
    state: { currentUser },
    dispatch,
  } = useValue();

  useEffect(() => {
    const userId = currentUser?.id;
    if (!userId || !file) return; // Vérification de l'existence du fichier et de l'utilisateur

    // Fonction d'upload de l'image
    const uploadImage = async () => {
      const imageName = uuidv4() + '.' + (file?.name?.split('.').pop() || 'jpg');
      
      try {
        // Lancer l'upload et obtenir l'URL de l'image
        const url = await uploadFileProgress(file, `clients/${userId}`, imageName, setProgress);
        
        // Mise à jour de l'URL de l'image une fois l'upload terminé
        setUploadedImage(url);

        // Ajout de l'image à l'état global ou local après l'upload
        if (addImageToState) {
          addImageToState(url);
        }

        // Mettre à jour l'URL de la photo dans le store
        dispatch({ type: 'UPDATE_CLIENT_PHOTO', payload: url });

      } catch (error) {
        dispatch({
          type: 'UPDATE_ALERT',
          payload: { open: true, severity: 'error', message: error.message },
        });
        console.log(error);
      }
    };

    // Démarrer l'upload dès que le fichier est prêt
    uploadImage();

  }, [file, currentUser, dispatch, addImageToState]);

  return (
    <>
      {/* Affichage de l'image locale pendant l'upload avec la progression */}
      {uploadedImage ? (
        <ImageListItem cols={1} rows={1}>
          <img src={uploadedImage} alt="Uploaded" loading="lazy" />
          <Box sx={backDrop}>
            {progress < 100 ? (
              <CircularProgressWithLabel value={progress} />
            ) : (
              <CheckCircleOutline sx={{ width: 60, height: 60, color: 'lightgreen' }} />
            )}
          </Box>
        </ImageListItem>
      ) : (
        <ImageListItem cols={1} rows={1}>
          <img src={URL.createObjectURL(file)} alt="gallery" loading="lazy" />
          <Box sx={backDrop}>
            <CircularProgressWithLabel value={progress} />
          </Box>
        </ImageListItem>
      )}
    </>
  );
};


export default ProgressItem;

const backDrop = {
  position: 'absolute',
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(0,0,0, .5)',
};
