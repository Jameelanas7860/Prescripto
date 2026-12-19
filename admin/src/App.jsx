import { useContext } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { AdminContext } from './context/AdminContext';
import { DoctorContext } from './context/DoctorContext';
import AddDoctors from "./pages/Admin/AddDoctors";
import AllAppointents from "./pages/Admin/AllAppointments";
import Dashboard from "./pages/Admin/Dashboard";
import DoctorList from "./pages/Admin/DoctorList";
import DoctorAppointment from './pages/Doctors/DoctorAppointment';
import DoctorDashboard from './pages/Doctors/DoctorDashboard';
import DoctorProfile from './pages/Doctors/DoctorProfile';
import Login from "./pages/Login";


const App = () => {

  const {atoken} = useContext(AdminContext)
  const {dtoken} =  useContext(DoctorContext)
 

  return atoken || dtoken ? (
    <div className='bg-[#F8F8FD]'> 
     <ToastContainer/>
     <Navbar/>
     <div className='flex items-start'>
      <Sidebar/>
      <Routes>
        {/*----------Admin Routes---------*/}
        <Route path='/' element={<></>}/>
        <Route path='/admin-dashboard' element={<Dashboard/>}/>
        <Route path='/all-appointments' element={<AllAppointents/>}/>
        <Route path='/add-doctor' element={<AddDoctors/>}/>
        <Route path='/doctor-list' element={<DoctorList/>}/>
        {/*----------Doctors Routes---------*/}
        <Route path='/doctor-dashboard' element = {<DoctorDashboard/>} />
        <Route path='/doctor-appointment' element = {<DoctorAppointment/>} />
        <Route path='/doctor-profile' element={<DoctorProfile/>}/>
      </Routes>
     </div>
    </div>
  ) : (
    <>
        <Login/>
      <ToastContainer/>

    </>
  )
}

export default App
