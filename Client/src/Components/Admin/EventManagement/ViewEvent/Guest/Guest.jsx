import React, { useEffect, useState } from 'react';
import { Box, Typography, TextField, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableFooter, TablePagination, Paper } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import IconButton from '@mui/material/IconButton';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import LastPageIcon from '@mui/icons-material/LastPage';
import moment from 'moment'; // Assurez-vous que le chemin d'importation est correct
import GuestActions from './GuestAction'; // Assurez-vous que le chemin est correct
import Navbar from "../../../../NavBar/NavBar"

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
      <IconButton onClick={handleFirstPageButtonClick} disabled={page === 0} aria-label="first page">
        <FirstPageIcon />
      </IconButton>
      <IconButton onClick={handleBackButtonClick} disabled={page === 0} aria-label="previous page">
        <KeyboardArrowLeft />
      </IconButton>
      <IconButton onClick={handleNextButtonClick} disabled={page >= Math.ceil(count / rowsPerPage) - 1} aria-label="next page">
        <KeyboardArrowRight />
      </IconButton>
      <IconButton onClick={handleLastPageButtonClick} disabled={page >= Math.ceil(count / rowsPerPage) - 1} aria-label="last page">
        <LastPageIcon />
      </IconButton>
    </Box>
  );
}

const Guest = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [clients, setClients] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchValue, setSearchValue] = useState("");
  const [filteredClients, setFilteredClients] = useState([]);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/client/event/${eventId}`);
        setClients(response.data.result); // Assurez-vous que la réponse contient les clients
      } catch (error) {
        console.error('Erreur lors de la récupération des clients', error);
      }
    };
    fetchClients();
  }, [eventId]);

  useEffect(() => {
    handleFilter();
  }, [clients, searchValue]);

  const handleFilter = () => {
    let filteredData = [...clients]; // Crée une copie de clients

    if (searchValue !== "") {
      filteredData = filteredData.filter(client =>
        client.name.toLowerCase().includes(searchValue.toLowerCase())
      );
    }

    setFilteredClients(filteredData);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const columns = [
    { field: "name", headerName: "Nom de l'invité", width: 150 },
    { field: "email", headerName: "Contact", width: 200 },
    { field: "num_billet", headerName: "Numéro Billet", width: '10vw' },
    { field: "num_table", headerName: "Numéro de Table", width: '1vw' },
    { field: "payement", headerName: "Statut payement", width: 120 },
    {
      field: "actions",
      headerName: "Actions",
      type: "actions",
      renderCell: (params) => <GuestActions {...{ params }} />, // Intégration du composant GuestActions
    },
  ];

  return (
    <>
    <Navbar role="admin" />
    <Box>
      <Typography variant="h4" sx={{ marginBottom: 2 }}>
      </Typography>

      <Box sx={{ marginBottom: 2, display: 'flex', justifyContent: 'space-between' }}>
        <TextField
          label="Recherche par nom"
          variant="outlined"
          size="small"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
        <Button 
          variant="contained" 
          onClick={() => navigate(`/addguest/${eventId}`)} // Redirige vers la création de client avec l'eventId
        >
          Ajouter un nouveau Invité
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 500 }} aria-label="client list table">
          <TableHead sx={{ backgroundColor: "hsl(223deg 49% 45%)" }}>
            <TableRow>
              {columns.map((column) => (
                <TableCell key={column.field}>{column.headerName}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredClients.length > 0 ? (
              (rowsPerPage > 0 ? filteredClients.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage) : filteredClients)
                .map((client) => (
                  <TableRow key={client._id}>
                    {columns.map((column) => (
                      <TableCell key={column.field}>
                        {column.field === 'createdAt' ? moment(client[column.field]).format('YYYY-MM-DD HH:mm:ss') : client[column.field]}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} align="center">
                  Aucun Invité trouvé.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TablePagination
                rowsPerPageOptions={[5, 10, 25, { label: 'Tous', value: -1 }]}
                colSpan={6}
                count={filteredClients.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                ActionsComponent={TablePaginationActions}
              />
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>
    </Box>
    </>
  );
};

export default Guest;
