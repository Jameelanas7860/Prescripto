import axios from "axios"
import { useContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { AppContext } from "../context/AppContext"

const Login = () => {

  const {backendUrl , token , setToken} = useContext(AppContext)
  const navigate = useNavigate()

  const [state, setState] = useState('Sign Up')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    try {
      if (state === 'Sign Up') {
        const {data} = await axios.post(backendUrl + '/api/user/register', {name ,email , password})
        if (data.success) {
          localStorage.setItem('token' , data.token)
          setToken(data.token)
        }else{
          toast.error(data.message)
        }
      }else{
        const {data} = await axios.post(backendUrl + '/api/user/login', {email , password})
        if (data.success) {
          localStorage.setItem('token' , data.token)
          setToken(data.token)
        }else{
          toast.error(data.message)
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message)
      
    }
  }
  useEffect(() => {
    if (token) {
        navigate('/')
    }
}, [token])

  return (
    <form onSubmit={onSubmitHandler} className="flex items-center min-h-[80vh]">
      <div className="flex flex-col gap-4 m-auto items-start p-8 min-w-85 sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg ">
        <p className="text-2xl font-semibold ">{state === 'Sign Up' ? 'Create Account' : 'Login'}</p>
        <p>Please {state === 'Sign Up' ? 'Sign Up' : 'Log in'} to book appointment </p>
        {
          state === 'Sign Up'&&
          <div className="w-full">
          <p>Full Name</p>
          <input className="border border-zinc-300 rounded w-full mt-1 p-2" type="text" value={name} onChange={(e) => setName(e.target.value)} required/>
        </div>
        }
        
        <div className="w-full">
          <p>Email</p>
          <input className="border border-zinc-300 rounded w-full mt-1 p-2" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required/>
        </div>
        <div className="w-full">
          <p>Password</p>
          <input className="border border-zinc-300 rounded w-full mt-1 p-2" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required/>
        </div>
        <button type='submit' className="bg-primary text-white w-full py-2 rounded-md text-base hover:bg-black hover:text-white transition-all duration-500" >{state === 'Sign Up' ? 'Create Account' : 'Login'}</button>
        {
          state === 'Sign Up' ?
          <p>Already have an account ? <span onClick={()=>setState('Login')} className="text-primary underline cursor-pointer">Login here</span></p>
          :
          <p>Don't have an account ? <span onClick={()=>setState('Sign Up')} className="text-primary underline cursor-pointer">Sign Up here</span></p>  
        }
      </div>
    </form>
  )
}

export default Login
