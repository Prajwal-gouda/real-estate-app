const properties = [
  {
    id: '1',
    title: 'Modern Family House',
    location: 'San Francisco',
    price: 1200000,
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'A spacious, modern home in the heart of the city with great views and natural light.',
    amenities: ['3 Beds', '2 Baths', '1 Garage', '1200 sqft'],
    agent: { name: 'Alice Johnson', phone: '+1 (555) 123-4567' }
  },
  {
    id: '2',
    title: 'Cozy Cottage',
    location: 'Portland',
    price: 450000,
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Charming cottage near parks and cafes. Perfect starter home or weekend retreat.',
    amenities: ['2 Beds', '1 Bath', 'Garden', '900 sqft'],
    agent: { name: 'Robert Smith', phone: '+1 (555) 987-6543' }
  },
  {
    id: '3',
    title: 'Luxury Villa',
    location: 'Miami',
    price: 3200000,
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Ocean-view villa with private pool and modern amenities.',
    amenities: ['5 Beds', '4 Baths', 'Pool', '4000 sqft'],
    agent: { name: 'Carla Mendoza', phone: '+1 (555) 222-0011' }
  },
  {
    id: '4',
    title: 'Downtown Apartment',
    location: 'New York',
    price: 850000,
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'High-rise apartment with skyline views, close to transit and restaurants.',
    amenities: ['2 Beds', '2 Baths', 'Building Amenities', '1100 sqft'],
    agent: { name: 'Liam Brown', phone: '+1 (555) 444-8899' }
  },
  {
    id: '5',
    title: 'Suburban Estate',
    location: 'Austin',
    price: 975000,
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Beautiful estate with large backyard, perfect for families. Modern finishes throughout.',
    amenities: ['4 Beds', '3 Baths', '2 Garage', '2800 sqft'],
    agent: { name: 'Emily Davis', phone: '+1 (555) 321-7654' }
  },
  {
    id: '6',
    title: 'Beachfront Condo',
    location: 'Los Angeles',
    price: 1850000,
    images: [
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Stunning beachfront condo with panoramic ocean views and private beach access.',
    amenities: ['3 Beds', '2 Baths', 'Balcony', '1600 sqft'],
    agent: { name: 'Michael Torres', phone: '+1 (555) 789-0123' }
  },
  {
    id: '7',
    title: 'Mountain Retreat',
    location: 'Denver',
    price: 725000,
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Cozy mountain home with stunning views, perfect for nature lovers and outdoor enthusiasts.',
    amenities: ['3 Beds', '2 Baths', 'Fireplace', '1800 sqft'],
    agent: { name: 'Sarah Mitchell', phone: '+1 (555) 456-7890' }
  },
  {
    id: '8',
    title: 'Lakeside Paradise',
    location: 'Seattle',
    price: 1450000,
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Tranquil lakeside property with private dock and breathtaking water views.',
    amenities: ['4 Beds', '3 Baths', 'Dock', '2200 sqft'],
    agent: { name: 'James Wilson', phone: '+1 (555) 654-3210' }
  },
  {
    id: '9',
    title: 'Urban Loft',
    location: 'Chicago',
    price: 625000,
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Modern loft in vibrant neighborhood with exposed brick and high ceilings.',
    amenities: ['2 Beds', '2 Baths', 'Open Floor Plan', '1400 sqft'],
    agent: { name: 'Nina Patel', phone: '+1 (555) 111-2233' }
  },
  {
    id: '10',
    title: 'Colonial Mansion',
    location: 'Boston',
    price: 2100000,
    images: [
      'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Historic colonial mansion with elegant architecture and modern renovations.',
    amenities: ['6 Beds', '5 Baths', 'Library', '5000 sqft'],
    agent: { name: 'David Chen', phone: '+1 (555) 888-9999' }
  },
  {
    id: '11',
    title: 'Luxury Penthouse',
    location: 'Mumbai',
    price: 5500000,
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Ultra-luxury penthouse with stunning Arabian Sea views in South Mumbai. Premium finishes and world-class amenities.',
    amenities: ['4 Beds', '5 Baths', 'Private Terrace', '3500 sqft'],
    agent: { name: 'Rajesh Sharma', phone: '+91 98765 43210' }
  },
  {
    id: '12',
    title: 'Modern Villa',
    location: 'Bangalore',
    price: 2800000,
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Contemporary villa in Whitefield with smart home features and lush garden. Perfect for IT professionals.',
    amenities: ['5 Beds', '4 Baths', 'Pool', 'Garden', '4200 sqft'],
    agent: { name: 'Priya Krishnan', phone: '+91 98765 11223' }
  },
  {
    id: '13',
    title: 'Heritage Haveli',
    location: 'Jaipur',
    price: 1200000,
    images: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Restored traditional Rajasthani haveli with intricate architecture and modern comforts. Rich cultural heritage.',
    amenities: ['8 Beds', '6 Baths', 'Courtyard', '6000 sqft'],
    agent: { name: 'Vikram Singh', phone: '+91 98765 33445' }
  },
  {
    id: '14',
    title: 'Riverside Apartment',
    location: 'Kolkata',
    price: 950000,
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Elegant apartment overlooking the Hooghly River. Located in prime Alipore area with excellent connectivity.',
    amenities: ['3 Beds', '3 Baths', 'Balcony', '2100 sqft'],
    agent: { name: 'Ananya Chatterjee', phone: '+91 98765 55667' }
  },
  {
    id: '15',
    title: 'Tech Park Villa',
    location: 'Hyderabad',
    price: 1850000,
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Spacious villa in Gachibowli near major tech parks. Modern amenities with traditional Hyderabadi charm.',
    amenities: ['4 Beds', '4 Baths', 'Home Office', '3200 sqft'],
    agent: { name: 'Sanjay Reddy', phone: '+91 98765 77889' }
  },
  {
    id: '16',
    title: 'Seaside Bungalow',
    location: 'Goa',
    price: 1650000,
    images: [
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Beautiful Portuguese-style bungalow near Candolim Beach. Perfect vacation home with rental potential.',
    amenities: ['3 Beds', '2 Baths', 'Garden', 'Beach Access', '2500 sqft'],
    agent: { name: 'Maria Fernandes', phone: '+91 98765 99001' }
  },
  {
    id: '17',
    title: 'Luxury Farmhouse',
    location: 'Delhi',
    price: 4200000,
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Expansive farmhouse in Chattarpur with landscaped gardens and entertainment areas. Elite South Delhi location.',
    amenities: ['6 Beds', '5 Baths', 'Pool', 'Lawn', '8000 sqft'],
    agent: { name: 'Arjun Malhotra', phone: '+91 98765 22334' }
  },
  {
    id: '18',
    title: 'Lake View Apartment',
    location: 'Pune',
    price: 1100000,
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Premium apartment in Koregaon Park with serene lake views. Close to Oxford Street and cultural hotspots.',
    amenities: ['3 Beds', '2 Baths', 'Club House', '1800 sqft'],
    agent: { name: 'Neha Deshmukh', phone: '+91 98765 44556' }
  },
  {
    id: '19',
    title: 'IT Corridor Flat',
    location: 'Chennai',
    price: 875000,
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Modern flat in OMR IT Corridor with excellent connectivity. Perfect for young professionals and families.',
    amenities: ['2 Beds', '2 Baths', 'Gym', 'Parking', '1400 sqft'],
    agent: { name: 'Karthik Raman', phone: '+91 98765 66778' }
  },
  {
    id: '20',
    title: 'Himalayan Resort Villa',
    location: 'Dehradun',
    price: 1450000,
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'Stunning villa with panoramic Himalayan views in Mussoorie Road area. Peaceful retreat with modern amenities.',
    amenities: ['4 Beds', '3 Baths', 'Mountain View', '3000 sqft'],
    agent: { name: 'Rohan Bisht', phone: '+91 98765 88990' }
  }
]

export default properties
