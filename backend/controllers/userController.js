
import bcrypt from "bcrypt";
import { v2 as cloudinary } from "cloudinary";
import jwt from "jsonwebtoken";
import validator from "validator";
import appointmentModel from "../models/appointmentModel.js";
import doctorModel from "../models/doctorModel.js";
import userModel from "../models/userModel.js";

// Register User
const registerUser = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;

        if (!name || !password || !email) {
            return res.json({ success: false, message: "Missing Details" });
        }

        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Enter Valid Email" });
        }

        if (password.length < 8) {
            return res.json({ success: false, message: "Enter Strong Password" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const userData = { name, email, password: hashedPassword, phone };

        const newUser = new userModel(userData);
        const user = await newUser.save();

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

        res.json({ success: true, token });

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};


// Login User
const LoginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.json({ success: false, message: "User Not Found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (isMatch) {
            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

            return res.json({ success: true, token });
        } else {
            return res.json({ success: false, message: "Invalid Credentials" });
        }

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};


// Get User Profile
const getProfile = async (req, res) => {
    try {
        const { userId } = req.body;

        console.log("User ID:", userId);

        const userData = await userModel.findById(userId).select('-password');

        console.log("User Data:", userData);

        if (!userData) {
            return res.json({ success: false, message: "User Not Found" });
        }

        res.json({ success: true, userData });

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};


// api for update userprofile
const updateProfile = async (req, res) => {
    try {
        const { userId, name, phone, dob, address, gender } = req.body;
        const imageFile = req.file;

        if (!name || !phone || !dob || !gender) {
            return res.json({ success: false, message: "Data Missing" });
        }

        await userModel.findByIdAndUpdate(userId, {
            name,
            phone,
            address: JSON.parse(address),
            dob,
            gender
        });

        if (imageFile) {
            const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
                resource_type: 'image'
            });

            const imageUrl = imageUpload.secure_url;

            await userModel.findByIdAndUpdate(userId, { image: imageUrl });
        }

        res.json({ success: true, message: "Profile updated" });

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};


// api to book appointment
const bookAppointment = async (req, res) => {
    try {
        const { userId, slotDate, slotTime, docId } = req.body;

        const docData = await doctorModel.findById(docId).select('-password');

        if (!docData) {
            return res.json({ success: false, message: "Doctor Not Found" });
        }

        if (!docData.available) {
            return res.json({ success: false, message: "Doctor Not Available" });
        }

        let slots_booked = docData.slots_booked;

        if (slots_booked[slotDate]) {
            if (slots_booked[slotDate].includes(slotTime)) {
                return res.json({ success: false, message: "Slots Not Available" });
            } else {
                slots_booked[slotDate].push(slotTime);
            }
        } else {
            slots_booked[slotDate] = [];
            slots_booked[slotDate].push(slotTime);
        }

        const userData = await userModel.findById(userId).select('-password');
        delete docData.slots_booked;

        const appointmentData = {
            userId,
            docId,
            userData,
            docData,
            amount: docData.fees,
            slotTime,
            slotData: slotDate,
            date: Date.now()
        };

        const newAppointment = new appointmentModel(appointmentData);
        await newAppointment.save();

        await doctorModel.findByIdAndUpdate(docId, { slots_booked });

        res.json({ success: true, message: "Appointments Booked" });

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};


// api to get user appointment from my-appointments page
const listAppointment = async (req, res) => {
    try {
        const { userId } = req.body;
        const appointments = await appointmentModel.find({ userId });

        return res.json({ success: true, appointments });

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};


// api to cancel user appointment
const cancelAppointments = async (req, res) => {
    try {
        const { userId, appointmentId } = req.body;

        const appointmentData = await appointmentModel.findById(appointmentId);

        if (!appointmentData) {
            return res.json({ success: false, message: "Appointment Not Found" });
        }

        if (appointmentData.userId !== userId) {
            return res.json({ success: false, message: "Unauthorized" });
        }

        await appointmentModel.findByIdAndUpdate(appointmentId, {
            cancelled: true
        });

        const { docId, slotData, slotTime } = appointmentData;
        const doctorData = await doctorModel.findById(docId);

        let slots_booked = doctorData.slots_booked;

        slots_booked[slotData] = slots_booked[slotData].filter(e => e !== slotTime);

        await doctorModel.findByIdAndUpdate(docId, { slots_booked });

        return res.json({ success: true, message: "Appointments Cancelled" });

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};


// api for dummy payment
const dummyPayment = async (req, res) => {
    try {
        const { userId, appointmentId } = req.body;

        const appointmentData = await appointmentModel.findById(appointmentId);

        if (!appointmentData) {
            return res.json({ success: false, message: "Appointment Not Found" });
        }

        if (appointmentData.userId !== userId) {
            return res.json({ success: false, message: "Unauthorized" });
        }

        if (appointmentData.cancelled) {
            return res.json({ success: false, message: "Appointment Cancelled" });
        }

        if (appointmentData.payment) {
            return res.json({ success: false, message: "Payment Already Completed" });
        }

        await appointmentModel.findByIdAndUpdate(appointmentId, {
            payment: true
        });

        res.json({
            success: true,
            message: "Payment Successful"
        });

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};


export {
    bookAppointment,
    cancelAppointments, dummyPayment, getProfile,
    listAppointment,
    LoginUser,
    registerUser,
    updateProfile
};

