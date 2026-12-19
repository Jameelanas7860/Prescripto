
import bcrypt from "bcrypt";
import { v2 as cloudinary } from "cloudinary";
import dns from "dns";
import "dotenv/config";
import fs from "fs";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import vm from "vm";
import doctorModel from "./models/doctorModel.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const assetsPath = path.resolve(__dirname, "../Frontend/src/assets");

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_SECRET_KEY
});

const loadDoctorsFromAssets = () => {
    const filePath = path.join(assetsPath, "assets.js");
    let code = fs.readFileSync(filePath, "utf-8");

    code = code.replace(
        /import\s+(\w+)\s+from\s+['"]\.\/([^'"]+)['"];?/g,
        "const $1 = '$2';"
    );

    code = code.replace(/export\s+const\s+/g, "var ");

    const sandbox = {};
    vm.createContext(sandbox);
    vm.runInContext(code, sandbox);

    return sandbox.doctors;
};

const seedDoctors = async () => {
    try {
        if (!process.env.MONGODB_URI || !process.env.SEED_DOCTOR_PASSWORD) {
            throw new Error("MONGODB_URI or SEED_DOCTOR_PASSWORD missing in .env");
        }

        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: "Prescripto"
        });

        console.log("Connected Database:", mongoose.connection.name);

        const doctors = loadDoctorsFromAssets();
        console.log(`Total ${doctors.length} doctors found.`);

        const hashedPassword = await bcrypt.hash(
            process.env.SEED_DOCTOR_PASSWORD,
            10
        );

        for (let i = 0; i < doctors.length; i++) {
            const item = doctors[i];
            const email = `${item._id}@prescripto-demo.com`;

            const existingDoctor = await doctorModel.findOne({ email });

            if (existingDoctor) {
                console.log(`Already exists: ${item.name}`);
                continue;
            }

            const imagePath = path.resolve(assetsPath, item.image);

            if (!fs.existsSync(imagePath)) {
                throw new Error(`Image not found: ${imagePath}`);
            }

            const result = await cloudinary.uploader.upload(imagePath, {
                resource_type: "image"
            });

            await doctorModel.create({
                name: item.name,
                email,
                password: hashedPassword,
                image: result.secure_url,
                speciality: item.speciality,
                degree: item.degree,
                experience: item.experience,
                about: item.about,
                available: true,
                fees: item.fees,
                date: Date.now(),
                address: item.address,
                slots_booked: {}
            });

            console.log(`Uploaded (${i + 1}/${doctors.length}): ${item.name}`);
        }

        // Delete only the two old dummy doctors
        const deleteResult = await doctorModel.deleteMany({
            email: {
                $in: ["emily@prescripto.com", "james@prescripto.com"]
            }
        });

        console.log(`${deleteResult.deletedCount} old doctors deleted.`);

        const totalDoctors = await doctorModel.countDocuments();
        console.log(`Total doctors in database: ${totalDoctors}`);

        console.log("All doctors seeded successfully!");

    } catch (error) {
        console.error("Seed Error:", error);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

seedDoctors();
