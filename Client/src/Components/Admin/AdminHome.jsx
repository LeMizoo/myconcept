import NavBar from "../NavBar/NavBar";
import UserList from "./UserManagement/UserList";

export default function AdminHome() {

  return (
    <>
      <NavBar role="admin" />
      <UserList />
    </>
  );
}
