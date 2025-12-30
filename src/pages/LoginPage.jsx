import{useState,useEffect} from 'react';
 import{useNavigate}from "react-router-dom";
import Swal from "sweetalert2";
import './LoginPage.css';
import useApi from "../components/useApi";
import ApiEndpoint from "../components/ApiEndPoint";
import { useAuth } from "../context/authProvider";
function Login()
{
    const { login } = useAuth();
   const[email,setemail]=useState("");
   const[password,setpassword]=useState("");
   const[error,setError]=useState("")
    const { postDataWithOutToken } = useApi();
    const navigate = useNavigate();
    const handleSubmit=async(e)=>
    {
       e.preventDefault();
        setError("")
        if(!email) setError("EMAIL REQUIRED")
        if(!password) setError("PASSWORD REQUIRED")
        if(!email||!password)
        {
            Swal.fire({
              icon:"info",
              title:"REQUIRED",
              text:"EMAIL,PASSWORD REQUIRED"
            });
            return;
        }
      console.log(email)
      console.log(password)
      const data={email,password}
      try
      {
        const response=await postDataWithOutToken(ApiEndpoint.adminLogin,data)
        console.log(response)
        if(!response)
        {
             Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Server not responding",
      });
      return;
        }
        if(response.message=="ADMIN LOGIN!")
        {
         login({ admin: response.admin, token: response.token });
         Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: response.message,
        confirmButtonText: "OK",
      }).then(() => {
        navigate("/profile");
      });
        }
      }
      catch(error)
      {
        console.log(error)
        Swal.fire({
      icon: "error",
      title: "Login Failed",
      text: error.message || "Something went wrong",
    });
      }
    }
    return(
        <>
        <div className="Login-page">
            <div className="Login-conatiner">
                <h1>WELCOME!</h1>
                <span className="email">Email:</span>
                <input className='email-input' type="text" value={email} placeholder="EMAIL HERE.."onChange={(e) => setemail(e.target.value)} required/>
                <span className="password">Password:</span>
                <input className="password-input" value={password}type="password" placeholder="Password HERE.." required
                onChange={(e) => setpassword(e.target.value)}/>
                <button className="btn-save" onClick={handleSubmit}>SAVE</button>
            </div>
        </div>
        </>
    )
}
export default Login;

//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Ijk3MzgzZWYzLTJjZWEtNDZiNi1iMzRlLWE1MThmNjk2ZTU5YyIsImlhdCI6MTc2Njk4NjgyM30.6lf5iVghyuymKeZTEmVWDOKsYo8fdnFFP7tcPGiJBko