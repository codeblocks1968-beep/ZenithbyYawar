const PRODUCTS = [
  {
    id: 1,
    title: "Cyber Ninja - Neon Edition",
    category: "Figures",
    price: 129.99,
    rating: 4.8,
    image: "images/cyber_ninja.png",
    badges: ["HOT", "EXCLUSIVE"],
    description: "Highly detailed 1/7 scale figure of Cyber Ninja with glowing LED base."
  },
  {
    id: 2,
    title: "Zenith Cyber Hoodie",
    category: "Apparel",
    price: 64.99,
    rating: 4.9,
    image: "images/cyber_hoodie.png",
    badges: ["NEW"],
    description: "Premium heavyweight cotton hoodie with UV-reactive decals."
  },
  {
    id: 3,
    title: "Mecha Keyboard - Midnight",
    category: "Gaming Accessories",
    price: 149.99,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=800",
    badges: [],
    description: "Mechanical keyboard with custom anime keycaps and RGB."
  },
  {
    id: 4,
    title: "Holo-Poster - Sky-City",
    category: "Posters",
    price: 24.99,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1605142859862-978be7eba909?auto=format&fit=crop&q=80&w=800",
    badges: ["RESTOCKED"],
    description: "24x36 holographic poster of a futuristic skyline."
  },
  {
    id: 5,
    title: "Eva-01 Figurine - Limited",
    category: "Figures",
    price: 299.99,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1560972550-aba3456b5564?auto=format&fit=crop&q=80&w=800",
    badges: ["ULTRA RARE"],
    description: "1/7 scale mecha unit with premium metallic finish."
  },
  {
    id: 6,
    title: "Katana Umbrella - Dragon",
    category: "Gaming Accessories",
    price: 49.99,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1518131672697-613becd4fab5?auto=format&fit=crop&q=80&w=800",
    badges: ["TRENDING"],
    description: "Umbrella with a traditional katana hilt handle."
  },
  {
    id: 7,
    title: "Cyber-Goggles - Vision",
    category: "Gaming Accessories",
    price: 89.99,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=800",
    badges: ["NEW"],
    description: "Futuristic goggles with glowing LED patterns."
  },
  {
    id: 8,
    title: "Neon Sign - 'OTAKU'",
    category: "Posters",
    price: 74.99,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=800",
    badges: ["EXCLUSIVE"],
    description: "Vibrant pink and cyan LED sign."
  },
  {
    id: 9,
    title: "Synthwave Vinyl - Echoes",
    category: "Gaming Accessories",
    price: 34.99,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&q=80&w=800",
    badges: [],
    description: "Exclusive 180g purple marble vinyl."
  },
  {
    id: 10,
    title: "Mecha Bomber Jacket",
    category: "Apparel",
    price: 119.99,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1591047134402-2341234bb5bf?auto=format&fit=crop&q=80&w=800",
    badges: ["TOP SELLER"],
    description: "Heavy-duty jacket with pilot patches."
  },
  {
    id: 11,
    title: "Samurai Girl - Sakura",
    category: "Figures",
    price: 159.99,
    rating: 4.9,
    image: "images/samurai_girl.png",
    badges: ["ELEGANT"],
    description: "Beautifully crafted samurai girl figure with cherry blossom details."
  },
  {
    id: 12,
    title: "Mecha-Cat Companion",
    category: "Figures",
    price: 39.99,
    rating: 4.8,
    image: "images/mecha_cat.png",
    badges: ["CUTE"],
    description: "Small robotic cat figurine with magnetic accessories."
  },
  {
    id: 13,
    title: "Dragon Spirit Statue",
    category: "Figures",
    price: 499.99,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1535706782244-766759896671?auto=format&fit=crop&q=80&w=800",
    badges: ["PREMIUM"],
    description: "Large resin statue of a dragon spirit with internal lighting."
  },
  {
    id: 14,
    title: "Ninja Sage Figurine",
    category: "Figures",
    price: 79.99,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1578632292335-df3bbeb09751?auto=format&fit=crop&q=80&w=800",
    badges: ["FAVORITE"],
    description: "Action figurine of a legendary ninja in his sage form."
  },
  {
    id: 15,
    title: "Flying Ship Model",
    category: "Figures",
    price: 129.99,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&q=80&w=800",
    badges: ["ICONIC"],
    description: "Detailed wooden and plastic model of a famous anime flying ship."
  }
];

const COLLECTIONS = [
  {
    title: "Cyberpunk Techwear",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=800",
    link: "#"
  },
  {
    title: "Premium Figures",
    image: "https://images.unsplash.com/photo-1560972550-aba3456b5564?auto=format&fit=crop&q=80&w=800",
    link: "#"
  }
];
