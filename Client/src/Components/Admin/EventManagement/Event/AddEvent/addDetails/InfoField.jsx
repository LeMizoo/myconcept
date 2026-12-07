// InfoField.js
import { Avatar, InputAdornment, TextField } from '@mui/material';
import React, { useState } from 'react';
import { useValue } from '../../../../../../Context/ContextProvider';
import pendingIcon from './icons/progress1.svg';
import { Check } from '@mui/icons-material';

let timer;

const InfoField = ({ mainProps, optionalProps = {}, minLength }) => {
  const { dispatch } = useValue();
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    dispatch({
      type: 'UPDATE_DETAILS',
      payload: { [e.target.name]: e.target.value },
    });

    if (!editing) setEditing(true);
    clearTimeout(timer);

    timer = setTimeout(() => {
      setEditing(false);
      // Validation pour la longueur minimale
      if (e.target.value.length < minLength) {
        if (!error) setError(true);
        if (success) setSuccess(false);
      } else {
        if (error) setError(false);
        if (!success) setSuccess(true);
      }

      // Validation pour la date (si c'est une date et si elle est dans le futur)
      if (mainProps.type === 'date') {
        const today = new Date().toISOString().split('T')[0]; // Date d'aujourd'hui en format YYYY-MM-DD
        if (e.target.value < today) {
          setError(true);
          setSuccess(false);
        } else {
          setError(false);
          setSuccess(true);
        }
      }
    }, 1000);
  };

  return (
    <TextField
      {...mainProps}
      {...optionalProps}
      error={error}
      helperText={error && (mainProps.type === 'date' ? "La date doit être aujourd'hui ou dans le futur" : `ce champ doit être ${minLength} caractère ou plus`)}
      color={success ? 'success' : 'primary'}
      variant="outlined"
      onChange={handleChange}
      required
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            {editing ? (
              <Avatar src={pendingIcon} sx={{ height: 70 }} />
            ) : (
              success && <Check color="success" />
            )}
          </InputAdornment>
        ),
      }}
    />
  );
};

export default InfoField;
