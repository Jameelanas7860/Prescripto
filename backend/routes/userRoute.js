import express from "express"
import { bookAppointment, cancelAppointments, dummyPayment, getProfile, listAppointment, LoginUser, registerUser, updateProfile } from "../controllers/userController.js"
import authUser from "../middlewares/authUser.js"
import upload from "../middlewares/multer.js"

const userRouter = express.Router()

userRouter.post('/register' , registerUser)
userRouter.post('/login' , LoginUser)

userRouter.get('/get-profile' ,authUser, getProfile)
userRouter.post('/update-profile' , upload.single('image') ,authUser, updateProfile)
userRouter.post('/book-appointment' ,  authUser , bookAppointment)
userRouter.get('/appointments' , authUser , listAppointment)
userRouter.post('/cancel-appointment' , authUser , cancelAppointments)

// Dummy Payment
userRouter.post('/dummy-payment' , authUser , dummyPayment)

export default userRouter
