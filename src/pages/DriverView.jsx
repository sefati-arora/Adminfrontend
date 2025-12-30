import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import ApiEndPoint from "../components/ApiEndPoint";
import useApi from "../components/useApi";
import "./booking.css";
import { useParams } from "react-router-dom";

function DriverView() {
  const { postData } = useApi();
  const [list, setList] = useState({});
  const { driverId } = useParams();

  const handleView = async () => {
    try{
        console.log(">>",driverId)
    const view = await postData(ApiEndPoint.driverView, { driverId });
    console.log("<<<<<<<<<",view)
    if (view.message) {
      setList(view.driver);
      console.log("<><><>",view.driver)
    } else {
      Swal.fire({ icon: "Error", title: view.message, text: "error" });
    }
}
catch(error)
{
      Swal.fire({
                icon:"error",
                title:"ERROR",
                text:"ERROR WHILE VIEW DRIVER!"
            })
}
  };
  useEffect(()=>
{
    handleView()
},[driverId]);
  return(
    <>
    <div className="driverView-container">
        <h2>Name:</h2>
        <input type="text" value={list.firstName || ""} placeholder="ENTER NAME" disabled/>
        <h2>lastName</h2>
        <input type="text" value={list.lastName || ""} placeholder="ENTER LASTNAME" disabled/>
        <h2>Email</h2>
        <input type="email" value={list.email || ""} placeholder="ENTER EMAIL" disabled/>
        <h2>phoneNumber</h2>
        <input type="tel" value={list.phoneNumber || ""} placeholder="ENTER PHONE NUMBER" disabled/>
    </div>
    </>
  )
}
export default DriverView;
