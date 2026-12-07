import { Avatar, InputAdornment, TextField } from '@mui/material';
import React, { useState } from 'react';
import pendingIcon from './icons/progress1.svg';
import { Check } from '@mui/icons-material';

let timer;

const InfoField = ({ mainProps, optionalProps = {}, minLength }) => {
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  // Gérer le changement de valeur
  const handleChange = (e) => {
    if (!editing) setEditing(true);
    clearTimeout(timer);

    // Vérification de la longueur du champ
    timer = setTimeout(() => {
      setEditing(false);
      if (e.target.value.length < minLength) {
        if (!error) setError(true);
        if (success) setSuccess(false);
      } else {
        if (error) setError(false);
        if (!success) setSuccess(true);
      }
    }, 1000);
  };

  return (
    <TextField
      {...mainProps}
      {...optionalProps}
      error={error}
      helperText={error && `ce champ doit être ${minLength} caractère ou plus`}
      color={success ? 'success' : 'primary'}
      variant="outlined"
      required
      onChange={handleChange}
      inputProps={{ readOnly: false, disabled: false }} // Assurez-vous que le champ n'est pas désactivé
      // Le endAdornment va maintenant être directement passé sous `InputAdornment`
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
