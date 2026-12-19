import { v2 as cloudinary } from "cloudinary"

const connectCloudinary = () => {
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_SECRET_KEY,
        debug: true
    })

    console.log("Cloudinary Name:", cloudinary.config().cloud_name)
    console.log("API Key Available:", !!cloudinary.config().api_key)
    console.log("API Secret Available:", !!cloudinary.config().api_secret)
}

export default connectCloudinary