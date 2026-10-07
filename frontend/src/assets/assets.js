import basket_icon from './basket_icon.png'
import logo from './logo.png'
import header_img from './header_img.png'
import search_icon from './search_icon.png'
import menu_1 from './menu_1.png'
import menu_2 from './menu_2.png'
import menu_3 from './menu_3.png'
import menu_4 from './menu_4.png'
import menu_5 from './menu_5.png'
import menu_6 from './menu_6.png'
import menu_7 from './menu_7.png'
import menu_8 from './menu_8.png'

import med_1 from './med_1.png'
import med_2 from './med_2.png'
import med_3 from './med_3.png'
import med_4 from './med_4.png'
import med_5 from './med_5.png'
import med_6 from './med_6.png'
import med_7 from './med_7.png'
import med_8 from './med_8.png'
import med_9 from './med_9.png'
import med_10 from './med_10.png'
import med_11 from './med_11.png'
import med_12 from './med_12.png'
import med_13 from './med_13.png'
import med_14 from './med_14.png'
import med_15 from './med_15.png'
import med_16 from './med_16.png'

import add_icon_white from './add_icon_white.png'
import add_icon_green from './add_icon_green.png'
import remove_icon_red from './remove_icon_red.png'
import app_store from './app_store.png'
import play_store from './play_store.png'
import cross_icon from './cross_icon.png'
import rating_starts from './rating_starts.png'
import profile_icon from './profile_icon.png'
import bag_icon from './bag_icon.png'
import logout_icon from './logout_icon.png'
import parcel_icon from './parcel_icon.png'
import facebook_icon from './facebook_icon.png'
import twitter_icon from './twitter_icon.png'
import linkedin_icon from './linkedin_icon.png'

export const assets = {
    logo,
    basket_icon,
    header_img,
    search_icon,
    rating_starts,
    add_icon_green,
    add_icon_white,
    remove_icon_red,
    app_store,
    play_store,
    cross_icon,
    profile_icon,
    logout_icon,
    bag_icon,
    facebook_icon,
    twitter_icon,
    linkedin_icon,
    parcel_icon
}

export const menu_list = [
    {
        menu_name: "Antibiotics",
        menu_image: menu_1
    },
    {
        menu_name: "Pain Relief",
        menu_image: menu_2
    },
    {
        menu_name: "Vitamins",
        menu_image: menu_3
    },
    {
        menu_name: "First Aid",
        menu_image: menu_4
    },
    {
        menu_name: "Diabetes Care",
        menu_image: menu_5
    },
    {
        menu_name: "Skin Care",
        menu_image: menu_6
    },
    {
        menu_name: "Cardiac Care",
        menu_image: menu_7
    },
    {
        menu_name: "Cold & Cough",
        menu_image: menu_8
    }
]

export const food_list = [
    {
        _id: "1",
        name: "Amoxicillin 500mg",
        image: med_1,
        price: 12,
        description: "Effective broad-spectrum antibiotic for bacterial and chest infections.",
        category: "Antibiotics"
    },
    {
        _id: "2",
        name: "Azithromycin 250mg",
        image: med_2,
        price: 18,
        description: "Standard course antibiotic for throat, ear, and respiratory tract infections.",
        category: "Antibiotics"
    },
    {
        _id: "3",
        name: "Paracetamol 650mg",
        image: med_3,
        price: 4,
        description: "Quick relief from mild-to-moderate fever, headache, and body aches.",
        category: "Pain Relief"
    },
    {
        _id: "4",
        name: "Ibuprofen 400mg",
        image: med_4,
        price: 6,
        description: "Non-steroidal anti-inflammatory tablet for joint and muscular pain.",
        category: "Pain Relief"
    },
    {
        _id: "5",
        name: "Vitamin C + Zinc Chewable",
        image: med_5,
        price: 10,
        description: "Boosts immune defense and acts as a daily dietary antioxidant.",
        category: "Vitamins"
    },
    {
        _id: "6",
        name: "Multivitamin Gold Complex",
        image: med_6,
        price: 22,
        description: "Contains essential minerals and B-complex vitamins for daily energy.",
        category: "Vitamins"
    },
    {
        _id: "7",
        name: "Sterile Gauze Bandages",
        image: med_7,
        price: 5,
        description: "High-absorption cotton gauze dressing for wounds and emergencies.",
        category: "First Aid"
    },
    {
        _id: "8",
        name: "Antiseptic Povidone Liquid",
        image: med_8,
        price: 8,
        description: "Topical antiseptic solution to prevent infection in cuts and scrapes.",
        category: "First Aid"
    },
    {
        _id: "9",
        name: "Metformin 500mg Tablets",
        image: med_9,
        price: 14,
        description: "Supports blood glucose management in type-2 diabetes patients.",
        category: "Diabetes Care"
    },
    {
        _id: "10",
        name: "Blood Glucose Test Strips",
        image: med_10,
        price: 25,
        description: "Pack of 50 diagnostic strips for glucometer monitoring at home.",
        category: "Diabetes Care"
    },
    {
        _id: "11",
        name: "Moisturizing Ceramide Cream",
        image: med_11,
        price: 15,
        description: "Dermatologist-tested cream to restore skin moisture barrier.",
        category: "Skin Care"
    },
    {
        _id: "12",
        name: "Antifungal Clotrimazole Cream",
        image: med_12,
        price: 9,
        description: "Relieves itching, redness, and treats fungal skin conditions.",
        category: "Skin Care"
    },
    {
        _id: "13",
        name: "Aspirin 75mg Low Dose",
        image: med_13,
        price: 7,
        description: "Cardiovascular health support recommended for platelet regulation.",
        category: "Cardiac Care"
    },
    {
        _id: "14",
        name: "Omega-3 Fish Oil 1000mg",
        image: med_14,
        price: 20,
        description: "Rich in EPA and DHA to maintain healthy heart and cholesterol levels.",
        category: "Cardiac Care"
    },
    {
        _id: "15",
        name: "Non-Drowsy Cough Syrup",
        image: med_15,
        price: 9,
        description: "Soothes dry cough and throat irritation without causing daytime sleepiness.",
        category: "Cold & Cough"
    },
    {
        _id: "16",
        name: "Decongestant Nasal Spray",
        image: med_16,
        price: 8,
        description: "Fast-acting nasal spray to unblock stuffy nose and sinus pressure.",
        category: "Cold & Cough"
    }
]