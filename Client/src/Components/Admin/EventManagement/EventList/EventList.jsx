import React, { useState, useEffect } from 'react';
import { Box, Typography, TextField, Button, Avatar, CircularProgress } from '@mui/material';
import { useValue } from '../../../../Context/ContextProvider';
import { getEvents } from '../../../../actions/events';
import moment from 'moment';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import TableHead from '@mui/material/TableHead';
import TableFooter from '@mui/material/TableFooter';
import TablePagination from '@mui/material/TablePagination';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import LastPageIcon from '@mui/icons-material/LastPage';
import { useNavigate } from 'react-router-dom';
import EventsActions from './EventAction';

function TablePaginationActions(props) {
  const { count, page, rowsPerPage, onPageChange } = props;

  const handleFirstPageButtonClick = (event) => {
    onPageChange(event, 0);
  };

  const handleBackButtonClick = (event) => {
    onPageChange(event, page - 1);
  };

  const handleNextButtonClick = (event) => {
    onPageChange(event, page + 1);
  };

  const handleLastPageButtonClick = (event) => {
    onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <Box sx={{ flexShrink: 0, ml: 2.5 }}>
      <IconButton
        onClick={handleFirstPageButtonClick}
        disabled={page === 0}
        aria-label="first page"
      >
        <FirstPageIcon />
      </IconButton>
      <IconButton
        onClick={handleBackButtonClick}
        disabled={page === 0}
        aria-label="previous page"
      >
        <KeyboardArrowLeft />
      </IconButton>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="next page"
      >
        <KeyboardArrowRight />
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="last page"
      >
        <LastPageIcon />
      </IconButton>
    </Box>
  );
}

const EventList = () => {
  const { state: { events = [], loading, alert }, dispatch } = useValue();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [filteredRows, setFilteredRows] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const navigate = useNavigate();

  // Chargement des events si non encore chargés
  useEffect(() => {
    console.log("useEffect - events", events);
    if (!Array.isArray(events) || events.length === 0) {
      console.log("Chargement des events...");
      getEvents(dispatch); // Appel à l'API pour charger les events
    }
  }, [dispatch, events]);

  // Mise à jour de filteredRows lorsque events ou searchValue change
  useEffect(() => {
    console.log("useEffect - filteredRows", filteredRows);
    handleFilter();
  }, [events, searchValue]);

  const handleFilter = () => {
    if (!Array.isArray(events)) {
      console.error("Les données des events ne sont pas un tableau.");
      return;
    }

    let filteredData = [...events]; // Crée une copie de events

    // Filtrage par recherche
    if (searchValue !== '') {
      filteredData = filteredData.filter((event) =>
        event.nom_event.toLowerCase().includes(searchValue.toLowerCase())
      );
    }

    console.log("handleFilter - filteredData", filteredData);
    setFilteredRows(filteredData);
  };

  const columns = [
    { field: 'nom_event', headerName: "Nom de l'évènement", width: 140 },
    { field: 'description', headerName: 'Description', width: 140 },
    { field: 'prix', headerName: 'Prix', width: 90 },
    { field: 'categorie_event', headerName: 'Catégorie', width: 170 },
    { field: 'jour_event', headerName: "Jour de l'évènement", width: 100 },
    { field: 'adresse', headerName: "Adresse de l'évènement", width: 100 },
    { field: 'nbr_pers', headerName: 'Personnes Attendues', width: 100 },
    { field: 'date', headerName: 'Date', width: 170 },
    { field: 'promotion', headerName: 'Promotion', width: 100 },
    {
      field: 'images',
      headerName: 'Images',
      width: 200,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', flexDirection: 'row', gap: 1 }}>
          {params.row.images && params.row.images.length > 0 ? (
            params.row.images.map((image, index) => (
              <Avatar key={index} src={image} alt={`Event image ${index + 1}`} sx={{ width: 50, height: 50 }} />
            ))
          ) : (
            <Typography>No image</Typography>
          )}
        </Box>
      ),
    },
    {
      field: 'createdAt',
      headerName: 'Créer le',
      width: 200,
      renderCell: (params) => moment(params.row.createdAt).format('DD-MM-YYYY HH:mm:ss'),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      type: 'actions',
      renderCell: (params) => <EventsActions {...{ params }} />,
    },
  ];

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Box>
      <Typography
        variant="h2"
        sx={{
          marginBottom: 2,
          color: "hsl(59deg 98% 49%);",
          textAlign: "center",
          fontFamily: "Georgia ",
        }}
      >
        LISTE DES EVENEMENTS
      </Typography>

      {/* Affichage du spinner de chargement si loading est true */}
      {loading && (
        <Box sx={{ textAlign: 'center', marginBottom: 2 }}>
          <CircularProgress />
          <Typography variant="h6" sx={{ marginTop: 2 }}>
            Chargement des événements...
          </Typography>
        </Box>
      )}

      {/* Affichage d'alerte */}
      {alert.open && (
        <Box sx={{ marginBottom: 2, backgroundColor: alert.severity === 'error' ? 'red' : 'green', padding: 2 }}>
          <Typography variant="h6" color="white">{alert.message}</Typography>
        </Box>
      )}

      <Box sx={{ marginBottom: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <TextField
            label="Recherche par nom"
            variant="outlined"
            size="small"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </Box>
        <Box>
          <Button variant="contained" onClick={() => navigate('/addevent')}>
            Nouveau évènement
          </Button>
        </Box>
      </Box>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 500 }} aria-label="event list table">
          <TableHead sx={{ backgroundColor: 'hsl(223deg 49% 45%)' }}>
            <TableRow>
              {columns.map((column) => (
                <TableCell key={column.field} align="left">
                  {column.headerName}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {Array.isArray(filteredRows) && filteredRows.length > 0
              ? (rowsPerPage > 0
                  ? filteredRows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  : filteredRows
                ).map((event) => (
                  <TableRow key={event._id}>
                    {columns.map((column) => (
                      <TableCell key={column.field} align="left">
                        {column.renderCell ? column.renderCell({ row: event }) : event[column.field]}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              : (
                <TableRow>
                  <TableCell colSpan={columns.length} align="center">
                    Aucun event trouvé.
                  </TableCell>
                </TableRow>
              )
            }
          </TableBody>
          <TableFooter>
            <TableRow>
              <TablePagination
                rowsPerPageOptions={[5, 10, 25, { label: 'Tous', value: -1 }]}
                colSpan={5}
                count={filteredRows.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                ActionsComponent={TablePaginationActions}
                labelRowsPerPage="Lignes par pages"
              />
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default EventList;
