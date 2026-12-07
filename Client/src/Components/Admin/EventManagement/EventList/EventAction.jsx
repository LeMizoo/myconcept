import { Delete, Edit, Preview } from '@mui/icons-material';
import { Box, IconButton, Tooltip } from '@mui/material';
import React from 'react';
import { useValue } from '../../../../Context/ContextProvider';
import { deleteEvents } from '../../../../actions/events';
import { useNavigate } from 'react-router-dom';

const EventsActions = ({ params }) => {
    const { dispatch, state: { currentUser, events=[] } } = useValue();
    const navigate = useNavigate();
  
    const handleEdit = () => {
        dispatch({ type: 'UPDATE_EVENT', payload: params.row });
        navigate(`/editEvent/${params.row._id}`); // Redirection vers la page de modification avec l'ID
      };
      
  
    const handlePreview = () => {
      dispatch({ type: 'UPDATE_EVENT', payload: params.row });
      navigate(`/event/${params.row._id}`); // Redirection vers la page de consultation
    };
  
    return (
      <Box>
        <Tooltip title="Détails du event">
          <IconButton onClick={handlePreview}>
            <Preview />
          </IconButton>
        </Tooltip>
  
        <Tooltip title="Modifier le event">
          <IconButton onClick={handleEdit}>
            <Edit />
          </IconButton>
        </Tooltip>
  
        <Tooltip title="Supprimer le event">
          <IconButton onClick={() => deleteEvents(params.row, currentUser, dispatch)}>
            <Delete />
          </IconButton>
        </Tooltip>
      </Box>
    );
  };
  

export default EventsActions;
