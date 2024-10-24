import { Roles } from "./allowedRoles";

export const vendors = [
    {
        vendorId: 1,
        profilePicUrl: "/images/listings/Retailer1.jfif",
        businessName: "Fresh Fields Farm",
        vendorType: "Farmer",
        city: "New York",
        budinessDescription: "Hi, i am a vendor and this is my business description ....",
        country: "US",
        categories: ["Fruit", "Vegetables & Herbs"],
        postalCode: '140301'
    },
    {
        vendorId: 2,
        profilePicUrl: "/images/listings/retailer2.jfif",
        businessName: "Seasonal Selections",
        vendorType: "Retailer",
         city: "L.A.",
        country: "US",
        categories: ["Nuts", "Vegetables & Herbs"],
        budinessDescription: "Hi, i am a vendor and this is my business description ....",
        postalCode: '140301'

    },
    {
        vendorId: 3,
        profilePicUrl: "/images/listings/wholesaler1.jfif",
        businessName: "Bountiful Baskets",
        vendorType: "WholeSaler",
        city: "Seattle",
        country: "US",
        categories: ["Berries", "Vegetables & Herbs"],
        budinessDescription: "Hi, i am a vendor and this is my business description ....",
        postalCode: '555555'

    },
    {
        vendorId: 4,
        profilePicUrl: "/images/listings/farmer3.jfif",
        businessName: "Green Grove Orchards",
        vendorType: "Farmer",
         city: "Austin",
        country: "US",
        categories: ["Protein Foods"],
        budinessDescription: "Hi, i am a vendor and this is my business description ....",
        postalCode: '444444'

    },
    {
        vendorId: 5,
        profilePicUrl: "/images/listings/wholesaler2.jfif",
        businessName: "Fruitful Finds",
        vendorType: "Distributor",
         city: "Denver",
        country: "US",
        categories: ["Fruit", "Vegetables & Herbs"],
        budinessDescription: "Hi, i am a vendor and this is my business description ....",
        postalCode: '333333'

    },
    {
        vendorId: 6,
        profilePicUrl: "/images/listings/wholesaler3.jfif",
        businessName: "Harvest Hub",
        vendorType: "Retailer",
         city: "New York",
        country: "US",
        categories: ["Fruit", "Vegetables & Herbs"],
        budinessDescription: "Hi, i am a vendor and this is my business description ....",
        postalCode: '222222'

    },
    {
        vendorId: 7,
        profilePicUrl: "/images/listings/farmer2.jfif",
        businessName: "The Produce Patch",
        vendorType: "Farmer",
         city: "New York",
        country: "US",
        categories: ["Fruit", "Vegetables & Herbs"],
        budinessDescription: "Hi, i am a vendor and this is my business description ....",
        postalCode: '111111'

    },
    {
        vendorId: 8,
        profilePicUrl: "/images/listings/wholesaler4.jfif",
        businessName: "Green & Healthy",
        vendorType: "Distributor",
        city: "New York",
        country: "US",
        categories: [ "Vegetables & Herbs"],
        budinessDescription: "Hi, i am a vendor and this is my business description ....",
        postalCode: '888888'

    },
    {
        vendorId: 9,
        profilePicUrl: "/images/listings/farmer2.jfif",
        businessName: "Lively Fruits",
        vendorType: "Retailer",
     city: "New York",
        country: "US",
        categories: [ "Vegetables & Herbs"],
        budinessDescription: "Hi, i am a vendor and this is my business description ....",
        postalCode: '898989'

    },
    {
        vendorId: 10,
        profilePicUrl: '/images/listings/farmer1.jfif',
        businessName: "Organic Farms",
        vendorType: "Farmer",
         city: "New York",
        country: "US",
        categories: [ "Vegetables & Herbs"],
        budinessDescription: "Hi, i am a vendor and this is my business description ....",
        postalCode: '999999'

    }

    
];


export const loginUser = {
        email: "a@gmail.com",
        password: "a@12345"
}


export const authenticatedVendor = {
    email: "v@gmail.com",
    password: "v@12345",
    role: Roles.VENDOR
}

export const authenticatedManager = {
    email: "m@gmail.com",
    password: "m@12345",
    role: Roles.Manager
} 