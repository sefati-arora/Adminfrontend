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
} from "lucide-react";
import {Link} from "react-router-dom";
import './SideBar.css';
function SideBar()
{
   return(
    <>
    <div className="Side-container">
       <ul className="Side-Bar">
        <li className="dash"><LayoutDashboard size={18}/><Link to ="/dashBoard">DASH BOARD</Link></li>
        <li><User size={18}/><Link to='/userProfile'>User Profile</Link></li>
        <li><Package size={18}/><Link to='/Booking'>Booking</Link></li>
        <li><UserPlus size={18}/>Subscription</li>
        <li><Truck size={18}/><Link to="/driver">Driver's</Link></li>
        <li><Download size={18}/>Message</li>
        <li><TrendingUp size={18}/>Revenue</li>
        <li><Layers size={18}/>Orders</li>
       </ul>
       </div>
    </>
   )
}
export default SideBar;