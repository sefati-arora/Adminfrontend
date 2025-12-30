import { useState } from "react";
import "./ProfileUpdate.css";
import Swal from "sweetalert2";
import ApiEndPoint from "../components/ApiEndPoint";
import useApi from "../components/useApi";
function Profile() {
  const [firstName, setName] = useState("");
  const [lastName, setlastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [Bio, setBio] = useState("");
  const { postData } = useApi();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!firstName) {
      Swal.fire({
        icon: "info",
        title: "Name must required",
        text: "Name must required",
      });
    }
    if (!lastName) {
      Swal.fire({
        icon: "info",
        title: "LastName must required",
        text: "LastName must required",
      });
    }
    if (!phoneNumber) {
      Swal.fire({
        icon: "info",
        title: "PhoneNumber must required",
        text: "PhoneNumber must required",
      });
    }
    if (!countryCode) {
      Swal.fire({
        icon: "info",
        title: "countryCode must required",
        text: "countryCode must required",
      });
    }
    if (!Bio) {
      Swal.fire({
        icon: "info",
        title: "Bio must required",
        text: "Bio must required",
      });
    }
    if (!firstName || !lastName || !phoneNumber || !countryCode || !Bio) {
      Swal.fire({
        icon: "info",
        title: "field required",
        text: "NAME , LASTNAME , COUNTRYCODE,PHONENUMBER ,Bio MUST REQUIRED",
      });
      return;
    }
    const data = { firstName, lastName, countryCode, phoneNumber, Bio };
    try {
      const response = await postData(ApiEndPoint.profileCreated, data);
      if (!response) {
        Swal.fire({
          icon: "error",
          title: "ERROR",
          text: "Server not responding",
        });
      }
      if (response.message == "ADMIN PROFILE COMPLETED") {
        Swal.fire({
          icon: "success",
          title: "Profile completed Successful",
          text: response.message,
          confirmButtonText: "OK",
        });
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: error.message || "Something went wrong",
      });
    }
  };
  return (
    <>
      <div className="profile-update">
        <h4>ADMIN PROFILE!</h4>
        <div className="Profile-container">
          <span className="name">Name:</span>
          <input className="input_name"
            type="text"
            value={firstName}
            placeholder="NAME."
            onChange={(e) => setName(e.target.value)}
          />
          <span className="lastName">LastName:</span>
          <input  className="input_lastName"
            type="text"
            value={lastName}
            placeholder="LAST NAME."
            onChange={(e) => setlastName(e.target.value)}
          />
          <span className="countryCode">CountryCode:</span>
          <input   className="input_countryCode"
            type="text"
            value={countryCode}
            placeholder="COUNTRY CODE."
            onChange={(e) => setCountryCode(e.target.value)}
          />
          <span className="pnumber">PhoneNumber:</span>
          <input   className="input_phoneNumber"
            type="tel"
            value={phoneNumber}
            placeholder="PHONE NUMBER"
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
          <span className="Bio">Bio:</span>
          <input   className="input_Bio"
            type="text"
            value={Bio}
            placeholder="Bio"
            onChange={(e) => setBio(e.target.value)}
          />
          <button className="btn" onClick={handleSubmit}>
            CREATE
          </button>
        </div>
      </div>
    </>
  );
}
export default Profile;
