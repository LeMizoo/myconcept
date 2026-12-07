import { Cancel } from '@mui/icons-material';
import {
  IconButton,
  ImageList,
  ImageListItem,
  ImageListItemBar,
} from '@mui/material';
import React from 'react';
import { useValue } from '../../../../../Context/ContextProvider';
import deleteFile from '../../../../../firebase/deleteFile';

const ImagesList = () => {
  const {
    state: { images, currentUser, updatedClient },
    dispatch,
  } = useValue();

  const handleDelete = async (image) => {
    dispatch({ type: 'DELETE_IMAGE', payload: image });
  
    // Mettre à jour l'état après suppression de l'image
    const updatedImages = state.images.filter((img) => img !== image);
    dispatch({ type: 'UPDATE_IMAGES', payload: updatedImages });
  
    if (updatedClient) {
      return dispatch({ type: 'UPDATE_DELETED_IMAGES', payload: [image] });
    }
  
    const imageName = image?.split(`${currentUser?.result?.id}%2F`)[1]?.split('?')[0];
  
    // Vérification de la validité du nom de l'image
    if (!imageName) {
      console.error('Image name is undefined or invalid.');
      return;
    }
  
    try {
      await deleteFile(`clients/${currentUser?.result?.id}/${imageName}`);
    } catch (error) {
      console.log('Error deleting the file:', error);
    }
  };
  

  return (
    <ImageList
      rowHeight={250}
      sx={{
        '&.MuiImageList-root': {
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))!important',
        },
      }}
    >
      {images.map((image, index) => (
        <ImageListItem key={index} cols={1} rows={1}>
          <img
            src={image}
            alt="clients"
            loading="lazy"
            style={{ height: '100%' }}
          />
          <ImageListItemBar
            position="top"
            sx={{
              background:
                'linear-gradient(to bottom, rgba(0,0,0,0.7)0%, rgba(0,0,0,0.3)70%, rgba(0,0,0,0)100%)',
            }}
            actionIcon={
              <IconButton
                sx={{ color: 'white' }}
                onClick={() => handleDelete(image)}
              >
                <Cancel />
              </IconButton>
            }
          ></ImageListItemBar>
        </ImageListItem>
      ))}
    </ImageList>
  );
};

export default ImagesList;
