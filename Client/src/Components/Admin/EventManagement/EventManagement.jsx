import { useState } from "react";
import ListSubheader from "@mui/material/ListSubheader";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";

import QrCodeIcon from "@mui/icons-material/QrCode";
import DashboardIcon from "@mui/icons-material/Dashboard";

import NavBar from "../../NavBar/NavBar";
import QRScan from "./QRScanner/QRCode";
import EventList from "./EventList/EventList";

import './EventManagement.css'

function EventManagement() {
  const [choice, setChoice] = useState("Scan");
  return (
    <div>
      <NavBar role="admin" />
      <div className="DFR event">
        <div className="D_Left">
          <div className="Menu">
            <List
              sx={{ width: "100%", minWidth: 285, bgcolor: "background.paper" }}
              component="nav"
              aria-labelledby="nested-list-subheader"
              subheader={
                <ListSubheader component="div" id="nested-list-subheader">
                  Menu
                </ListSubheader>
              }
            >
              <ListItemButton onClick={() => setChoice("Scan")}>
                <ListItemIcon>
                  <DashboardIcon />
                </ListItemIcon>
                <ListItemText primary="Scanner les billets" />
              </ListItemButton>
              <Divider variant="middle" component="li" />
              <ListItemButton onClick={() => setChoice("EventManagement")}>
                <ListItemIcon>
                  <QrCodeIcon />
                </ListItemIcon>
                <ListItemText primary="Listes des Evenements" />
              </ListItemButton>
              <Divider variant="middle" component="li" />
            </List>
          </div>
        </div>
        <div className="D_Right">
          {choice === "Scan" ? <QRScan /> : <EventList />}
        </div>
      </div>
    </div>
  );
}

export default EventManagement;
