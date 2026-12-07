import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Home from "./Components/Home/Home";
import Admin from "./Components/Admin/AdminHome";
import UserManagement from "./Components/Admin/UserManagement/UserManagement";
import EventManagement from "./Components/Admin/EventManagement/EventManagement";

import ClientList from "./Components/Admin/ClientManagement/ClientList/ClientList";
import CreateGuest from "./Components/Admin/EventManagement/ViewEvent/Guest/CreateGuest";
import EventList from "./Components/Admin/EventManagement/EventList/EventList";
import Login from "./Components/Auth/Login";
import Loading from "./IHM/Loading";
import Notification from "./IHM/Notification";
import ProtectedRoute from "./ProtectedRoute";

import "./App.css";
import ClientDetails from "./Components/Admin/ClientManagement/ViewClient/DetailsClient";
import EditClient from "./Components/Admin/ClientManagement/Edit/ClientEdit";
import AddEvent from "./Components/Admin/EventManagement/Event/AddEvent/AddEvent";
import EditEvent from "./Components/Admin/EventManagement/Edit/EventEdit";
import EventDetails from "./Components/Admin/EventManagement/ViewEvent/DetailsEvent";
import PrivacyPage from "./Components/PrivacyPage";
import VerifyEmailPrompt from "./IHM/verifyEmailPrompt";
import VerifyEmail from "./actions/verifyEmail";
import Guest from "./Components/Admin/EventManagement/ViewEvent/Guest/Guest";


function App() {
  const [token, setToken] = useState(
    JSON.parse(localStorage.getItem("currentUser"))?.token
  );
  const [role, setRole] = useState(
    JSON.parse(localStorage.getItem("currentUser"))?.role
  );

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    setToken(currentUser?.token);
    setRole(currentUser?.role);
  }, []);

  const isAuthenticated = !!token;

  return (
    <>
      <BrowserRouter>
        <Loading />
        <Notification />
        <Routes>
          <Route
            path="/Admin"
            element={
              <ProtectedRoute
                isAuthenticated={isAuthenticated}
                userRole={role}
                allowedRoles={["admin"]}
              >
                <Admin />
              </ProtectedRoute>
            }
          />
          <Route
            path="/UserManagement"
            element={
              <ProtectedRoute
                isAuthenticated={isAuthenticated}
                userRole={role}
                allowedRoles={["admin"]}
              >
                <UserManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/EventManagement"
            element={
              <ProtectedRoute
                isAuthenticated={isAuthenticated}
                userRole={role}
                allowedRoles={["admin"]}
              >
                <EventManagement />
              </ProtectedRoute>
            }
          />
          <Route path="/ClientList" element={<ClientList />} />
          <Route path="/Privacypage" element={<PrivacyPage />} />
          <Route path="/addguest/:eventId" element={<CreateGuest />} />
          <Route path="/client/:id" element={<ClientDetails />} />
          <Route path="/clients/event/:eventId" element={<Guest />} />
          <Route path="/editclient/:id" element={<EditClient />} />
          <Route path="/EventList" element={<EventList />} />
          <Route path="/addevent" element={<AddEvent />} />
          <Route path="/editEvent/:id" element={<EditEvent />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/Authentification" element={<Login />} />
          <Route path="/verify" element={<VerifyEmailPrompt />} />
          <Route path="/user/verify-email/:verificationToken" element={<VerifyEmail />} />
          <Route
            index
            path="/"
            element={
              token ? <Home /> : <Login />
            }
          />
          
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
