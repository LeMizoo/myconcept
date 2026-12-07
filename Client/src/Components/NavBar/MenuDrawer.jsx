import React, { useState } from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { Link, useNavigate } from "react-router-dom";

import MenuIcon from "@mui/icons-material/Menu";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
import EventNoteIcon from "@mui/icons-material/EventNote";
import LogoutIcon from "@mui/icons-material/Logout";

import Logo from "../../Media/ConceptLogo.png";

export default function MenuDrawer(props) {
  const anchor = "right";

  const [state, setState] = useState({
    right: false,
  });

  const toggleDrawer = (anchor, open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  const navigate = useNavigate();

  const Logout = () => {
    localStorage.clear();
    navigate("/Authentification");
  };

  const list = (anchor) => (
    <Box
      sx={{ width: anchor === "top" || anchor === "bottom" ? "auto" : 250 }}
      role="presentation"
      onClick={toggleDrawer(anchor, false)}
      onKeyDown={toggleDrawer(anchor, false)}
    >
      <List className="logoContenair" key="logoDrawer">
        <img alt="logo" className="logoConceptDrawer" src={Logo} />
      </List>
      <List>
        {props.role === "admin" &&
          [
            "Gestion des utilisateurs",
            "Gestion des évènements",
          ].map((text, index) => (
            <React.Fragment key={text + index}>
              <Link
                to={
                  index === 0
                    ? "/Usermanagement"
                    : index === 1
                    ? "/EventManagement"
                    : null
                }
              >
                <ListItem key={text + index} disablePadding>
                  <ListItemButton>
                    <ListItemIcon>
                      {index === 0 ? (
                        <SupervisorAccountIcon />
                      ) : index === 1 ? (
                        <EventNoteIcon />
                      ) : null}
                    </ListItemIcon>
                    <ListItemText primary={text} />
                  </ListItemButton>
                </ListItem>
              </Link>
              <Divider key={`divider-${index}`} />
            </React.Fragment>
          ))}
        <ListItem key="LogOut" disablePadding>
          <ListItemButton onClick={Logout}>
            <ListItemIcon>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Se deconnecter" />
          </ListItemButton>
        </ListItem>
        <Divider key="divider-logout" />
      </List>
    </Box>
  );

  return (
    <div>
      <React.Fragment key={"right"}>
        <Button onClick={toggleDrawer(anchor, true)}>
          <MenuIcon />
        </Button>
        <Drawer
          anchor={anchor}
          open={state[anchor]}
          onClose={toggleDrawer(anchor, false)}
        >
          {list(anchor)}
        </Drawer>
      </React.Fragment>
    </div>
  );
}
