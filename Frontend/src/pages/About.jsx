import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>ABOUT <span className='text-gray-700 font-medium'>US</span> </p>
      </div>

      <div className='flex flex-col md:flex-row gap-12  my-10'>
        <img className='w-full md:max-w-90' src={assets.about_image} alt="" />
        <div className='flex flex-col gap-6 text-gray-600 text-sm justify-center md:max-w-2/4'>
          <p>Prescripto is an online doctor appointment booking platform designed to make healthcare simple and accessible for everyone. We connect patients with experienced and trusted doctors to provide a smooth and convenient healthcare experience.</p>
          <p>With Prescripto, users can easily find doctors, explore different specialities, and book appointments online. Our mission is to make quality healthcare more accessible, reliable, and hassle-free.</p>
          <b className='text-gray-800 font-medium'>Our Vision</b>
          <p>At Prescripto, our vision is to make healthcare accessible and convenient for everyone through technology. We aim to create a future where finding trusted doctors and booking appointments is simple, quick, and hassle-free.</p>
        </div>
      </div>

      <div className=' text-xl my-4'>
        <p>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span> </p>
      </div>

      <div className='flex flex-col md:flex-row mb-20'>
        <div className="border px-10 md:px-16  py-8 md:py-16 flex flex-col  gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer text-gray-600">
           <b>Efficiency :</b>
           <p>Book doctor appointments quickly with a simple, smooth, and time-saving process.</p>
        </div>
        <div className="border px-10 md:px-16  py-8 md:py-16 flex flex-col  gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer text-gray-600">
            <b>Convenience :</b>
            <p>Find trusted doctors and schedule appointments anytime, anywhere with ease.</p>
        </div>
        <div className="border px-10 md:px-16  py-8 md:py-16 flex flex-col  gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer text-gray-600">
            <b>Specialization :</b>
            <p>Connect with experienced doctors across different medical specialities for better healthcare.</p>
        </div>
      </div>

    </div>
  )
}

export default About
