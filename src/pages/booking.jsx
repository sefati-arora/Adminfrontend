import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { Trash2, Eye } from "lucide-react";
import ApiEndPoint from "../components/ApiEndPoint";
import useApi from "../components/useApi";
import "./booking.css";
import { useParams,useNavigate } from "react-router-dom";
function Booking() {
  const [booking, setBooking] = useState([]);
  const { getData,postData} = useApi();
  const navigate = useNavigate();
  const handleSubmit = async () => {
    try {
      const response = await getData(ApiEndPoint.Bookingfetch);
      console.log(response);
      if (response.message == "BOOKINGS:") {
        setBooking(response.booking);

        console.log(response.message);
        console.log("<<<", response.booking);
      } else {
        Swal.fire({
          icon: "error",
          title: "SERVER NOT RESPONDING",
          text: response.message || "ERROR",
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "ERROR WHILE FETCHING BOOKING!",
      });
    }
  };
  const handleDelete=async(bookingId)=>
  {
    try
    {
       const destroy=await postData(ApiEndPoint.destroyBooking,{bookingId})
        console.log("DELETE CLICKED, ID:", bookingId); 
       console.log("destroy:",destroy)
       if(destroy?.message  =="BOOKING DELETE SUCCESSFULLY!")
       {
            Swal.fire({
          icon: "success",
          title: "BOOKINGS:",
          text: "BOOKING DELETED",
           confirmButtonText: "Yes, delete!",
            showCancelButton: true,
        });
        handleSubmit();
       }
       else {
        Swal.fire({
          icon: "error",
          title: "SERVER NOT RESPONDING",
          text: destroy.message || "ERROR",
        });
      }
    }
    catch(error)
    {
      console.log(error)
      Swal.fire({
        icon:"error",
        title:"ERROR",
        text:"error"
      })
    }
  };
  console.log("booking", booking);
  console.log("delete",handleDelete)
  useEffect(() => {
    handleSubmit();
  }, []);
  return (
    <>
      <div className="booking-conatiner">
        <div className="booking-header">
          <h1>BOOKING!</h1>
          <div className="booking-table">
            <table>
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>PickUpLocation</th>
                  <th>DropLocation</th>
                  <th>select</th>
                  <th>passenger</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {booking.length === 0 ? (
                  <tr>
                    <td
                      colSpan="4"
                      style={{ textAlign: "center", padding: "20px" }}
                    >
                      No Booking found
                    </td>
                  </tr>
                ) : (
                  booking.map((item, index) => (
                     console.log(item.id),
                    <tr key={item.id}>
                      <td>{index +1}</td>
                      <td>{item.pickUpLocation}</td>
                      <td>{item.dropLocation}</td>
                      <td>{item.select}</td>
                      <td>{item.passenger}</td>
                       <td>
                    <button
                      className="btn-delete"  onClick={() => handleDelete(item.id)}
                    >
                      <Trash2 size={18} />
                    </button>
                    <button
                      className="btn-view"  onClick={() => navigate(`/Booking/view/${item.id}`)}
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
  );
}
export default Booking;
