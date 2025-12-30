import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import ApiEndPoint from "../components/ApiEndPoint";
import useApi from "../components/useApi";
import { Trash2, Eye } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import "./userProfile.css";

function UserProfileView() {
    const { postData } = useApi();
    const [list, setList] = useState({});
    const { id } = useParams();
  const handleView = async () => {
    
    try {
        const View=await postData(ApiEndPoint.userView,{id})
        if(View.message == "USER FOUND!")
        {
            setList(View.user)
        }
        else
        {
            Swal.fire({
                icon:"error",
                title:"ERROR",
                text:View.message || "something went wrong"
            })
        }
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "Error",
        title: "ERROR WHILE VIEW BOOKING",
        text: "error",
      });
    }
  };
   useEffect(() => {
    handleView();
  }, [id]);

  return(
    <>
    <div className="userView-container">
        <div className="image"> {list.profileImage ? (
              <img src={`${ApiEndPoint.baseUrl}${list.profileImage}`} alt="User" />
            ) : (
              "No image"
            )}</div>
        <h3>Name:</h3>
        <input type="text" value={list.firstName || ""} placeholder="ENTER NAME" disabled />
        <h3>lastName:</h3>
        <input type="text" value={list.lastName || ""} placeholder="ENTER LASTNAME" disabled/>
          <h3>PhoneNumber:</h3>
        <input type="tel" value={list.phoneNumber|| ""} placeholder="ENTER PHONE NUMBER" disabled/>
          <h3>email:</h3>
        <input type="email" value={list.email || ""} placeholder="ENTER EMAIL" disabled/>
    </div>
    </>
  )
}
export default UserProfileView;
