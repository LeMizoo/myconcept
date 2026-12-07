import { Delete, Edit, Preview } from '@mui/icons-material';
import { Box, IconButton, Tooltip } from '@mui/material';
import React from 'react';
import { useValue } from '../../../../../Context/ContextProvider';
import { deleteClients } from '../../../../../actions/clients';
import { useNavigate } from 'react-router-dom';

const GuestActions = ({ params }) => {
  console.log(params); // Vérifiez la structure des données
  const { dispatch, state: { currentUser, clients=[] } } = useValue();
  const navigate = useNavigate();

  const handleEdit = () => {
      dispatch({ type: 'UPDATE_CLIENT', payload: params.row });
      navigate(`/editclient/${params.row._id}`);
  };

  const handlePreview = () => {
    dispatch({ type: 'UPDATE_CLIENT', payload: params.row });
    navigate(`/client/${params.row._id}`);
  };

  return (
    <Box>
      <Tooltip title="Détails du client">
        <IconButton onClick={handlePreview}>
          <Preview />
        </IconButton>
      </Tooltip>

      <Tooltip title="Modifier le client">
        <IconButton onClick={handleEdit}>
          <Edit />
        </IconButton>
      </Tooltip>

      <Tooltip title="Supprimer le client">
        <IconButton onClick={() => deleteClients(params.row, currentUser, dispatch)}>
          <Delete />
        </IconButton>
      </Tooltip>
    </Box>
  );
};

  

export default GuestActions;
