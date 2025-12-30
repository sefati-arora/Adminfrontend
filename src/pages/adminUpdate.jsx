import { useState } from "react";
import Swal from "sweetalert2";
import ApiEndPoint from "../components/ApiEndPoint";
import useApi from "../components/useApi";
import './adminUpdate.css';
function AdminUpdate() {
  const [firstName, setName] = useState("");
  const [lastName, setlastName] = useState("");
  const [email, setEmail] = useState("");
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
       return;
     }
     if (!lastName) {
       Swal.fire({
         icon: "info",
         title: "LastName must required",
         text: "LastName must required",
       });
       return;
     }
     if (!phoneNumber) {
       Swal.fire({
         icon: "info",
         title: "PhoneNumber must required",
         text: "PhoneNumber must required",
       });
       return;
     }
     if (!countryCode) {
       Swal.fire({
         icon: "info",
         title: "countryCode must required",
         text: "countryCode must required",
       });
       return;
     }
     if (!Bio) {
       Swal.fire({
         icon: "info",
         title: "Bio must required",
         text: "Bio must required",
       });
       return;
     }
     
    const data = { firstName, lastName, email, phoneNumber, countryCode, Bio };
    try {
      const response = await postData(ApiEndPoint.EditProfile, data);
      console.log(response)
      if (!response) {
        Swal.fire({
          icon: "error",
          title: "SERVER ERROR",
          text: "SERVER NOT RESPONDING!",
        });
      }
            Swal.fire({
              icon: "success",
              title: "Profile completed Successful",
              text:response.message,
              confirmButtonText: "OK",
            });
          
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "ADMIN UPDATE FAILED!",
        text:error.message || "error",
      });
    }
  };
  return (
    <>
      <div className="Update-conatiner">
        <h1>UPDATE PROFILE</h1>
        <span className="name-update">Name:</span>
        <input
          className="nameUpdate-input"
          value={firstName}
          placeholder="ENTER YOUR NAME"
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
        <span className="lastName-update">LastName:</span>
        <input
          className="lastName-input"
          value={lastName}
          placeholder="ENTER YOUR LASTNAME"
          onChange={(e) => {
            setlastName(e.target.value);
          }}
        />
        <span className="email-update">Email:</span>
        <input
          className="emailUpdate-input"
          value={email}
          placeholder="ENTER EMAIL"
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
        <span className="countryCode-update">CountryCode:</span>
        <input
          className="countryCodeUpdate-input"
          value={countryCode}
          placeholder="Enter CountryCode"
          onChange={(e) => {
            setCountryCode(e.target.value);
          }}
        />
        <span className="phoneNumber-update">PhoneNumber:</span>
        <input
          className="phoneNumberUpdate-input"
          value={phoneNumber}
          placeholder="Enter phoneNumber"
          onChange={(e) => {
            setPhoneNumber(e.target.value);
          }}
        />
        <span className="Bio-update">Bio:</span>
        <input
          className="BioUpdate-input"
          value={Bio}
          placeholder="Enter Bio"
          onChange={(e) => {
            setBio(e.target.value);
          }}
        />
        <button className="btn-Update" onClick={handleSubmit}>
            UPDATE
         </button>
      </div>
    </>
  );
}
export default AdminUpdate;
