import React, { useState, useEffect } from "react";
import Navbar from "../NavBar/NavBar";

function Home() {
  const [role, setRole] = useState(null);

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    if (currentUser) {
      const user = JSON.parse(currentUser);
      setRole(user?.role);
    }
  }, []);

  return (
    <>
      <Navbar role={role} />
      <div>
        <h1>Bienvenue sur la page d'accueil</h1>
      </div>
    </>
  );
}

export default Home;
