import NavBar from "../../NavBar/NavBar";
import UserList from "./UserList";

function UserManagement() {
  return (
    <div>
      <NavBar role="admin" />
      <UserList />
    </div>
  );
}

export default UserManagement;
