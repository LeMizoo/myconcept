import React from "react";
import { Typography } from "@mui/material";
import { Link } from "react-router-dom";

import LogoNavBar from "../../Media/ConceptLogo.png";
import MenuDrawer from "./MenuDrawer";

import "./Navbar.css";

const NavBar = (props) => {
  return (
    <div className="navBar">
      <Link className="homeBtn DFR" to="/">
        <img alt="logoConceptLive" src={LogoNavBar} />
        <Typography
          variant="h6"
          component="h1"
          noWrap
          sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}
        >
          ConceptLive
        </Typography>
      </Link>
      {props.role === "admin" && (
        <>
          <Link to="/Usermanagement">
            <Typography
              variant="h6"
              component="h1"
              noWrap
              sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}
            >
              Gestion des utilisateurs
            </Typography>
          </Link>
          <Link to="/Eventmanagement">
            <Typography
              variant="h6"
              component="h1"
              noWrap
              sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}
            >
              Gestion des évènements
            </Typography>
          </Link>
        </>
      )}
      <MenuDrawer role={props.role} />
    </div>
  );
};

export default NavBar;
