
import axios from "axios"
import { useContext, useState } from "react"
import { toast } from "react-toastify"
import { assets } from "../../assets/assets"
import { AdminContext } from "../../context/AdminContext"

const AddDoctors = () => {

  const [docImg, setDocImg] = useState(false)
  const [name, setName] = useState('')
  const [email, setemail] = useState('')
  const [password, setPassword] = useState('')
  const [experience, setExperience] = useState('Select Years of Experience')
  const [fees, setFees] = useState('')
  const [about, setAbout] = useState('')
  const [speciality, setSpeciality] = useState('Select speciality')
  const [degree, setDegree] = useState('')
  const [address1, setAddress1] = useState('')
  const [address2, setAddress2] = useState('')

  const{backendUrl , atoken} = useContext(AdminContext)

  const onSubmitHandler = async (e) => {
   e.preventDefault()
   
   try {
    if (!docImg) {
      return toast.error("Image is not selected")
    }

    const formData = new FormData()

    formData.append('image', docImg)
    formData.append('name' , name)    
    formData.append('email' , email)    
    formData.append('password' , password)    
    formData.append('experience' , experience)    
    formData.append('fees' , fees)    
    formData.append('about' , about)    
    formData.append('speciality' , speciality)    
    formData.append('degree' , degree)    
    formData.append('address' , JSON.stringify({line1 :address1 ,  line2 : address2}))  
    
    // console log formdata
     formData.forEach((value ,  key) =>{
      console.log(`${key} : ${value}`);
      
     })

     const {data} = await axios.post(backendUrl + '/api/admin/add-doctor' , formData , {headers:{atoken}})

    if (data.success) {
      toast.success(data.message)
      setDocImg(false)
      setName('')
      setPassword('')
      setemail('')
      setAddress1('')
      setAddress2('')
      setDegree('')
      setAbout('')
      setFees('')
      
      

    } else {
      toast.error(data.message)
    }
    
   } catch (error) {
    console.log(error.message);
    toast.error(error)
    
   }
  }

  return (
    <form onSubmit={onSubmitHandler} className="m-5 w-full">
      <p className="mb-3 text-lg font-medium">Add Doctor</p>
      <div className="bg-white px-8 py-8 border rounded w-full max-h-[80vh] overflow-y-scroll">
        <div className="flex items-center gap-4 mb-8 text-gray-500">
          <label htmlFor="doc-img">
            <img className="w-16 bg-gray-100 rounded-full cursor-pointer" src={docImg ? URL.createObjectURL(docImg) : assets.upload_area} alt="" />
          </label>
          <input onChange={(e) => setDocImg(e.target.files[0])} type="file" id="doc-img" accept="image/*" hidden />
          <p>Upload Doctor <br />Picture</p>
        </div>

        <div className="flex flex-col lg:flex-row items-start gap-10 text-gray-600">
          <div className="w-full flex flex-col lg:flex-1 gap-4">

            <div className="flex-1 flex flex-col gap-1">
              <p>Doctor Name</p>
              <input value={name} onChange={(e) => setName(e.target.value)} className="border rounded px-3 py-2" type="text" placeholder="Enter your name" required />
            </div>

            <div className="flex-1 flex flex-col gap-1">
              <p>Doctor Email</p>
              <input value={email} onChange={(e) => setemail(e.target.value)} className="border rounded px-3 py-2" type="email" placeholder="Enter your email" required />
            </div>

            <div className="flex-1 flex flex-col gap-1">
              <p>Doctor Password</p>
              <input value={password} onChange={(e) => setPassword(e.target.value)} className="border rounded px-3 py-2" type="password" placeholder="Enter your password" required />
            </div>

            <div className="flex-1 flex flex-col gap-1">
              <p>Experience :</p>
              <select value={experience} onChange={(e) => setExperience(e.target.value)} className="border rounded px-3 py-2" name="" id="">
                <option value="Select Years of Experience">Select Years of Experience</option>
                <option value="1 Year">1 Year</option>
                <option value="2 Year">2 Year</option>
                <option value="3 Year">3 Year</option>
                <option value="4 Year">4 Year</option>
                <option value="5 Year">5 Year</option>
                <option value="6 Year">6 Year</option>
                <option value="7 Year">7 Year</option>
                <option value="8 Year">8 Year</option>
                <option value="9 Year">9 Year</option>
                <option value="10 Year">10 Year</option>
              </select>
            </div>

            <div className="flex-1 flex flex-col gap-1">
              <p>Doctor Fees</p>
              <input value={fees} onChange={(e) => setFees(e.target.value)} className="border rounded px-3 py-2" type="number" placeholder="Pay your Fees" required />
            </div>
          </div>

          <div className="w-full lg:flex-1 flex flex-col gap-4">

            <div className="flex-1 flex flex-col gap-1">
              <p>Speciality</p>
              <select value={speciality} onChange={(e) => setSpeciality(e.target.value)} className="border rounded px-3 py-2" name="" id="">
                <option value="Select speciality">Select speciality</option>
                <option value="General Physician">General Physician</option>
                <option value="Gynecologist">Gynecologist</option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Pediatricians">Pediatricians</option>
                <option value="Neurologist">Neurologist</option>
                <option value="Gastroenterologist">Gastroenterologist</option>
              </select>
            </div>

            <div className="flex-1 flex flex-col gap-1">
              <p>Education</p>
              <input value={degree} onChange={(e) => setDegree(e.target.value)} className="border rounded px-3 py-2" type="text" placeholder="Enter your education" required />
            </div>

            <div className="flex-1 flex flex-col gap-1">
              <p>Address</p>
              <input value={address1} onChange={(e) => setAddress1(e.target.value)} className="border rounded px-3 py-2" type="text" placeholder="Address 1" required />
              <input value={address2} onChange={(e) => setAddress2(e.target.value)} className="border rounded px-3 py-2" type="text" placeholder="Address 2" required />
            </div>

          </div>
        </div>

        <div className="flex-1 flex flex-col gap-1">
          <p className="mt-4 mb-2">About Doctor</p>
          <textarea value={about} onChange={(e) => setAbout(e.target.value)} className="w-full px-4 pt-2 border rounded" placeholder="Write About Doctor here!!!" rows={5} required />
        </div>

        <button type="submit" className="bg-primary px-10 py-3 mt-4 text-white rounded-full">Add Doctors</button>

      </div>
    </form>
  )
}

export default AddDoctors
