const API_BASE_URL="http://localhost:4001";
const ApiEndPoint=
{
     baseUrl:`${API_BASE_URL}`,
     adminLogin:`${API_BASE_URL}/api/adminLogin`,
     profileCreated:`${API_BASE_URL}/api/profileCreated`,
     EditProfile:`${API_BASE_URL}/api/EditProfile`,
     adminlogOut:`${API_BASE_URL}/api/adminlogOut`,
     Bookingfetch:`${API_BASE_URL}/api/Bookingfetch`,
     faqCreation:`${API_BASE_URL}/api/faqCreation`,
     contact:`${API_BASE_URL}/api/contact`,
     userFetch:`${API_BASE_URL}/api/userFetch`,
     driverFetch:`${API_BASE_URL}/api/driverFetch`,
     dashBoardDetails:`${API_BASE_URL}/api/dashBoardDetails`,
     getBooking:`${API_BASE_URL}/api/getBooking`,
     destroyBooking:`${API_BASE_URL}/api/destroyBooking`,
     userDelete:`${API_BASE_URL}/api/userDelete`,
     userView:`${API_BASE_URL}/api/userView`,
     driverDelete:`${API_BASE_URL}/api/driverDelete`,
     driverView:`${API_BASE_URL}/api/driverView`
}
export default ApiEndPoint;