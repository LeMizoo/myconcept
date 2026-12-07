import React, { useState, useEffect } from "react";
import { Box, Typography, TextField, Button, Avatar } from "@mui/material";
import { useValue } from "../../../../Context/ContextProvider";
import { getClients } from "../../../../actions/clients";
import moment from "moment";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";
import TableHead from "@mui/material/TableHead";
import TableFooter from "@mui/material/TableFooter";
import TablePagination from "@mui/material/TablePagination";
import Paper from "@mui/material/Paper";
import IconButton from "@mui/material/IconButton";
import FirstPageIcon from "@mui/icons-material/FirstPage";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import LastPageIcon from "@mui/icons-material/LastPage";
import { useNavigate } from "react-router-dom";
import ClientsActions from "./clientAction";
import NavBar from "../../../NavBar/NavBar";
import { Cancel, Check } from "@mui/icons-material";
import GenerateQR from "./GenerateQR";
import LogoConceptTicket from "../../../../Media/ConceptLogo.png"
import PosterEvent from "../../../../Media/Poster1.jpg"

import "./ClientList.css";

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

const ClientList = () => {
  const {
    state: { clients = [] },
    dispatch,
  } = useValue();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [filteredRows, setFilteredRows] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();

  // Chargement des clients si non encore chargés
  useEffect(() => {
    if (!Array.isArray(clients) || clients.length === 0) {
      getClients(dispatch); // Appel à l'API pour charger les clients
    }
  }, [dispatch, clients]);

  // Mise à jour de filteredRows lorsque clients ou searchValue change
  useEffect(() => {
    handleFilter();
  }, [clients, searchValue]);

  const handleFilter = () => {
    if (!Array.isArray(clients)) {
      console.error("Les données des clients ne sont pas un tableau.");
      return;
    }

    let filteredData = [...clients]; // Crée une copie de clients

    // Filtrage par recherche
    if (searchValue !== "") {
      filteredData = filteredData.filter((client) =>
        client.name.toLowerCase().includes(searchValue.toLowerCase())
      );
    }
    setFilteredRows(filteredData);
  };

  const columns = [
    {/* {
      field: "photoURL",
      headerName: "Avatar",
      width: 60,
      renderCell: (params) => {
        const { photoURL, name } = params.row;
        return photoURL ? (
          <Avatar src={photoURL} />
        ) : (
          <Avatar>{name ? name[0] : "U"}</Avatar>
        );
      },
      sortable: false,
      filterable: false,
    },*/},
    { field: "name", headerName: "Nom client", width: 150 },
    { field: "email", headerName: "Contact", width: 200 },
    // { field: "adresse", headerName: "Adresse", width: 150 },
    // { field: "postal", headerName: "Adresse Postal", width: 150 },
    // { field: "tel", headerName: "Numéro Téléphone", width: 150 },
    { field: "num_billet", headerName: "Numéro Billet", width: '10vw' },
    { field: "num_table", headerName: "Numéro de Table", width: '1vw' },
    // {
    //   field: "active",
    //   headerName: "Presence",
    //   width: 100,
    //   renderCell: (params) => {
    //     const isActive = params.row.active;
    //     return isActive ? (
    //       <Check style={{ color: "green" }} /> // Si actif, icône "Check" verte
    //     ) : (
    //       <Cancel style={{ color: "red" }} /> // Si non actif, icône "Cancel" rouge
    //     );
    //   },
    //   sortable: false,
    //   filterable: false,
    // },
    { field: "payement", headerName: "Statut payement", width: 120 },
    { field: "eventId", headerName: "Evenement", width: 120 },
    // {
    //   field: "createdAt",
    //   headerName: "Créé le",
    //   width: 200,
    //   renderCell: (params) =>
    //     moment(params.row.createdAt).format("YYYY-MM-DD HH:mm:ss"),
    // },
    // { field: "QRCode", headerName: "QRCode", width: 120 },
    {
      field: "actions",
      headerName: "Actions",
      type: "actions",
      renderCell: (params) => <ClientsActions {...{ params }} />,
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
    <>
      <NavBar role="admin" />
      <div className="clientList">
        <Typography
          variant="h2"
          sx={{
            marginBottom: 2,
            color: "hsl(59deg 98% 49%);",
            textAlign: "center",
            fontFamily: "Georgia ",
          }}
        >
          LISTE DES CLIENTS
        </Typography>
        <Box
          sx={{
            marginBottom: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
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
            <Button variant="contained" onClick={() => navigate("/addclient")}>
              Ajouter un nouveau client
            </Button>
          </Box>
        </Box>

        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 500 }} aria-label="client list table">
            <TableHead sx={{ backgroundColor: "hsl(223deg 49% 45%)" }}>
              <TableRow>
                {columns.map((column) => (
                  <TableCell key={column.field} align="left">
                    {column.headerName}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {Array.isArray(filteredRows) && filteredRows.length > 0 ? (
                (rowsPerPage > 0
                  ? filteredRows.slice(
                      page * rowsPerPage,
                      page * rowsPerPage + rowsPerPage
                    )
                  : filteredRows
                ).map((client) => (
                  <TableRow key={client._id}>
                    {columns.map((column) => (
                      <TableCell key={column.field} align="left">
                        {column.field === "QRCode" ? (
                          <>
                            <GenerateQR
                              name={client.name}
                              email={client.email}
                              numChai={client.num_chaise}
                              numTab={client.num_table}
                              pay={client.payement}
                              logoUrl={LogoConceptTicket}
                              posterUrl={PosterEvent}
                            />
                          </>
                        ) : column.renderCell ? (
                          column.renderCell({ row: client })
                        ) : (
                          client[column.field]
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} align="center">
                    Aucun client trouvé.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TablePagination
                  rowsPerPageOptions={[5, 10, 25, { label: "Tous", value: -1 }]}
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
      </div>
    </>
  );
};

export default ClientList;
