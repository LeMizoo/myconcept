import { Paper } from '@mui/material';
import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import ImagesList from './ImagesList';
import ProgressList from './progressList/ProgressList';
import { useValue } from '../../../../../Context/ContextProvider';

const AddImages = () => {
  const [files, setFiles] = useState([]);
  const { state, dispatch } = useValue();

  const onDrop = useCallback((acceptedFiles) => {
    setFiles(acceptedFiles);
  }, []);
  
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
  });

  const addImageToState = (imageURL) => {
    dispatch({
      type: 'UPDATE_IMAGES',
      payload: [...state.images, imageURL], // Ajoutez l'URL de l'image téléchargée
    });
  };

  return (
    <>
      <Paper
        sx={{
          cursor: 'pointer',
          background: '#fafafa',
          color: '#bdbdbd',
          border: '1px dashed #ccc',
          '&:hover': { border: '1px solid #ccc' },
        }}
      >
        <div style={{ padding: '16px' }} {...getRootProps()}>
          <input {...getInputProps()} />
          {isDragActive ? (
            <p style={{ color: 'green' }}>Drop the files here...</p>
          ) : (
            <p>Drag 'n' Drop some files here, or click to select files</p>
          )}
          <em>(images with *.jpeg, *.png, *.jpg extension will be accepted)</em>
        </div>
      </Paper>

      {/* Affichage des fichiers en cours de téléchargement */}
      <ProgressList files={files} addImageToState={addImageToState} />

      {/* Affichage des images téléchargées */}
      <ImagesList />
    </>
  );
};

export default AddImages;
