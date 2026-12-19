import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { assets } from "../assets/assets"
import { AdminContext } from "../context/AdminContext"
import { DoctorContext } from "../context/DoctorContext"
const Navbar = () => {

    const {atoken , setAToken}= useContext(AdminContext)
    const {dtoken, setDToken} = useContext(DoctorContext)

    const navigate  = useNavigate()
    
    const Logout =  () => {
        navigate('/')
        atoken && setAToken('')
        atoken && localStorage.removeItem('atoken')
        dtoken && setDToken('')
        dtoken && localStorage.removeItem('dtoken')
    }

  return (
    <div className="flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white">
         <div className="flex items-center gap-2 text-xs">
            <img className="w-36 sm:w-40 cursor-pointer" src={assets.admin_logo} alt="" />
            <p className="border px-2.5 py-0.5  rounded-full border-gray-500 text-gray-600">{atoken ? 'Admin' : 'Doctor'}</p>
         </div>
         <button onClick={Logout} className="bg-primary text-white text-sm px-10 py-2 rounded-full cursor-pointer">Logout</button>
    </div>
  )
}

export default Navbar
