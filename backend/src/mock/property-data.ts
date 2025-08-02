import { IProperty } from '../models/property.model';

export const mockProperties: any[] = [
  {
    _id: '60d21b4967d0d8992e610c85',
    title: 'Modern Apartment in Downtown',
    description: 'A beautiful modern apartment in the heart of downtown. Features include high ceilings, large windows, and modern appliances.',
    price: 350000,
    propertyType: 'apartment',
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    location: {
      city: 'New York',
      state: 'NY',
      pincode: '10001',
      coordinates: {
        lat: 40.7128,
        lng: -74.0060
      }
    },
    amenities: ['balcony', 'hardwood floors', 'central air', 'stainless steel appliances'],
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688'
    ],
    listedDate: new Date('2023-01-15'),
    status: 'available'
  },
  {
    _id: '60d21b4967d0d8992e610c86',
    title: 'Luxury Penthouse with Skyline Views',
    description: 'Stunning penthouse with panoramic views of the city skyline. Featuring high-end finishes, a gourmet kitchen, and a private terrace.',
    price: 1200000,
    propertyType: 'penthouse',
    bedrooms: 3,
    bathrooms: 3.5,
    area: 2500,
    location: {
      city: 'New York',
      state: 'NY',
      pincode: '10022',
      coordinates: {
        lat: 40.7589,
        lng: -73.9851
      }
    },
    amenities: ['terrace', 'floor-to-ceiling windows', 'smart home system', 'walk-in closets'],
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511'
    ],
    listedDate: new Date('2023-01-10'),
    status: 'available'
  },
  {
    _id: '60d21b4967d0d8992e610c87',
    title: 'Charming Brownstone in Historic District',
    description: 'Classic brownstone in a historic district. Features original architectural details with modern updates and a private garden.',
    price: 850000,
    propertyType: 'house',
    bedrooms: 4,
    bathrooms: 2.5,
    area: 2200,
    location: {
      city: 'Boston',
      state: 'MA',
      pincode: '02108',
      coordinates: {
        lat: 42.3601,
        lng: -71.0589
      }
    },
    amenities: ['original hardwood', 'fireplace', 'garden', 'renovated kitchen'],
    images: [
      'https://images.unsplash.com/photo-1574362848149-11496d93a7c7',
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc'
    ],
    listedDate: new Date('2023-01-05'),
    status: 'available'
  },
  {
    _id: '60d21b4967d0d8992e610c88',
    title: 'Spacious Family Home with Pool',
    description: 'Perfect family home in a quiet neighborhood. Featuring a large backyard, swimming pool, and updated interiors.',
    price: 750000,
    propertyType: 'house',
    bedrooms: 5,
    bathrooms: 3,
    area: 3000,
    location: {
      city: 'Los Angeles',
      state: 'CA',
      pincode: '90001',
      coordinates: {
        lat: 34.0522,
        lng: -118.2437
      }
    },
    amenities: ['swimming pool', 'backyard', 'garage', 'updated kitchen'],
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a'
    ],
    listedDate: new Date('2023-01-20'),
    status: 'available'
  },
  {
    _id: '60d21b4967d0d8992e610c89',
    title: 'Urban Loft in Arts District',
    description: 'Industrial-style loft in the vibrant Arts District. Features exposed brick, high ceilings, and large windows.',
    price: 475000,
    propertyType: 'loft',
    bedrooms: 1,
    bathrooms: 1.5,
    area: 1100,
    location: {
      city: 'Chicago',
      state: 'IL',
      pincode: '60601',
      coordinates: {
        lat: 41.8781,
        lng: -87.6298
      }
    },
    amenities: ['exposed brick', 'high ceilings', 'open floor plan', 'updated bathroom'],
    images: [
      'https://images.unsplash.com/photo-1560448075-bb485b067938',
      'https://images.unsplash.com/photo-1617098650990-817c1677ae05'
    ],
    listedDate: new Date('2023-01-25'),
    status: 'available'
  },
  {
    _id: '60d21b4967d0d8992e610c8a',
    title: 'Waterfront Condo with Marina Views',
    description: 'Elegant waterfront condo with stunning marina views. Featuring a modern kitchen, spacious living area, and a balcony.',
    price: 625000,
    propertyType: 'condo',
    bedrooms: 2,
    bathrooms: 2,
    area: 1400,
    location: {
      city: 'Miami',
      state: 'FL',
      pincode: '33101',
      coordinates: {
        lat: 25.7617,
        lng: -80.1918
      }
    },
    amenities: ['waterfront view', 'balcony', 'pool access', 'gym access'],
    images: [
      'https://images.unsplash.com/photo-1515263487990-61b07816b324',
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994'
    ],
    listedDate: new Date('2023-01-08'),
    status: 'available'
  },
  {
    _id: '60d21b4967d0d8992e610c8b',
    title: 'Mountain Retreat with Scenic Views',
    description: 'Charming cabin-style home with breathtaking mountain views. Perfect for those seeking peace and natural beauty.',
    price: 520000,
    propertyType: 'house',
    bedrooms: 3,
    bathrooms: 2,
    area: 1800,
    location: {
      city: 'Denver',
      state: 'CO',
      pincode: '80201',
      coordinates: {
        lat: 39.7392,
        lng: -104.9903
      }
    },
    amenities: ['mountain view', 'deck', 'fireplace', 'wood interiors'],
    images: [
      'https://images.unsplash.com/photo-1542718610-a1d656d1884c',
      'https://images.unsplash.com/photo-1520608760-eff2c38b06e0'
    ],
    listedDate: new Date('2023-01-30'),
    status: 'available'
  },
  {
    _id: '60d21b4967d0d8992e610c8c',
    title: 'Contemporary Townhouse in Trendy Neighborhood',
    description: 'Modern townhouse in a trendy neighborhood. Features sleek design, smart home features, and a rooftop terrace.',
    price: 580000,
    propertyType: 'townhouse',
    bedrooms: 3,
    bathrooms: 2.5,
    area: 1700,
    location: {
      city: 'Austin',
      state: 'TX',
      pincode: '73301',
      coordinates: {
        lat: 30.2672,
        lng: -97.7431
      }
    },
    amenities: ['rooftop terrace', 'smart home', 'garage', 'energy efficient'],
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914',
      'https://images.unsplash.com/photo-1523217582562-09d0def993a6'
    ],
    listedDate: new Date('2023-01-18'),
    status: 'available'
  },
  {
    _id: '60d21b4967d0d8992e610c8d',
    title: 'Historic Victorian with Modern Updates',
    description: 'Beautifully restored Victorian home with modern amenities. Features original details, updated systems, and a landscaped yard.',
    price: 930000,
    propertyType: 'house',
    bedrooms: 4,
    bathrooms: 3,
    area: 2700,
    location: {
      city: 'San Francisco',
      state: 'CA',
      pincode: '94101',
      coordinates: {
        lat: 37.7749,
        lng: -122.4194
      }
    },
    amenities: ['original details', 'updated kitchen', 'garden', 'bay windows'],
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233',
      'https://images.unsplash.com/photo-1605146769289-440113cc3d00'
    ],
    listedDate: new Date('2023-01-12'),
    status: 'available'
  },
  {
    _id: '60d21b4967d0d8992e610c8e',
    title: 'Sunny Studio in Downtown',
    description: 'Bright and airy studio apartment in the heart of downtown. Perfect for singles or investors looking for rental potential.',
    price: 220000,
    propertyType: 'studio',
    bedrooms: 0,
    bathrooms: 1,
    area: 550,
    location: {
      city: 'Seattle',
      state: 'WA',
      pincode: '98101',
      coordinates: {
        lat: 47.6062,
        lng: -122.3321
      }
    },
    amenities: ['city view', 'updated bathroom', 'efficient layout', 'secure building'],
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9',
      'https://images.unsplash.com/photo-1595853035070-9f184e8454b6'
    ],
    listedDate: new Date('2023-01-22'),
    status: 'available'
  }
];
