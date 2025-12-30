import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import {
  LayoutDashboard,
  User,
  Layers,
  Package,
  ClipboardList,
  Truck,
  Download,
  TrendingUp,
  FileText,
  UserPlus,
  User2,
} from "lucide-react";
import ApiEndPoint from "../components/ApiEndPoint";
import useApi from "../components/useApi";
import "./dashBoard.css";
import { Link } from "react-router-dom";
function DashBoard() {
  const [count, setCount] = useState({});
  const { getData } = useApi();
  const handleSubmit = async () => {
    try {
      const response = await getData(ApiEndPoint.dashBoardDetails);
      console.log(response);
      setCount(response);
      console.log(response);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "ERROR",
        text: "error",
      });
    }
  };

  useEffect(() => {
    handleSubmit();
  }, []);
  return (
    <>
      <div className="dashBoard-container">
        <div className="boxes">
          <div className="box1">
            <Link to="/userProfile">
              <h1><User size={30}/>USER:{count?.user || 0}</h1>
            </Link>
          </div>
          <div className="box2">
            <Link to="/Booking">
              <h1><Package size={25}/>BOOKING:{count?.booking || 0}</h1>
            </Link>
          </div>
          <div className="box3">
            <Link to="/driver">
              <h1><Truck size={24}/>Driver:{count?.driver || 0}</h1>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
export default DashBoard;
