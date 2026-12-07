// AddDetails.js
import { Stack } from '@mui/material';
import { useValue } from '../../../../../../Context/ContextProvider';
import InfoField from './InfoField';

const AddDetails = () => {
  const {
    state: { details },
    dispatch,
  } = useValue();

  return (
    <Stack sx={{ alignItems: 'center', '& .MuiTextField-root': { width: '100%', maxWidth: 500, m: 1 } }}>
      <InfoField mainProps={{ name: 'nom_event', label: 'Titre Evenement', value: details.nom_event }} minLength={2} />
      <InfoField mainProps={{ name: 'date', label: 'Date', value: details.date, type: 'date' }} minLength={2} />
      <InfoField mainProps={{ name: 'adresse', label: 'Adresse', value: details.adresse }} minLength={2} />
      <InfoField mainProps={{ name: 'nbr_pers', label: 'Nombre de personne Attendue', value: details.nbr_pers, type: 'text'  }} minLength={1} />
      <InfoField mainProps={{ name: 'jour_event', label: 'Jour de l\'événement', value: details.jour_event }} minLength={2} />
      <InfoField mainProps={{ name: 'categorie_event', label: 'Categorie de l\'événement', value: details.categorie_event }} minLength={2} />
      <InfoField mainProps={{ name: 'prix', label: 'Prix', value: details.prix }} minLength={2} />
      <InfoField mainProps={{ name: 'description', label: 'Description', value: details.description }} minLength={2} optionalProps={{ multiline: true, rows: 4 }} />
    </Stack>
  );
};

export default AddDetails;
