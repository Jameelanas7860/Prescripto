import { assets } from "../assets/assets"

const Contact = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p> CONTACT <span className='text-gray-700 font-medium'>US</span> </p>
      </div>
      
      <div className='flex flex-col md:flex-row gap-12  my-10 text-sm mb-28'>
        <img className='w-full md:max-w-90' src={assets.contact_image} alt="" />

        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='text-lg font-semibold  text-gray-600' >Our Office:</p>
          <p className="text-gray-500">57409 Wiiin Station, <br />5th Avenue, New York, NY 10001, USA.</p>
          <p className="text-gray-500">TEL : (123) 456-7890 <br />Email :Enquiry@prescripto.com </p>
          <p className='text-lg font-semibold  text-gray-600'>Careers at Prescripto:</p>
          <p className="text-gray-500">Join our team and help us improve healthcare services.</p>
          <button className="border border-black text-sm px-8 py-4 hover:bg-black hover:text-white transition-all duration-500">Explore Careers</button>
        </div>
      </div>
      
    </div>
  )
}

export default Contact
