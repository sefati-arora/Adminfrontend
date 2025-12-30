import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import ApiEndPoint from "../components/ApiEndPoint";
import { Trash2, Eye } from "lucide-react";
import useApi from "../components/useApi";
import './Driver.css';
import { useNavigate } from "react-router-dom";
function DriverFeatch()
{
  const[driver,setDriver]=useState([]);
  const {getData,postData} = useApi();
   const navigate = useNavigate();
  const handleSubmit=async()=>
  {
    try
    {
      const response=await getData(ApiEndPoint.driverFetch)
      if(response.message == "DRIVER FETCH")
      {
        setDriver(response.driver)
      }
      else {
              Swal.fire({
                icon: "error",
                title: "SERVER NOT RESPONDING",
                text: response.message || "ERROR",
              });
            }
    }
    catch(error)
    {
        Swal.fire({
            icon:"error",
            title:"ERROR",
            text:"ERROR WHILE FETCH DATA!"
        })
    }
  }
  const handleDelete=async(driverId)=>
  {
    try
    {
       const driver=await postData(ApiEndPoint.driverDelete,{driverId})
       if(driver.message=="DRIVER DELETED!")
       {
          Swal.fire({
                  icon: "success",
                  title: "DRIVER DELETED:",
                  text: "DRIVER DELETED",
                  confirmButtonText:"Yes,delete",
                  showCancelButton:true
                });
                handleSubmit();
       }
       else
       {
        Swal.fire({
          icon:"error",
          title:"ERROR",
          text:"Something went wrong"
        })
       }
    }
    catch(error)
    {
        Swal.fire({
            icon:"error",
            title:"ERROR",
            text:"ERROR WHILE FETCH DATA!"
        })
    }
  }
   useEffect(() => {
    handleSubmit();
  }, []);
    return(
        <>
         <div className="driver-conatiner">
        <div className="driver-header">
          <h1>DRIVER LIST!</h1>
          <div className="driver-table">
            <table>
              <thead>
                <tr>
                  <th>name:</th>
                  <th>lastName:</th>
                  <th>email:</th>
                  <th>phoneNumber:</th>
                  <th>Action:</th>
                </tr>
              </thead>
              <tbody>
                {driver.length === 0 ? (
                  <tr>
                    <td
                      colSpan="4"
                      style={{ textAlign: "center", padding: "20px" }}
                    >
                      No Booking found
                    </td>
                  </tr>
                ) : (
                  driver.map((item, index) => (
                    <tr key={index}>
                      <td>{item.firstName}</td>
                      <td>{item.lastName}</td>
                      <td>{item.email}</td>
                      <td>{item.phoneNumber}</td>
                       <td>
                    <button
                      className="btn-delete"  onClick={() => handleDelete(item.id)}
                    >
                      <Trash2 size={18} />
                    </button>
                    <button
                      className="btn-view"   onClick={() => navigate(`/driver/view/${item.id}`)}
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
        </>
    )
}
export default DriverFeatch;