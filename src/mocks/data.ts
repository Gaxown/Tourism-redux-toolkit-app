// src/mocks/data.ts
import type { Place, Category, DashboardStats, OpeningHours } from "../types";

export const mockCategories: Category[] = [
  { id: "1", name: "Beaches", slug: "beaches" },
  { id: "2", name: "Restaurants", slug: "restaurants" },
  { id: "3", name: "Hotels", slug: "hotels" },
  { id: "4", name: "Attractions", slug: "attractions" },
  { id: "5", name: "Nature", slug: "nature" },
  { id: "6", name: "Shopping", slug: "shopping" },
];

const defaultOpeningHours: OpeningHours = {
  monday: { open: "09:00", close: "18:00", isClosed: false },
  tuesday: { open: "09:00", close: "18:00", isClosed: false },
  wednesday: { open: "09:00", close: "18:00", isClosed: false },
  thursday: { open: "09:00", close: "18:00", isClosed: false },
  friday: { open: "09:00", close: "18:00", isClosed: false },
  saturday: { open: "10:00", close: "16:00", isClosed: false },
  sunday: { open: "10:00", close: "16:00", isClosed: true },
};

export const mockPlaces: Place[] = [
  {
    id: "1",
    name: "Marchica Lagoon",
    category: mockCategories[0],
    description: `Marchica Lagoon is one of the largest lagoons in Africa and a true natural wonder of Nador. Spanning over 115 square kilometers, this stunning body of water offers breathtaking views and diverse ecosystems. The lagoon is separated from the Mediterranean Sea by a narrow sandy barrier and is home to numerous bird species, making it a paradise for birdwatchers and nature enthusiasts.

The area around Marchica has been transformed into a modern resort destination with water sports facilities, luxury hotels, and pristine beaches. Visitors can enjoy sailing, kitesurfing, jet skiing, and other water activities. The calm waters make it perfect for swimming and family-friendly beach days.`,
    excerpt:
      "One of Africa's largest lagoons with stunning views and water sports.",
    status: "active",
    gallery: [
      {
        id: "g1",
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
        alt: "Marchica Lagoon beach view",
        isPrimary: true,
      },
      {
        id: "g2",
        url: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800",
        alt: "Sunset at Marchica",
      },
      {
        id: "g3",
        url: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=800",
        alt: "Water sports at the lagoon",
      },
    ],
    openingHours: {
      monday: { open: "08:00", close: "20:00", isClosed: false },
      tuesday: { open: "08:00", close: "20:00", isClosed: false },
      wednesday: { open: "08:00", close: "20:00", isClosed: false },
      thursday: { open: "08:00", close: "20:00", isClosed: false },
      friday: { open: "08:00", close: "20:00", isClosed: false },
      saturday: { open: "08:00", close: "21:00", isClosed: false },
      sunday: { open: "08:00", close: "21:00", isClosed: false },
    },
    pricing: {
      currency: "MAD",
      adult: 0,
      child: 0,
      notes: "Free entry. Water sports activities have separate fees.",
    },
    address: {
      street: "Marchica Bay",
      city: "Nador",
      postalCode: "62000",
      region: "Oriental",
      country: "Morocco",
      coordinates: { lat: 35.2648, lng: -2.9288 },
    },
    transportOptions: [
      {
        id: "t1",
        type: "taxi",
        description: "Taxi from Nador city center",
        details: "About 15-20 minutes, ~30 MAD",
      },
      {
        id: "t2",
        type: "car",
        description: "Easy drive with parking available",
      },
      {
        id: "t3",
        type: "bus",
        description: "Local bus service available",
        details: "Bus line 5 from central station",
      },
    ],
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-02-01T14:30:00Z",
  },
  {
    id: "2",
    name: "Restaurant El Faro",
    category: mockCategories[1],
    description: `Restaurant El Faro is a renowned seafood restaurant in Nador, offering the freshest catches from the Mediterranean Sea. Located near the port, the restaurant has been serving traditional Moroccan and Mediterranean cuisine for over 25 years.

The menu features a wide variety of grilled fish, paella, seafood tagines, and traditional Moroccan dishes. The restaurant is famous for its grilled sardines, octopus salad, and the house specialty - a mixed seafood platter that showcases the best of local catches.

The terrace offers beautiful views of the harbor, making it perfect for a romantic dinner or a family gathering. The warm atmosphere and attentive service have made it a favorite among locals and tourists alike.`,
    excerpt: "Traditional seafood restaurant with Mediterranean views.",
    status: "active",
    gallery: [
      {
        id: "g4",
        url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
        alt: "Restaurant interior",
        isPrimary: true,
      },
      {
        id: "g5",
        url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800",
        alt: "Seafood platter",
      },
      {
        id: "g6",
        url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",
        alt: "Terrace view",
      },
    ],
    openingHours: {
      monday: { open: "12:00", close: "23:00", isClosed: false },
      tuesday: { open: "12:00", close: "23:00", isClosed: false },
      wednesday: { open: "12:00", close: "23:00", isClosed: true },
      thursday: { open: "12:00", close: "23:00", isClosed: false },
      friday: { open: "12:00", close: "00:00", isClosed: false },
      saturday: { open: "12:00", close: "00:00", isClosed: false },
      sunday: { open: "12:00", close: "22:00", isClosed: false },
    },
    pricing: {
      currency: "MAD",
      adult: 150,
      notes: "Average price per person. Prices vary by dish selection.",
    },
    address: {
      street: "Boulevard Mohammed V, Port Area",
      city: "Nador",
      postalCode: "62000",
      region: "Oriental",
      country: "Morocco",
    },
    transportOptions: [
      { id: "t4", type: "walking", description: "10 minutes from city center" },
      {
        id: "t5",
        type: "taxi",
        description: "Short taxi ride from anywhere in Nador",
        details: "~15 MAD",
      },
    ],
    createdAt: "2024-01-10T09:00:00Z",
    updatedAt: "2024-01-28T11:20:00Z",
  },
  {
    id: "3",
    name: "Hotel Rif",
    category: mockCategories[2],
    description: `Hotel Rif is a 4-star hotel located in the heart of Nador, offering comfortable accommodations with modern amenities. The hotel features spacious rooms with air conditioning, free WiFi, and flat-screen TVs.

Guests can enjoy the rooftop pool with panoramic views of the city, a fully equipped fitness center, and an on-site spa offering traditional hammam and massage services. The hotel's restaurant serves both Moroccan and international cuisine, while the lobby bar is perfect for relaxing after a day of exploration.

The hotel's central location makes it an ideal base for exploring Nador and the surrounding attractions. The friendly staff can help arrange tours to Marchica Lagoon, the Rif Mountains, and other local attractions.`,
    excerpt: "Comfortable 4-star hotel in the heart of the city.",
    status: "active",
    gallery: [
      {
        id: "g7",
        url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
        alt: "Hotel exterior",
        isPrimary: true,
      },
      {
        id: "g8",
        url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800",
        alt: "Hotel room",
      },
      {
        id: "g9",
        url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
        alt: "Pool area",
      },
    ],
    openingHours: defaultOpeningHours,
    pricing: {
      currency: "MAD",
      adult: 800,
      notes: "Starting price per night for standard room. Breakfast included.",
    },
    address: {
      street: "Avenue Hassan II",
      city: "Nador",
      postalCode: "62000",
      region: "Oriental",
      country: "Morocco",
    },
    transportOptions: [
      {
        id: "t6",
        type: "taxi",
        description: "Airport transfer available",
        details: "~100 MAD from Nador Airport",
      },
      {
        id: "t7",
        type: "car",
        description: "Private parking available for guests",
      },
    ],
    createdAt: "2024-01-05T08:00:00Z",
    updatedAt: "2024-02-02T16:45:00Z",
  },
  {
    id: "4",
    name: "Medina of Nador",
    category: mockCategories[3],
    description: `The Medina of Nador offers a glimpse into traditional Moroccan life with its winding streets, vibrant markets, and authentic atmosphere. Unlike the more touristy medinas of Fes or Marrakech, Nador's medina remains largely undiscovered, offering visitors a genuine experience.

Explore the colorful souks selling everything from fresh produce and spices to traditional crafts and clothing. The medina is also home to several historic mosques, traditional bakeries, and local cafes where you can enjoy mint tea and traditional pastries.

Don't miss the fish market, where local fishermen sell their daily catches, and the weekly Thursday market, which attracts vendors from across the region. The medina is best explored on foot, allowing you to discover hidden gems around every corner.`,
    excerpt: "Authentic traditional market and historic quarter.",
    status: "active",
    gallery: [
      {
        id: "g10",
        url: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800",
        alt: "Medina street",
        isPrimary: true,
      },
      {
        id: "g11",
        url: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=800",
        alt: "Spice market",
      },
      {
        id: "g12",
        url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800",
        alt: "Traditional crafts",
      },
    ],
    openingHours: {
      monday: { open: "07:00", close: "21:00", isClosed: false },
      tuesday: { open: "07:00", close: "21:00", isClosed: false },
      wednesday: { open: "07:00", close: "21:00", isClosed: false },
      thursday: { open: "06:00", close: "22:00", isClosed: false },
      friday: { open: "07:00", close: "12:00", isClosed: false },
      saturday: { open: "07:00", close: "21:00", isClosed: false },
      sunday: { open: "08:00", close: "14:00", isClosed: false },
    },
    pricing: {
      currency: "MAD",
      adult: 0,
      notes: "Free to explore. Bring cash for shopping.",
    },
    address: {
      street: "Centre Ville",
      city: "Nador",
      postalCode: "62000",
      region: "Oriental",
      country: "Morocco",
    },
    transportOptions: [
      {
        id: "t8",
        type: "walking",
        description: "Centrally located, walkable from most hotels",
      },
      {
        id: "t9",
        type: "taxi",
        description: "Petit taxi available from any part of the city",
        details: "~10-15 MAD",
      },
    ],
    createdAt: "2024-01-20T12:00:00Z",
    updatedAt: "2024-01-25T09:15:00Z",
  },
  {
    id: "5",
    name: "Mount Gurugu",
    category: mockCategories[4],
    description: `Mount Gurugu stands at 887 meters and offers spectacular hiking trails with breathtaking views of Nador, the Mediterranean Sea, and the Spanish enclave of Melilla. This volcanic mountain is part of the Rif mountain range and is rich in biodiversity.

The hiking trails range from easy to challenging, making it suitable for all fitness levels. Along the way, you'll encounter diverse flora and fauna, including endemic plant species and various bird species. The summit offers panoramic views that are particularly stunning at sunrise and sunset.

The mountain also holds historical significance, as it was a strategic point during various conflicts in the region. Local guides are available for those who want to learn more about the area's history and ecology.`,
    excerpt: "Scenic hiking trails with panoramic Mediterranean views.",
    status: "active",
    gallery: [
      {
        id: "g13",
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
        alt: "Mountain view",
        isPrimary: true,
      },
      {
        id: "g14",
        url: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800",
        alt: "Hiking trail",
      },
      {
        id: "g15",
        url: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800",
        alt: "Summit panorama",
      },
    ],
    openingHours: {
      monday: { open: "06:00", close: "19:00", isClosed: false },
      tuesday: { open: "06:00", close: "19:00", isClosed: false },
      wednesday: { open: "06:00", close: "19:00", isClosed: false },
      thursday: { open: "06:00", close: "19:00", isClosed: false },
      friday: { open: "06:00", close: "19:00", isClosed: false },
      saturday: { open: "06:00", close: "19:00", isClosed: false },
      sunday: { open: "06:00", close: "19:00", isClosed: false },
    },
    pricing: {
      currency: "MAD",
      adult: 0,
      notes: "Free access. Guided tours available from 100 MAD.",
    },
    address: {
      street: "Gurugu Mountain",
      city: "Nador",
      region: "Oriental",
      country: "Morocco",
      coordinates: { lat: 35.2333, lng: -2.95 },
    },
    transportOptions: [
      {
        id: "t10",
        type: "taxi",
        description: "Taxi to trailhead",
        details: "About 30 minutes from city, ~50 MAD",
      },
      {
        id: "t11",
        type: "car",
        description: "Drive to base of mountain, limited parking",
      },
    ],
    createdAt: "2024-01-08T07:00:00Z",
    updatedAt: "2024-01-30T13:00:00Z",
  },
  {
    id: "6",
    name: "Souk El Had",
    category: mockCategories[5],
    description: `Souk El Had is the largest weekly market in the Nador region, held every Sunday. This vibrant market attracts thousands of visitors from Nador and surrounding areas, offering an incredible variety of goods at bargain prices.

The market is divided into sections selling everything from fresh fruits and vegetables, meat and fish, to clothing, electronics, household items, and traditional crafts. The atmosphere is lively and colorful, with vendors calling out their wares and shoppers haggling for the best prices.

This is the perfect place to experience authentic Moroccan market culture and find unique souvenirs. Be prepared to bargain - it's expected and part of the fun! The market is busiest in the morning, so arrive early for the best selection.`,
    excerpt: "Vibrant weekly market with incredible variety and bargains.",
    status: "active",
    gallery: [
      {
        id: "g16",
        url: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800",
        alt: "Market stalls",
        isPrimary: true,
      },
      {
        id: "g17",
        url: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800",
        alt: "Fresh produce",
      },
      {
        id: "g18",
        url: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800",
        alt: "Traditional goods",
      },
    ],
    openingHours: {
      monday: { open: "00:00", close: "00:00", isClosed: true },
      tuesday: { open: "00:00", close: "00:00", isClosed: true },
      wednesday: { open: "00:00", close: "00:00", isClosed: true },
      thursday: { open: "00:00", close: "00:00", isClosed: true },
      friday: { open: "00:00", close: "00:00", isClosed: true },
      saturday: { open: "00:00", close: "00:00", isClosed: true },
      sunday: { open: "06:00", close: "15:00", isClosed: false },
    },
    pricing: {
      currency: "MAD",
      adult: 0,
      notes: "Free entry. Bring cash - most vendors don't accept cards.",
    },
    address: {
      street: "Souk El Had Area",
      city: "Nador",
      postalCode: "62000",
      region: "Oriental",
      country: "Morocco",
    },
    transportOptions: [
      {
        id: "t12",
        type: "taxi",
        description: "Taxi from city center",
        details: "~20 MAD",
      },
      { id: "t13", type: "bus", description: "Special bus service on Sundays" },
    ],
    createdAt: "2024-01-12T11:00:00Z",
    updatedAt: "2024-02-03T08:30:00Z",
  },
  {
    id: "7",
    name: "Charrana Beach",
    category: mockCategories[0],
    description: `Charrana Beach is a beautiful stretch of golden sand located about 15 kilometers from Nador city center. Known for its crystal-clear waters and relatively uncrowded shores, it's a favorite among locals seeking a peaceful beach experience.

The beach offers excellent conditions for swimming, sunbathing, and picnicking. Several small cafes and restaurants nearby serve fresh seafood and traditional Moroccan snacks. The beach is well-maintained during summer months with lifeguard services.

Charrana is particularly popular during sunset when the sky transforms into a canvas of oranges and purples. It's an ideal spot for families and those looking to escape the busier beaches near the city.`,
    excerpt: "Peaceful golden beach with crystal-clear Mediterranean waters.",
    status: "active",
    gallery: [
      {
        id: "g19",
        url: "https://images.unsplash.com/photo-1520942702018-0862200e6873?w=800",
        alt: "Beach panorama",
        isPrimary: true,
      },
      {
        id: "g20",
        url: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=800",
        alt: "Clear waters",
      },
    ],
    openingHours: {
      monday: { open: "00:00", close: "23:59", isClosed: false },
      tuesday: { open: "00:00", close: "23:59", isClosed: false },
      wednesday: { open: "00:00", close: "23:59", isClosed: false },
      thursday: { open: "00:00", close: "23:59", isClosed: false },
      friday: { open: "00:00", close: "23:59", isClosed: false },
      saturday: { open: "00:00", close: "23:59", isClosed: false },
      sunday: { open: "00:00", close: "23:59", isClosed: false },
    },
    pricing: {
      currency: "MAD",
      adult: 0,
      notes: "Free beach access. Umbrella and chair rental available.",
    },
    address: {
      street: "Charrana",
      city: "Nador",
      region: "Oriental",
      country: "Morocco",
    },
    transportOptions: [
      {
        id: "t14",
        type: "taxi",
        description: "Grand taxi from Nador",
        details: "15 km, about 40 MAD",
      },
      {
        id: "t15",
        type: "car",
        description: "Easy drive with beachside parking",
      },
    ],
    createdAt: "2024-01-18T14:00:00Z",
    updatedAt: "2024-01-22T10:00:00Z",
  },
  {
    id: "8",
    name: "Café Panorama",
    category: mockCategories[1],
    description: `Café Panorama is a popular spot in Nador known for its stunning rooftop views and excellent coffee. Located in the city center, it offers a relaxing atmosphere to enjoy traditional Moroccan mint tea, fresh juices, and light meals.

The café serves a variety of breakfast options, sandwiches, pastries, and traditional Moroccan dishes. It's particularly famous for its freshly squeezed orange juice and traditional msemen (Moroccan flatbread) served with honey and amlou.

The rooftop terrace is the highlight, offering panoramic views of the city and the sea in the distance. It's a perfect spot to start your morning, enjoy an afternoon break, or watch the sunset over Nador.`,
    excerpt: "Rooftop café with stunning views and traditional drinks.",
    status: "inactive",
    gallery: [
      {
        id: "g21",
        url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800",
        alt: "Café interior",
        isPrimary: true,
      },
      {
        id: "g22",
        url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
        alt: "Mint tea",
      },
    ],
    openingHours: defaultOpeningHours,
    pricing: {
      currency: "MAD",
      adult: 40,
      notes: "Average spending per person.",
    },
    address: {
      street: "Rue Mohammed V",
      city: "Nador",
      postalCode: "62000",
      region: "Oriental",
      country: "Morocco",
    },
    transportOptions: [
      {
        id: "t16",
        type: "walking",
        description: "Central location, walkable from most areas",
      },
    ],
    createdAt: "2024-01-25T15:00:00Z",
    updatedAt: "2024-01-28T12:00:00Z",
  },
];

export const mockDashboardStats: DashboardStats = {
  totalPlaces: mockPlaces.length,
  activePlaces: mockPlaces.filter((p) => p.status === "active").length,
  inactivePlaces: mockPlaces.filter((p) => p.status === "inactive").length,
  placesByCategory: mockCategories.map((cat) => ({
    category: cat.name,
    count: mockPlaces.filter((p) => p.category.id === cat.id).length,
  })),
  newsletterSubscribers: 156,
};
