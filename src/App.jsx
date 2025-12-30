import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage.jsx';
import Layout from './pages/LayoutWrapper.jsx';
import Profile from './pages/ProfileUpdate.jsx';
import AdminUpdate from './pages/adminUpdate.jsx';
import UserProfile from './pages/userProfile.jsx';
import Booking from './pages/booking.jsx';
import DriverFeatch from './pages/Driverfetach.jsx';
import DashBoard from './pages/dashBorad.jsx';
import BookingView from './pages/bookingView.jsx';
import UserProfileView from './pages/userProfileView.jsx';
import DriverView from './pages/DriverView.jsx';
function App() {
 

  return (
  
      <Routes>
        <Route path="/" element={<LoginPage />} />

        <Route element={<Layout  />}>
        <Route path="/AdminUpdate" element={<AdminUpdate/>}/>
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/userProfile" element={<UserProfile/>}/>
        <Route path="/Booking" element={<Booking/>}/>
        <Route path="/Booking/view/:id" element={<BookingView/>}/>
        <Route path="/user/view/:id" element={<UserProfileView/>}/>
        <Route path="/driver/view/:driverId" element={<DriverView/>}/>
        <Route path="/driver" element={<DriverFeatch/>}/>
        <Route path="/dashBoard" element={<DashBoard/>}/>
          {/* <Route path="/dashboard" element={<Dashboard />} /> */}
        </Route>
      </Routes>

  
  );
}

export default App;
