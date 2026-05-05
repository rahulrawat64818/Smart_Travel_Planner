const DESTINATIONS = [
  { id: "goa", name: "Goa", state: "Goa", country: "India" },
  { id: "manali", name: "Manali", state: "Himachal Pradesh", country: "India" },
  { id: "jaipur", name: "Jaipur", state: "Rajasthan", country: "India" },
  { id: "kerala", name: "Kerala", state: "Kerala", country: "India" },
  { id: "bangkok", name: "Bangkok", state: "Bangkok", country: "Thailand" },
  { id: "dubai", name: "Dubai", state: "Dubai", country: "UAE" },

  { id: "rishikesh", name: "Rishikesh", state: "Uttarakhand", country: "India" },
  { id: "haridwar", name: "Haridwar", state: "Uttarakhand", country: "India" },
  { id: "nainital", name: "Nainital", state: "Uttarakhand", country: "India" },
  { id: "mussoorie", name: "Mussoorie", state: "Uttarakhand", country: "India" },
  { id: "dehradun", name: "Dehradun", state: "Uttarakhand", country: "India" },
  { id: "auli", name: "Auli", state: "Uttarakhand", country: "India" },
  { id: "jim_corbett", name: "Jim Corbett", state: "Uttarakhand", country: "India" },
  { id: "kedarnath", name: "Kedarnath", state: "Uttarakhand", country: "India" },
  { id: "badrinath", name: "Badrinath", state: "Uttarakhand", country: "India" },
  { id: "chopta", name: "Chopta", state: "Uttarakhand", country: "India" },
  { id: "almora", name: "Almora", state: "Uttarakhand", country: "India" }
];

const TRAVEL_TYPES = [
  { value: "adventure", label: "Adventure" },
  { value: "relaxation", label: "Relaxation" },
  { value: "family", label: "Family" },
  { value: "romantic", label: "Romantic" },
  { value: "cultural", label: "Cultural" },
  { value: "business", label: "Business" }
];

const ITINERARY_LIBRARY = {
  goa: {
    morning: ["Beach walk at Baga", "Water sports session", "Visit Aguada Fort"],
    afternoon: ["Lunch at beach shack", "Old Goa churches tour", "Cafe and market stroll"],
    evening: ["Sunset at Vagator", "Cruise on Mandovi", "Live music dinner"]
  },
  manali: {
    morning: ["Hadimba Temple visit", "Nature trail in pine forest", "Solang Valley activities"],
    afternoon: ["Local Himachali lunch", "Explore Old Manali", "River-side relaxation"],
    evening: ["Mall Road shopping", "Bonfire and snacks", "Mountain-view dinner"]
  },
  jaipur: {
    morning: ["Amber Fort tour", "City Palace visit", "Hawa Mahal photo stop"],
    afternoon: ["Rajasthani thali lunch", "Jantar Mantar exploration", "Bapu Bazaar shopping"],
    evening: ["Nahargarh sunset point", "Cultural folk performance", "Dinner at heritage haveli"]
  },
  kerala: {
    morning: ["Backwater cruise", "Tea garden walk", "Ayurvedic wellness session"],
    afternoon: ["Traditional Kerala lunch", "Spice plantation visit", "Village exploration"],
    evening: ["Kathakali performance", "Beach sunset", "Seafood dinner"]
  },
  bangkok: {
    morning: ["Grand Palace visit", "Temple hopping", "Canal-side breakfast"],
    afternoon: ["Thai lunch", "Floating market", "City shopping district"],
    evening: ["Chao Phraya dinner cruise", "Night market walk", "Street food tasting"]
  },
  dubai: {
    morning: ["Burj Khalifa area visit", "Museum of the Future", "Old Dubai creek walk"],
    afternoon: ["Global cuisine lunch", "Dubai Mall exploration", "Desert activity prep"],
    evening: ["Desert safari", "Fountain show", "Skyline-view dinner"]
  },

  rishikesh: {
    morning: ["Ganga ghat sunrise walk", "Yoga session by the river", "Lakshman Jhula visit"],
    afternoon: ["Cafe lunch near Tapovan", "River rafting experience", "Explore local ashrams"],
    evening: ["Triveni Ghat aarti", "Riverfront dinner", "Calm evening stroll"]
  },
  haridwar: {
    morning: ["Har Ki Pauri darshan", "Temple circuit visit", "Breakfast at local eatery"],
    afternoon: ["Mansa Devi ropeway", "Bharat Mata Mandir", "Local market walk"],
    evening: ["Ganga aarti experience", "Street food tasting", "Relaxed hotel time"]
  },
  nainital: {
    morning: ["Naini Lake boating", "Naina Devi Temple", "Snow View Point cable car"],
    afternoon: ["Lunch on Mall Road", "Eco Cave Garden", "Tibetan market shopping"],
    evening: ["Sunset viewpoint", "Cafe time by the lake", "Leisure walk on Mall Road"]
  },
  mussoorie: {
    morning: ["Gun Hill ropeway", "Camels Back Road walk", "Kempty area sightseeing"],
    afternoon: ["Lunch at hill cafe", "Company Garden", "Library Chowk exploration"],
    evening: ["Mall Road lights", "Sunset ridge view", "Warm dinner with valley views"]
  },
  dehradun: {
    morning: ["Robbers Cave visit", "Sahastradhara outing", "Forest Research Institute exterior walk"],
    afternoon: ["Paltan Bazaar lunch", "Mindrolling Monastery", "Local bakery stop"],
    evening: ["Clock Tower area stroll", "Cafe hopping", "Quiet evening retreat"]
  },
  auli: {
    morning: ["Auli ropeway ride", "Panoramic Himalayan viewpoint", "Ski slope experience"],
    afternoon: ["Local lunch", "Short mountain trek", "Photography stopovers"],
    evening: ["Bonfire at stay", "Star-gazing session", "Early rest for altitude comfort"]
  },
  jim_corbett: {
    morning: ["Early jungle safari", "Bird watching", "Riverside breakfast"],
    afternoon: ["Corbett Museum", "Resort relaxation", "Nature trail"],
    evening: ["Cultural folk show", "Campfire dinner", "Night jungle sound experience"]
  },
  kedarnath: {
    morning: ["Trek preparation and start", "Scenic mountain route", "Rest checkpoints"],
    afternoon: ["Temple town arrival", "Accommodation and meal", "Light local exploration"],
    evening: ["Kedarnath temple darshan", "Meditative temple complex walk", "Early rest"]
  },
  badrinath: {
    morning: ["Badrinath temple darshan", "Tapt Kund visit", "Morning valley views"],
    afternoon: ["Mana village excursion", "Local meal", "Mythology points tour"],
    evening: ["Evening prayer", "Quiet riverside time", "Early dinner"]
  },
  chopta: {
    morning: ["Chopta meadow sunrise", "Tungnath trek", "Mountain tea break"],
    afternoon: ["Chandrashila trail section", "Picnic lunch", "Forest edge rest"],
    evening: ["Golden hour photography", "Simple local dinner", "Starry night experience"]
  },
  almora: {
    morning: ["Kasar Devi area visit", "Himalayan view point", "Temple walk"],
    afternoon: ["Local Kumaoni lunch", "Bright End Corner", "Craft market exploration"],
    evening: ["Peaceful ridge walk", "Cafe and bakery stop", "Relaxing cultural evening"]
  }
};

const BUDGET_RULES = {
  adventure: { stay: 25, food: 20, transport: 20, activities: 25, shopping: 10 },
  relaxation: { stay: 35, food: 25, transport: 15, activities: 15, shopping: 10 },
  family: { stay: 30, food: 25, transport: 20, activities: 15, shopping: 10 },
  romantic: { stay: 32, food: 24, transport: 14, activities: 20, shopping: 10 },
  cultural: { stay: 28, food: 22, transport: 18, activities: 22, shopping: 10 },
  business: { stay: 34, food: 22, transport: 24, activities: 10, shopping: 10 }
};

const BUDGET_LABELS = {
  stay: "Accommodation",
  food: "Food",
  transport: "Transport",
  activities: "Activities",
  shopping: "Shopping & Misc"
};

const DESTINATION_DETAILS = {
  goa: {
    overview: "Goa is ideal for beaches, nightlife, Portuguese heritage, and casual coastal food experiences.",
    bestTime: "November to February",
    famousFor: "Beaches, nightlife, forts, water sports",
    places: [
      { name: "Baga Beach", type: "Beach", description: "Popular for water sports, beach shacks, and lively evenings.", idealDuration: "2-3 hours" },
      { name: "Fort Aguada", type: "Heritage", description: "17th-century Portuguese fort with sea views and historical architecture.", idealDuration: "1-2 hours" },
      { name: "Basilica of Bom Jesus", type: "Church", description: "UNESCO-listed church known for Baroque architecture and history.", idealDuration: "1 hour" }
    ]
  },
  manali: {
    overview: "Manali offers mountain views, pine forests, adventure activities, and cool weather escapes.",
    bestTime: "March to June, October to February",
    famousFor: "Hills, snow activities, valleys, cafes",
    places: [
      { name: "Solang Valley", type: "Adventure", description: "Famous for paragliding, ropeway, skiing (seasonal), and valley views.", idealDuration: "3-4 hours" },
      { name: "Hadimba Temple", type: "Temple", description: "Wooden pagoda-style temple surrounded by cedar forests.", idealDuration: "1 hour" },
      { name: "Old Manali", type: "Town Area", description: "Laid-back area with local cafes, shopping, and riverside walks.", idealDuration: "2-3 hours" }
    ]
  },
  jaipur: {
    overview: "Jaipur blends royal architecture, colorful bazaars, and rich Rajasthani cultural experiences.",
    bestTime: "October to March",
    famousFor: "Forts, palaces, handicrafts, cuisine",
    places: [
      { name: "Amber Fort", type: "Fort", description: "Massive hilltop fort with courtyards, mirror work, and city views.", idealDuration: "2-3 hours" },
      { name: "City Palace", type: "Palace", description: "Royal complex with museums, gateways, and Jaipur heritage collections.", idealDuration: "1.5-2 hours" },
      { name: "Hawa Mahal", type: "Landmark", description: "Iconic pink sandstone facade built with many windows for airflow.", idealDuration: "45-60 minutes" }
    ]
  },
  kerala: {
    overview: "Kerala is known for backwaters, greenery, wellness retreats, and coastal cuisine.",
    bestTime: "September to March",
    famousFor: "Backwaters, beaches, Ayurveda, tea gardens",
    places: [
      { name: "Alleppey Backwaters", type: "Nature", description: "Scenic canals and houseboat experiences through coconut-lined waters.", idealDuration: "Half day" },
      { name: "Munnar Tea Gardens", type: "Hills", description: "Rolling tea plantations with viewpoints and cool climate.", idealDuration: "Half day" },
      { name: "Kovalam Beach", type: "Beach", description: "Relaxed beach destination ideal for sunset views and leisure time.", idealDuration: "2-3 hours" }
    ]
  },
  bangkok: {
    overview: "Bangkok combines grand temples, vibrant markets, modern malls, and rich street-food culture.",
    bestTime: "November to February",
    famousFor: "Temples, street food, markets, nightlife",
    places: [
      { name: "Grand Palace", type: "Heritage", description: "Historic royal complex with ornate Thai architecture.", idealDuration: "2-3 hours" },
      { name: "Wat Arun", type: "Temple", description: "Riverside temple known for intricate design and skyline views.", idealDuration: "1-1.5 hours" },
      { name: "Chatuchak Market", type: "Market", description: "Large weekend market for shopping, crafts, and local snacks.", idealDuration: "2-4 hours" }
    ]
  },
  dubai: {
    overview: "Dubai offers modern architecture, luxury shopping, desert experiences, and global dining.",
    bestTime: "November to March",
    famousFor: "Skyscrapers, malls, desert safari, luxury travel",
    places: [
      { name: "Burj Khalifa", type: "Landmark", description: "World-famous tower with observation decks and city panoramas.", idealDuration: "1.5-2 hours" },
      { name: "Dubai Mall", type: "Shopping", description: "Massive mall with entertainment zones, aquarium, and global brands.", idealDuration: "3-5 hours" },
      { name: "Desert Safari Zone", type: "Adventure", description: "Dune bashing, cultural camp experiences, and desert sunset activities.", idealDuration: "Half day" }
    ]
  },

  rishikesh: {
    overview: "Rishikesh blends spirituality, yoga culture, and adventure on the banks of the Ganga.",
    bestTime: "September to April",
    famousFor: "Rafting, yoga retreats, riverfront ghats",
    places: [
      { name: "Lakshman Jhula Area", type: "Landmark", description: "Iconic suspension bridge area with cafes, temples, and river views.", idealDuration: "1.5-2 hours" },
      { name: "Triveni Ghat", type: "Spiritual", description: "Major ghat known for the evening Ganga aarti and devotional ambiance.", idealDuration: "1-2 hours" },
      { name: "Shivpuri", type: "Adventure", description: "Popular stretch for white-water rafting and outdoor camps.", idealDuration: "Half day" }
    ]
  },
  haridwar: {
    overview: "Haridwar is a major spiritual gateway with ghats, temples, and vibrant devotional life.",
    bestTime: "October to March",
    famousFor: "Ganga aarti, pilgrimage, temple circuit",
    places: [
      { name: "Har Ki Pauri", type: "Spiritual", description: "The most iconic ghat for evening aarti and holy dip.", idealDuration: "1-2 hours" },
      { name: "Mansa Devi Temple", type: "Temple", description: "Hilltop temple accessible by ropeway with panoramic city views.", idealDuration: "2 hours" },
      { name: "Chandi Devi Temple", type: "Temple", description: "Important temple site visited by pilgrims throughout the year.", idealDuration: "2 hours" }
    ]
  },
  nainital: {
    overview: "Nainital is a scenic lake town known for leisure holidays and mountain lake views.",
    bestTime: "March to June, October to January",
    famousFor: "Naini Lake, viewpoints, mall road",
    places: [
      { name: "Naini Lake", type: "Lake", description: "Centerpiece lake ideal for boating and evening strolls.", idealDuration: "1.5-2 hours" },
      { name: "Snow View Point", type: "Viewpoint", description: "Offers views of Himalayan peaks via ropeway access.", idealDuration: "1-1.5 hours" },
      { name: "Eco Cave Garden", type: "Family Spot", description: "Series of natural cave experiences and viewpoint trails.", idealDuration: "1-2 hours" }
    ]
  },
  mussoorie: {
    overview: "Mussoorie, the Queen of Hills, offers colonial charm, viewpoints, and pleasant weather.",
    bestTime: "March to June, September to November",
    famousFor: "Mall Road, mountain views, waterfalls",
    places: [
      { name: "Kempty Falls", type: "Waterfall", description: "Classic Mussoorie waterfall attraction with scenic surroundings.", idealDuration: "1.5-2 hours" },
      { name: "Gun Hill", type: "Viewpoint", description: "Popular ropeway point for valley and Himalayan views.", idealDuration: "1 hour" },
      { name: "Camels Back Road", type: "Leisure Walk", description: "Calm walking route known for sunset and ridge views.", idealDuration: "1-2 hours" }
    ]
  },
  dehradun: {
    overview: "Dehradun combines urban comfort with nearby caves, monasteries, and green valley drives.",
    bestTime: "October to April",
    famousFor: "Caves, monasteries, gateway to hills",
    places: [
      { name: "Robbers Cave", type: "Nature", description: "Unique river cave formation ideal for short exploration.", idealDuration: "1.5-2 hours" },
      { name: "Sahastradhara", type: "Nature", description: "Sulphur spring and hillside attraction for family outings.", idealDuration: "1-2 hours" },
      { name: "Mindrolling Monastery", type: "Cultural", description: "Large Buddhist monastery complex with peaceful grounds.", idealDuration: "1-1.5 hours" }
    ]
  },
  auli: {
    overview: "Auli is a high-altitude destination famous for skiing slopes and panoramic Himalayan vistas.",
    bestTime: "December to March for snow, April to June for meadows",
    famousFor: "Skiing, cable car, snow landscapes",
    places: [
      { name: "Auli Ski Slopes", type: "Adventure", description: "Well-known ski and snow activity zone in winter.", idealDuration: "Half day" },
      { name: "Auli Ropeway", type: "Scenic Ride", description: "Long ropeway route connecting Joshimath and Auli.", idealDuration: "1-1.5 hours" },
      { name: "Gurso Bugyal", type: "Meadow Trek", description: "Beautiful meadow trek route with mountain panoramas.", idealDuration: "Half day" }
    ]
  },
  jim_corbett: {
    overview: "Jim Corbett region is ideal for wildlife, forest stays, and river-edge nature experiences.",
    bestTime: "November to June",
    famousFor: "Tiger reserve, jungle safari, birding",
    places: [
      { name: "Dhikala Zone", type: "Wildlife", description: "Core safari zone known for rich wildlife sightings.", idealDuration: "Half day" },
      { name: "Bijrani Zone", type: "Wildlife", description: "Popular safari zone with diverse flora and fauna.", idealDuration: "Half day" },
      { name: "Corbett Museum", type: "Museum", description: "Heritage site that showcases the history of Jim Corbett.", idealDuration: "45-60 minutes" }
    ]
  },
  kedarnath: {
    overview: "Kedarnath is one of the most revered Himalayan pilgrimage destinations with dramatic mountain scenery.",
    bestTime: "May to June, September to October",
    famousFor: "Jyotirlinga temple, trek pilgrimage",
    places: [
      { name: "Kedarnath Temple", type: "Pilgrimage", description: "Sacred temple set amidst the Garhwal Himalayan range.", idealDuration: "2-3 hours" },
      { name: "Bhairavnath Temple", type: "Temple", description: "Hilltop temple near Kedarnath with panoramic views.", idealDuration: "1 hour" },
      { name: "Vasuki Tal Route", type: "Trek", description: "Advanced trekking route for high-altitude lake views.", idealDuration: "Half day to full day" }
    ]
  },
  badrinath: {
    overview: "Badrinath is a key Char Dham destination combining spirituality with Himalayan valley views.",
    bestTime: "May to June, September to October",
    famousFor: "Badrinath temple, Mana village, alpine scenery",
    places: [
      { name: "Badrinath Temple", type: "Pilgrimage", description: "Historic temple dedicated to Lord Vishnu.", idealDuration: "1.5-2 hours" },
      { name: "Mana Village", type: "Cultural", description: "Last Indian village near the Indo-Tibet border with mythological significance.", idealDuration: "2 hours" },
      { name: "Tapt Kund", type: "Hot Spring", description: "Natural hot spring near temple complex frequented by pilgrims.", idealDuration: "30-45 minutes" }
    ]
  },
  chopta: {
    overview: "Chopta is a serene meadow destination and base for Tungnath and Chandrashila trekking.",
    bestTime: "March to June, September to November",
    famousFor: "Meadows, trekking, snow views",
    places: [
      { name: "Tungnath Temple", type: "Trek + Temple", description: "Highest Shiva temple reached through a scenic trek route.", idealDuration: "Half day" },
      { name: "Chandrashila Summit", type: "Viewpoint", description: "Panoramic summit with dramatic Himalayan 360-degree views.", idealDuration: "Half day" },
      { name: "Deoria Tal (Nearby)", type: "Lake", description: "Picturesque lake known for reflection views of snow peaks.", idealDuration: "2-3 hours" }
    ]
  },
  almora: {
    overview: "Almora is a heritage Kumaoni hill town with cultural lanes, temples, and ridge viewpoints.",
    bestTime: "March to June, September to November",
    famousFor: "Kumaoni culture, ridge views, temples",
    places: [
      { name: "Kasar Devi", type: "Spiritual", description: "Peaceful hilltop temple area known for meditation and views.", idealDuration: "1-1.5 hours" },
      { name: "Bright End Corner", type: "Viewpoint", description: "Famous sunrise and sunset point in Almora.", idealDuration: "1 hour" },
      { name: "Nanda Devi Temple", type: "Temple", description: "Historic temple in the heart of Almora town.", idealDuration: "45-60 minutes" }
    ]
  }
};

const DEFAULT_FLEET = [
  {
    id: "cab_001",
    type: "Cab",
    vehicleName: "Toyota Innova Crysta",
    seats: 6,
    ownerName: "Ravi Transport",
    driverName: "Mahesh Rawat",
    vehicleNo: "UK07AB1245",
    licenseNo: "DL-TR-88-1122",
    ownerEmail: "owner1@fleet.local",
    ratePerDay: 4800,
    location: "Dehradun",
    mapLabel: "Dehradun Hub",
    availability: "available",
    photoDataUrl: ""
  },
  {
    id: "car_101",
    type: "Car",
    vehicleName: "Swift Dzire",
    seats: 4,
    ownerName: "HillDrive Mobility",
    driverName: "Suresh Nautiyal",
    vehicleNo: "UK14CD9384",
    licenseNo: "DL-TR-11-2091",
    ownerEmail: "owner2@fleet.local",
    ratePerDay: 2800,
    location: "Rishikesh",
    mapLabel: "Rishikesh Stand",
    availability: "available",
    photoDataUrl: ""
  },
  {
    id: "bus_201",
    type: "Bus",
    vehicleName: "Tempo Traveller 17 Seater",
    seats: 17,
    ownerName: "Mountain Routes",
    driverName: "Imran Khan",
    vehicleNo: "UK08EF5501",
    licenseNo: "DL-TR-45-9980",
    ownerEmail: "owner3@fleet.local",
    ratePerDay: 9200,
    location: "Haridwar",
    mapLabel: "Haridwar Fleet Yard",
    availability: "available",
    photoDataUrl: ""
  }
];

const DAY_TASKS_TEMPLATE = [
  "Pickup traveller from agreed point",
  "Visit planned attractions",
  "Drop at stay/hotel",
  "Share end-of-day completion note"
];

const PLACE_COORDS = {
  dehradun: [30.3165, 78.0322],
  rishikesh: [30.0869, 78.2676],
  haridwar: [29.9457, 78.1642],
  nainital: [29.3919, 79.4542],
  mussoorie: [30.4598, 78.0644],
  auli: [30.5286, 79.5646],
  goa: [15.2993, 74.124],
  delhi: [28.6139, 77.209],
  jaipur: [26.9124, 75.7873],
  manali: [32.2432, 77.1892],
  dubai: [25.2048, 55.2708],
  bangkok: [13.7563, 100.5018]
};
