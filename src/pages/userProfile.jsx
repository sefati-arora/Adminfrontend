import { useState,useEffect} from "react";
import Swal from "sweetalert2";
import ApiEndPoint from "../components/ApiEndPoint";
import useApi from "../components/useApi";
import { Trash2, Eye } from "lucide-react";
import { useNavigate} from "react-router-dom";
import './userProfile.css';
function UserProfile()
{
  const [user, setUser] = useState([]);
  const {  postData } = useApi();
  const navigate = useNavigate();
  const handleSumbit = async () => {
    try {
      const response = await postData(ApiEndPoint.userFetch);
      console.log(response);
      if (response && response.user) {
        setUser(response.user);
      } else {
        Swal.fire("USER NOT FETCH!");
      }
    } catch (error) {
      console.log(error);
      Swal.fire("ERROR!", "Server not respond!");
    }
  };
  const handleDelete=async(id)=>
  {
    try
    {
        const destroy=await postData(ApiEndPoint.userDelete,{id})
        console.log("DELETE CLICKED, ID:", id); 
       console.log("destroy:",destroy)
       if(destroy?.message  =="USER DELETE!")
       {
            Swal.fire({
          icon: "success",
          title: "USER DLETED:",
          text: "USER DELETED",
        });
        handleSumbit();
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
  }
  useEffect(() => {
    handleSumbit();
  }, []);
return(
    <>
    <div className="userprofile">
        <div className="userheader">
          <h1>User Profiles</h1>
        </div>
         <table className="user-table">
          <thead>
            <tr>
              <th>S NO.</th>
              <th>Profile Image:</th>
              <th>Name:</th>
              <th>LastName:</th>
              <th>PhoneNumber:</th>
              <th>Email:</th>
              <th>Button:</th>
            </tr>
          </thead>
          <tbody>
            {user.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  style={{ textAlign: "center", padding: "20px" }}
                >
                  No User found
                </td>
              </tr>
            ) : (
              user.map((user, index) => (
                <tr key={user.id}>
                  <td>{index + 1}</td>
                  <td>
                    {" "}
                    {user.profileImage ? (
                      <img
                        className="image"
                        src={`${ApiEndPoint.baseUrl}${user.profileImage}`}
                      />
                    ) : (
                      "No image"
                    )}
                  </td>
                  <td>{user.firstName}</td>
                  <td>{user.lastName}</td>
                  <td>{user.phoneNumber}</td>
                  <td>{user.email}</td>
                  <td>
                    <button
                      className="btn-delete" onClick={()=>{handleDelete(user.id)}}
                    >
                      <Trash2 size={18} />
                    </button>
                    <button
                      className="btn-view" onClick={() => navigate(`/user/view/${user.id}`)}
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
    </>
)
}
export default UserProfile;