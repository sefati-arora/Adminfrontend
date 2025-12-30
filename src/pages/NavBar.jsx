import "./NavBar.css";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Bell, UserCog2 } from "lucide-react";
function NavBar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, logout!",
    })
      navigate("./");
  };
  return (
    <>
      <div className="Nav-conatiner">
        <h2>ADMIN PANEL</h2>
        <label className="notify">
          <Bell size={25} />
        </label>
        <label className="Admin-controller">
          <UserCog2 size={18} />
          Admin
          <select
            onChange={(e) => {
              if (e.target.value) {
                
                navigate(e.target.value);
                
              }
              if(e.target.value=="logout")
              {
                handleLogout();
              }
            }}
          >
            <option value="logout">Logout</option>
            <option value="/password">Password Change</option>
            <option>Setting</option>
            <option value="/AdminUpdate">Profile Update</option>
            <option value="/profile">Complete Profile</option>
          </select>
        </label>
      </div>
    </>
  );
}
export default NavBar;
