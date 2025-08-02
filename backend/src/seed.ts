import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Property from './models/property.model';
import connectDB from './config/db';

dotenv.config();

const sampleProperties = [
    {
        title: 'Modern Apartment in City Center',
        description: 'A beautiful modern apartment in the heart of the city with great amenities.',
        price: 5000000,
        location: {
            city: 'Bangalore',
            state: 'Karnataka',
            pincode: '560001'
        },
        propertyType: 'apartment',
        bedrooms: 2,
        bathrooms: 2,
        area: 1200,
        amenities: ['Swimming Pool', 'Gym', 'Security', 'Parking'],
        images: ['apartment1.jpg', 'apartment2.jpg'],
        listedDate: new Date('2025-07-15'),
        status: 'available'
    },
    {
        title: 'Luxury Villa with Garden',
        description: 'Spacious luxury villa with a beautiful garden and modern amenities.',
        price: 15000000,
        location: {
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400001'
        },
        propertyType: 'villa',
        bedrooms: 4,
        bathrooms: 3,
        area: 3000,
        amenities: ['Garden', 'Swimming Pool', 'Security', 'Parking'],
        images: ['villa1.jpg', 'villa2.jpg'],
        listedDate: new Date('2025-07-10'),
        status: 'available'
    },
    {
        title: 'Cozy Family Home',
        description: 'A cozy family home in a peaceful neighborhood with all essential amenities.',
        price: 8000000,
        location: {
            city: 'Delhi',
            state: 'Delhi',
            pincode: '110001'
        },
        propertyType: 'house',
        bedrooms: 3,
        bathrooms: 2,
        area: 1800,
        amenities: ['Garden', 'Security', 'Parking'],
        images: ['house1.jpg', 'house2.jpg'],
        listedDate: new Date('2025-07-05'),
        status: 'available'
    },
    {
        title: 'Compact Studio Apartment',
        description: 'A compact studio apartment perfect for singles or couples.',
        price: 3000000,
        location: {
            city: 'Bangalore',
            state: 'Karnataka',
            pincode: '560002'
        },
        propertyType: 'apartment',
        bedrooms: 1,
        bathrooms: 1,
        area: 600,
        amenities: ['Security', 'Parking'],
        images: ['studio1.jpg', 'studio2.jpg'],
        listedDate: new Date('2025-07-20'),
        status: 'available'
    },
    {
        title: 'Spacious Penthouse with Terrace',
        description: 'A luxurious penthouse with a spacious terrace and panoramic city views.',
        price: 20000000,
        location: {
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400002'
        },
        propertyType: 'penthouse',
        bedrooms: 3,
        bathrooms: 3,
        area: 2500,
        amenities: ['Terrace', 'Swimming Pool', 'Gym', 'Security', 'Parking'],
        images: ['penthouse1.jpg', 'penthouse2.jpg'],
        listedDate: new Date('2025-07-01'),
        status: 'available'
    },
    {
        title: 'Traditional Home in Old City',
        description: 'A traditional home with modern amenities in the historic part of the city.',
        price: 7000000,
        location: {
            city: 'Delhi',
            state: 'Delhi',
            pincode: '110002'
        },
        propertyType: 'house',
        bedrooms: 2,
        bathrooms: 2,
        area: 1500,
        amenities: ['Garden', 'Security'],
        images: ['traditional1.jpg', 'traditional2.jpg'],
        listedDate: new Date('2025-07-12'),
        status: 'available'
    },
    {
        title: 'Modern Duplex Apartment',
        description: 'A modern duplex apartment with contemporary design and amenities.',
        price: 9000000,
        location: {
            city: 'Bangalore',
            state: 'Karnataka',
            pincode: '560003'
        },
        propertyType: 'apartment',
        bedrooms: 3,
        bathrooms: 2.5,
        area: 1800,
        amenities: ['Swimming Pool', 'Gym', 'Security', 'Parking'],
        images: ['duplex1.jpg', 'duplex2.jpg'],
        listedDate: new Date('2025-07-08'),
        status: 'available'
    },
    {
        title: 'Seaside Bungalow',
        description: 'A beautiful bungalow with stunning sea views and private beach access.',
        price: 25000000,
        location: {
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400003'
        },
        propertyType: 'bungalow',
        bedrooms: 4,
        bathrooms: 4,
        area: 3500,
        amenities: ['Private Beach Access', 'Garden', 'Swimming Pool', 'Security', 'Parking'],
        images: ['bungalow1.jpg', 'bungalow2.jpg'],
        listedDate: new Date('2025-06-25'),
        status: 'available'
    },
    {
        title: 'Colonial Style Villa',
        description: 'A spacious colonial style villa with vintage charm and modern facilities.',
        price: 18000000,
        location: {
            city: 'Delhi',
            state: 'Delhi',
            pincode: '110003'
        },
        propertyType: 'villa',
        bedrooms: 5,
        bathrooms: 4,
        area: 4000,
        amenities: ['Garden', 'Swimming Pool', 'Security', 'Parking'],
        images: ['colonial1.jpg', 'colonial2.jpg'],
        listedDate: new Date('2025-06-30'),
        status: 'available'
    },
    {
        title: 'Budget-Friendly Apartment',
        description: 'An affordable apartment perfect for first-time homebuyers or investors.',
        price: 2500000,
        location: {
            city: 'Bangalore',
            state: 'Karnataka',
            pincode: '560004'
        },
        propertyType: 'apartment',
        bedrooms: 1,
        bathrooms: 1,
        area: 700,
        amenities: ['Security', 'Parking'],
        images: ['budget1.jpg', 'budget2.jpg'],
        listedDate: new Date('2025-07-18'),
        status: 'available'
    }
];

const seedDB = async () => {
    try {
        await connectDB();
        
        // Clear existing data
        await Property.deleteMany({});
        console.log('Cleared existing properties');
        
        // Insert new data
        await Property.insertMany(sampleProperties);
        console.log('Added sample properties');
        
        // Close connection
        mongoose.connection.close();
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDB();
