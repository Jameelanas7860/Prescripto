import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";



export const AppContext = createContext()

const AppContextProvider = (props) => {

const currenySymbol = "$"
const backendUrl = import.meta.env.VITE_BACKEND_URL
const [doctors , setDoctors] = useState([])
const [token , setToken]= useState(localStorage.getItem('token') ?localStorage.getItem('token') : false)
const [ userData , setUserData] = useState(false)


const loadUserProfileData = async () => {
    try {

        const {data} = await axios.get(backendUrl + '/api/user/get-profile' , {headers:{token}})
        if (data.success) {
            setUserData(data.userData)
        }else{
            toast.error(data.message)
        }
        
    } catch (error) {
        console.log(error.message);
        toast.error(error.message)
    }
}
const getDoctorData = async () => {
        try {
            const {data}= await axios.get(backendUrl + '/api/doctor/list')

            console.log("Doctor API Response:", data);
            if (data.success) {
                setDoctors(data.doctors)
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error.message);
            toast.error(error.message)
            
        }
    }

    useEffect(()=>{
        getDoctorData()
    },[])

useEffect(()=>{
        if(token){
            loadUserProfileData()
        }else{
            setUserData(false)
        }
    },[token])

     const value ={
        doctors,getDoctorData , currenySymbol , token , setToken , backendUrl , userData , setUserData , loadUserProfileData
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider