import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import ApiEndPoint from "../components/ApiEndPoint";
import useApi from "../components/useApi";
import "./booking.css";
import { useParams } from "react-router-dom";

function BookingView() {
  const { postData } = useApi();
  const [list, setList] = useState({});
  const { id } = useParams(); 

  const handleView = async () => {
    try {
      console.log("id", id);

      if (!id) {
        Swal.fire({icon:"Error", title:"ID missing", text:"error"});
        return;
      }

      const view = await postData(ApiEndPoint.getBooking, {
        id
      });

      if (view.message === "BOOKING:") {
        setList(view.booking);
      } else {
        Swal.fire({icon:"Error", title:view.message, text:"error"});
      }
    } catch (error) {
      console.error(error);
      Swal.fire({icon:"Error",title: "ERROR WHILE VIEW BOOKING",text: "error"});
    }
  };

  useEffect(() => {
    handleView();
  }, [id]);

  return (
    <div className="bookingView-conatiner">
      <h4>PickUp Location</h4>
      <input value={list.pickUpLocation || ""} disabled />

      <h4>Drop Location</h4>
      <input value={list.dropLocation || ""} disabled />

      <h4>Select</h4>
      <input value={list.select || ""} disabled />

      <h4>Passenger</h4>
      <input value={list.passenger || ""} disabled />
    </div>
  );
}

export default BookingView;
