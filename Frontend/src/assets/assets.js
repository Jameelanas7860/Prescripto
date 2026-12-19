
import about_image from './about_image.png'
import appointment_img from './appointment_img.png'
import arrow_icon from './arrow_icon.svg'
import chats_icon from './chats_icon.svg'
import contact_image from './contact_image.png'
import cross_icon from './cross_icon.png'
import dropdown_icon from './dropdown_icon.svg'
import group_profiles from './group_profiles.png'
import header_img from './header_img.png'
import info_icon from './info_icon.svg'
import logo from './logo.svg'
import menu_icon from './menu_icon.svg'
import profile_pic from './profile_pic.png'
import razorpay_logo from './razorpay_logo.png'
import stripe_logo from './stripe_logo.png'
import upload_icon from './upload_icon.png'
import verified_icon from './verified_icon.svg'

import doc1 from './doc1.png'
import doc10 from './doc10.png'
import doc11 from './doc11.png'
import doc12 from './doc12.png'
import doc13 from './doc13.png'
import doc14 from './doc14.png'
import doc15 from './doc15.png'
import doc2 from './doc2.png'
import doc3 from './doc3.png'
import doc4 from './doc4.png'
import doc5 from './doc5.png'
import doc6 from './doc6.png'
import doc7 from './doc7.png'
import doc8 from './doc8.png'
import doc9 from './doc9.png'

import Dermatologist from './Dermatologist.svg'
import Gastroenterologist from './Gastroenterologist.svg'
import General_physician from './General_physician.svg'
import Gynecologist from './Gynecologist.svg'
import Neurologist from './Neurologist.svg'
import Pediatricians from './Pediatricians.svg'


export const assets = {
    appointment_img,
    header_img,
    group_profiles,
    logo,
    chats_icon,
    verified_icon,
    info_icon,
    profile_pic,
    arrow_icon,
    contact_image,
    about_image,
    menu_icon,
    cross_icon,
    dropdown_icon,
    upload_icon,
    stripe_logo,
    razorpay_logo
}


export const specialityData = [
    {
        speciality: 'General physician',
        image: General_physician
    },
    {
        speciality: 'Gynecologist',
        image: Gynecologist
    },
    {
        speciality: 'Dermatologist',
        image: Dermatologist
    },
    {
        speciality: 'Pediatricians',
        image: Pediatricians
    },
    {
        speciality: 'Neurologist',
        image: Neurologist
    },
    {
        speciality: 'Gastroenterologist',
        image: Gastroenterologist
    },
]


export const doctors = [
    {
        _id: 'doc1',
        name: 'Dr. Richard James',
        image: doc1,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Richard James has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies. He believes in providing personalized treatment and ensuring the overall well-being of every patient. With his experience and dedication, he aims to offer the best possible healthcare services and create a comfortable environment where patients can discuss their health concerns.',
        fees: 50,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc2',
        name: 'Dr. Emily Larson',
        image: doc2,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Emily Larson is dedicated to providing comprehensive healthcare for women at every stage of life. She focuses on preventive care, reproductive health, early diagnosis, and personalized treatment. Her goal is to ensure every patient receives quality medical attention and feels comfortable discussing their health concerns. She believes in providing compassionate care and supporting the overall well-being of her patients.',
        fees: 60,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc3',
        name: 'Dr. Sarah Patel',
        image: doc3,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Years',
        about: 'Dr. Sarah Patel specializes in skin health and dermatological treatments. She focuses on diagnosing various skin conditions, providing effective treatment strategies, and helping patients maintain healthy skin. She believes in personalized care and educating patients about proper skincare and prevention. Her approach focuses on understanding individual skin concerns and providing suitable medical guidance.',
        fees: 30,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc4',
        name: 'Dr. Christopher Lee',
        image: doc4,
        speciality: 'Pediatricians',
        degree: 'MBBS',
        experience: '2 Years',
        about: 'Dr. Christopher Lee is passionate about providing quality healthcare for children. He focuses on child development, preventive healthcare, early diagnosis, and treatment of common childhood illnesses. His goal is to create a friendly environment where children and parents feel comfortable during medical consultations. He believes that proper medical guidance plays an important role in maintaining children’s health.',
        fees: 40,
        address: {
            line1: '47th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc5',
        name: 'Dr. Jennifer Garcia',
        image: doc5,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Jennifer Garcia specializes in neurological healthcare and patient treatment. She focuses on diagnosing neurological conditions, understanding individual patient needs, and providing personalized treatment plans. She is committed to improving patient health through proper diagnosis and comprehensive medical care. Her approach emphasizes patient comfort, medical guidance, and effective treatment strategies.',
        fees: 50,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc6',
        name: 'Dr. Andrew Williams',
        image: doc6,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Andrew Williams is committed to providing comprehensive neurological care. He focuses on identifying nervous system disorders, accurate diagnosis, and effective treatment strategies. He believes in understanding every patient condition carefully and helping patients improve their overall quality of life. His goal is to provide personalized attention and support patients throughout their healthcare journey.',
        fees: 50,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc7',
        name: 'Dr. Christopher Davis',
        image: doc7,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Christopher Davis provides comprehensive medical care with a strong focus on preventive medicine and early diagnosis. He believes in building long-term relationships with patients through personalized treatment and effective healthcare solutions. His goal is to support patients in maintaining good health and overall well-being. He also emphasizes proper medical guidance and regular health checkups.',
        fees: 50,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc8',
        name: 'Dr. Timothy White',
        image: doc8,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Timothy White is dedicated to providing quality healthcare and personalized medical treatment. He focuses on preventive care, patient wellness, and delivering effective healthcare solutions. He believes that understanding patient concerns and providing proper medical guidance are important for better healthcare outcomes. His approach focuses on compassionate care and patient satisfaction.',
        fees: 60,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc9',
        name: 'Dr. Ava Mitchell',
        image: doc9,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Years',
        about: 'Dr. Ava Mitchell specializes in dermatology and skin-related conditions. She focuses on accurate diagnosis, modern treatment approaches, and helping patients maintain healthy skin. She is dedicated to providing personalized skincare advice and effective medical solutions for different skin concerns. Her goal is to help patients understand their skin health and follow suitable treatment plans.',
        fees: 30,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc10',
        name: 'Dr. Jeffrey King',
        image: doc10,
        speciality: 'Pediatricians',
        degree: 'MBBS',
        experience: '2 Years',
        about: 'Dr. Jeffrey King is passionate about pediatric healthcare and child development. He focuses on preventive healthcare, early diagnosis, and providing comfortable treatment for young patients. He believes in supporting children’s health through proper medical guidance and personalized attention. His aim is to make every consultation comfortable for both children and their parents.',
        fees: 40,
        address: {
            line1: '47th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc11',
        name: 'Dr. Zoe Kelly',
        image: doc11,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Zoe Kelly specializes in neurological healthcare and patient wellness. She focuses on diagnosing neurological disorders and providing effective treatment based on individual patient needs. She is committed to delivering comprehensive care and helping patients manage their neurological health. Her approach includes proper diagnosis, personalized treatment, and continuous patient support.',
        fees: 50,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc12',
        name: 'Dr. Patrick Harris',
        image: doc12,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Patrick Harris is dedicated to providing comprehensive neurological care. He focuses on understanding patient conditions, accurate diagnosis, and creating effective treatment plans. His approach emphasizes personalized medical attention and improving the overall well-being of patients. He aims to provide clear medical guidance and help patients manage their health effectively.',
        fees: 50,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc13',
        name: 'Dr. Chloe Evans',
        image: doc13,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Chloe Evans believes in providing accessible and comprehensive medical care. She focuses on preventive healthcare, early diagnosis, and personalized treatment for every patient. She aims to build trust with patients by understanding their health concerns and providing proper medical guidance. Her goal is to support long-term health through effective and compassionate care.',
        fees: 50,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc14',
        name: 'Dr. Ryan Martinez',
        image: doc14,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Ryan Martinez is committed to delivering quality healthcare with a patient-focused approach. He emphasizes preventive care, accurate diagnosis, and effective treatment strategies. He believes in providing personalized medical attention and helping patients maintain their overall health. His approach focuses on understanding patient needs and offering suitable healthcare guidance.',
        fees: 60,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc15',
        name: 'Dr. Amelia Hill',
        image: doc15,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Years',
        about: 'Dr. Amelia Hill specializes in dermatological care and skin health. She focuses on treating various skin conditions, accurate diagnosis, and personalized skincare solutions. She aims to help patients achieve healthy skin through proper treatment, medical guidance, and preventive care. She believes in understanding each patient’s skin concerns and recommending suitable care.',
        fees: 30,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },

    // Gastroenterologist Doctors

    {
        _id: 'doc16',
        name: 'Dr. Amelia Hill',
        image: doc15,
        speciality: 'Gastroenterologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Amelia Hill focuses on digestive health and gastrointestinal conditions. She is dedicated to accurate diagnosis, preventive care, and providing personalized treatment for digestive disorders. Her goal is to help patients improve their digestive health through effective medical care and proper guidance. She believes in providing comfortable consultations and understanding individual patient needs.',
        fees: 50,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc17',
        name: 'Dr. James Wilson',
        image: doc8,
        speciality: 'Gastroenterologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. James Wilson specializes in gastrointestinal healthcare and digestive disorders. He focuses on diagnosing digestive problems, recommending effective treatments, and improving the digestive health of his patients. He believes in personalized care and helping patients maintain long-term digestive wellness. His approach emphasizes proper diagnosis, preventive guidance, and patient satisfaction.',
        fees: 60,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc18',
        name: 'Dr. Sophia Brown',
        image: doc10,
        speciality: 'Gastroenterologist',
        degree: 'MBBS',
        experience: '5 Years',
        about: 'Dr. Sophia Brown is dedicated to providing comprehensive digestive healthcare. She focuses on preventive care, accurate diagnosis, and personalized treatment to support long-term digestive wellness. She aims to understand each patient’s concerns and provide effective healthcare solutions. Her goal is to help patients maintain better digestive health through proper medical guidance and treatment.',
        fees: 50,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
]
