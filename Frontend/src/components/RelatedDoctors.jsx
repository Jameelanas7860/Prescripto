import { useContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { AppContext } from "../context/AppContext"

const RelatedDoctors = ({docId, speciality}) => {

   const {doctors} = useContext(AppContext)
   const navigate = useNavigate()
   const[relDoc ,setRelDoc] = useState([])

   useEffect(()=>{
    
    if (doctors.length > 0 && speciality) {
        const Doctorsdata = doctors.filter((doc) => doc.speciality === speciality && doc._id !== docId);
        setRelDoc(Doctorsdata);
    }

   },[doctors , docId , speciality])

  return (
    <div className="flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10">
      <h1 className="text-3xl font-medium">Top Doctors To Book</h1>
      <p className="sm:w-1/3 text-center text-sm">Simply browse through our extensive list of trusted doctors</p>

      <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 pt-5 gap-y-6 px-3 sm:px-0">
        {relDoc.slice(0,5).map((item, index) => (
          <div onClick={()=>{navigate(`/appointments/${item._id}`); scrollTo(0,0)}} className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-2.5 transition-all duration-500" key={index}>
            <img className="bg-blue-50" src={item.image} alt="" />
            <div className="p-4">
              <div className="flex items-center gap-2 text-sm">

                <p className={`w-2 h-2 ${
                  item.available ? "bg-green-500" : "bg-gray-500"
                } rounded-full`}></p>

                <p className={item.available ? "text-green-500" : "text-gray-500"}>
                  {item.available ? "Available" : "Not Available"}
                </p>

              </div>
              <p className="text-gray-900 tect-lg font-medium">{item.name}</p>
              <p className="text-gray-600 text-sm">{item.speciality}</p>
            </div>
          </div>
        ))}
      </div>

      <button onClick={()=>{navigate('/doctors'); scrollTo(0,0)}} className="bg-blue-50 text-gray-600 px-12 py-5 rounded-full mt-auto">More</button>
    </div>
  )
}

export default RelatedDoctors
