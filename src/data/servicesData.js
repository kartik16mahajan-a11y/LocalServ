// Centralized mock data for LocalServ Marketplace
// Designed with clear structure for university project demonstration

export const CITIES = [
  { id: 'mum', name: 'Mumbai', area: 'Bandra / Andheri' },
  { id: 'del', name: 'Delhi NCR', area: 'Connaught Place / Gurgaon' },
  { id: 'blr', name: 'Bengaluru', area: 'Koramangala / Indiranagar' },
  { id: 'pun', name: 'Pune', area: 'Kothrud / Viman Nagar' },
  { id: 'hyd', name: 'Hyderabad', area: 'Hitec City / Jubilee Hills' },
];

export const CATEGORY_FILTERS = [
  { id: 'all', label: 'All Services (25)' },
  { id: 'repairs', label: 'Home Repair & Maintenance' },
  { id: 'cleaning', label: 'Cleaning & Housekeeping' },
  { id: 'food', label: 'Cooking & Food' },
  { id: 'tech', label: 'Tech & Gadgets' },
  { id: 'personal', label: 'Personal & Care' },
  { id: 'transport', label: 'Transport & Logistics' },
];

export const SERVICES_DATA = [
  {
    "id": "electrician",
    "title": "Electrician",
    "icon": "⚡",
    "image": "/images/services/electrician.jpg",
    "categoryLabel": "Home Repair",
    "filterGroup": "repairs",
    "tagline": "Wiring, switches, fuse repair & electrical installations",
    "startingPrice": 249,
    "priceUnit": "visit",
    "rating": 4.9,
    "reviewsCount": 1420,
    "eta": "30 mins",
    "popular": true,
    "badges": [
      "Certified",
      "Tools Included"
    ],
    "description": "Expert licensed electricians for quick fuse fixes, appliance installations, rewiring, and surge protection."
  },
  {
    "id": "plumber",
    "title": "Plumber",
    "icon": "🚰",
    "image": "/images/services/plumber.jpg",
    "categoryLabel": "Home Repair",
    "filterGroup": "repairs",
    "tagline": "Leak detection, pipe repairs, tap fixes & bath fitting",
    "startingPrice": 299,
    "priceUnit": "service",
    "rating": 4.8,
    "reviewsCount": 1180,
    "eta": "35 mins",
    "popular": true,
    "badges": [
      "Equipped",
      "Warranty Cover"
    ],
    "description": "Skilled plumbers for emergency leakage resolution, drain cleaning, tap installations, and bathroom fittings."
  },
  {
    "id": "carpenter",
    "title": "Carpenter",
    "icon": "🛠",
    "image": "/images/services/carpenter.jpg",
    "categoryLabel": "Home Repair",
    "filterGroup": "repairs",
    "tagline": "Furniture repair, custom woodwork, locks & fittings",
    "startingPrice": 349,
    "priceUnit": "job",
    "rating": 4.7,
    "reviewsCount": 890,
    "eta": "45 mins",
    "popular": false,
    "badges": [
      "Craftsman",
      "Precision Work"
    ],
    "description": "Experienced woodworkers and carpenters for bespoke furniture repair, hinges, wardrobe fixes, and doors."
  },
  {
    "id": "painter",
    "title": "Painter",
    "icon": "🎨",
    "image": "/images/services/painter.jpg",
    "categoryLabel": "Home Repair",
    "filterGroup": "repairs",
    "tagline": "Full home painting, accent walls, waterproofing & touch-ups",
    "startingPrice": 799,
    "priceUnit": "room",
    "rating": 4.9,
    "reviewsCount": 650,
    "eta": "Same Day",
    "popular": false,
    "badges": [
      "Premium Finish",
      "Clean Cleanup"
    ],
    "description": "Professional wall and exterior painting specialists with dust-free sanding and branded paints."
  },
  {
    "id": "house-cleaning",
    "title": "House Cleaning",
    "icon": "🧹",
    "image": "/images/services/house-cleaning.jpg",
    "categoryLabel": "Cleaning",
    "filterGroup": "cleaning",
    "tagline": "Deep home cleaning, bathroom scrubbing & kitchen sanitization",
    "startingPrice": 599,
    "priceUnit": "session",
    "rating": 4.9,
    "reviewsCount": 2340,
    "eta": "40 mins",
    "popular": true,
    "badges": [
      "Hospital Grade Chem",
      "Top Rated"
    ],
    "description": "Thorough deep cleaning and disinfection for apartments, villas, kitchens, and restrooms by trained staff."
  },
  {
    "id": "home-chef",
    "title": "Home Chef",
    "icon": "👨‍🍳",
    "image": "/images/services/home-chef.jpg",
    "categoryLabel": "Food & Chef",
    "filterGroup": "food",
    "tagline": "Gourmet home-cooked meals, party catering & diet plans",
    "startingPrice": 499,
    "priceUnit": "meal prep",
    "rating": 4.9,
    "reviewsCount": 780,
    "eta": "Scheduled",
    "popular": true,
    "badges": [
      "Hygiene Certified",
      "Custom Menu"
    ],
    "description": "Verified private chefs and culinary experts preparing fresh, delicious meals customized to your dietary needs."
  },
  {
    "id": "tiffin-service",
    "title": "Tiffin Service",
    "icon": "🍱",
    "image": "/images/services/tiffin-service.jpg",
    "categoryLabel": "Food & Chef",
    "filterGroup": "food",
    "tagline": "Fresh daily homemade lunch & dinner boxes delivered hot",
    "startingPrice": 120,
    "priceUnit": "meal",
    "rating": 4.8,
    "reviewsCount": 1950,
    "eta": "Daily Schedule",
    "popular": false,
    "badges": [
      "Pure & Hygienic",
      "Flexible Plans"
    ],
    "description": "Nutritious, authentic home-style meal subscription delivered punctually to your doorstep or workplace."
  },
  {
    "id": "laundry",
    "title": "Laundry & Dry Clean",
    "icon": "🧺",
    "image": "/images/services/laundry.jpg",
    "categoryLabel": "Cleaning",
    "filterGroup": "cleaning",
    "tagline": "Wash & fold, steam pressing & premium dry cleaning",
    "startingPrice": 199,
    "priceUnit": "load",
    "rating": 4.7,
    "reviewsCount": 920,
    "eta": "Pickup in 1h",
    "popular": false,
    "badges": [
      "Fabric Care",
      "Doorstep Pickup"
    ],
    "description": "Express fabric care, garment sanitization, delicates wash, and crisp steam ironing with swift doorstep delivery."
  },
  {
    "id": "gardener",
    "title": "Gardener",
    "icon": "🌿",
    "image": "/images/services/gardener.jpg",
    "categoryLabel": "Cleaning",
    "filterGroup": "cleaning",
    "tagline": "Lawn mowing, plant care, trimming & balcony garden setup",
    "startingPrice": 399,
    "priceUnit": "visit",
    "rating": 4.8,
    "reviewsCount": 510,
    "eta": "Same Day",
    "popular": false,
    "badges": [
      "Green Thumb",
      "Organic Care"
    ],
    "description": "Passionate horticulturists and garden specialists for weeding, pruning, potting, and landscape maintenance."
  },
  {
    "id": "tutor",
    "title": "Academic Tutor",
    "icon": "📚",
    "image": "/images/services/tutor.jpg",
    "categoryLabel": "Personal Care",
    "filterGroup": "personal",
    "tagline": "1-on-1 home & online tuition for school, college & exams",
    "startingPrice": 450,
    "priceUnit": "hour",
    "rating": 4.9,
    "reviewsCount": 1120,
    "eta": "On Schedule",
    "popular": true,
    "badges": [
      "Verified Degree",
      "Free Demo"
    ],
    "description": "Qualified subject tutors for STEM, languages, board exam preparation, coding, and academic excellence."
  },
  {
    "id": "computer-repair",
    "title": "Computer Repair",
    "icon": "💻",
    "image": "/images/services/computer-repair.jpg",
    "categoryLabel": "Tech & IT",
    "filterGroup": "tech",
    "tagline": "Laptop diagnostics, screen replacement, OS install & speedup",
    "startingPrice": 349,
    "priceUnit": "diagnostic",
    "rating": 4.8,
    "reviewsCount": 1340,
    "eta": "45 mins",
    "popular": true,
    "badges": [
      "OEM Parts",
      "Data Safe"
    ],
    "description": "Certified IT technicians for hardware fixes, slow PC tuning, malware removal, and motherboard servicing."
  },
  {
    "id": "mobile-repair",
    "title": "Mobile Repair",
    "icon": "📱",
    "image": "/images/services/mobile-repair.jpg",
    "categoryLabel": "Tech & IT",
    "filterGroup": "tech",
    "tagline": "Doorstep screen replacement, battery swap & camera fixes",
    "startingPrice": 299,
    "priceUnit": "service",
    "rating": 4.8,
    "reviewsCount": 1670,
    "eta": "30 mins",
    "popular": true,
    "badges": [
      "Doorstep Fix",
      "6-Mo Warranty"
    ],
    "description": "On-site smartphone repair for all major brands (Apple, Samsung, OnePlus, Xiaomi) with genuine parts."
  },
  {
    "id": "driver",
    "title": "Private Driver",
    "icon": "🚗",
    "image": "/images/services/driver.jpg",
    "categoryLabel": "Transport",
    "filterGroup": "transport",
    "tagline": "Verified chauffeur for city commute, outstation & events",
    "startingPrice": 399,
    "priceUnit": "4 hours",
    "rating": 4.9,
    "reviewsCount": 980,
    "eta": "30 mins",
    "popular": false,
    "badges": [
      "License Checked",
      "Punctual"
    ],
    "description": "Professional, uniformed drivers with clean records for manual & automatic vehicles on hourly or daily basis."
  },
  {
    "id": "movers-packers",
    "title": "Movers & Packers",
    "icon": "🚚",
    "image": "/images/services/movers-packers.jpg",
    "categoryLabel": "Transport",
    "filterGroup": "transport",
    "tagline": "Safe house shifting, bubble wrapping & intercity moving",
    "startingPrice": 1999,
    "priceUnit": "move",
    "rating": 4.8,
    "reviewsCount": 840,
    "eta": "Book Ahead",
    "popular": true,
    "badges": [
      "Transit Insured",
      "Heavy Lift Crew"
    ],
    "description": "End-to-end relocation experts with high-grade multi-layer packaging, loading vehicles, and careful unboxing."
  },
  {
    "id": "babysitter",
    "title": "Babysitter & Nanny",
    "icon": "👶",
    "image": "/images/services/babysitter.jpg",
    "categoryLabel": "Personal Care",
    "filterGroup": "personal",
    "tagline": "Vetted child care, infant supervision & engaging activities",
    "startingPrice": 250,
    "priceUnit": "hour",
    "rating": 4.9,
    "reviewsCount": 620,
    "eta": "Scheduled",
    "popular": false,
    "badges": [
      "Background Checked",
      "CPR Trained"
    ],
    "description": "Trustworthy, compassionate babysitters and certified child-care aides for dependable family peace of mind."
  },
  {
    "id": "pet-care",
    "title": "Pet Care & Walking",
    "icon": "🐶",
    "image": "/images/services/pet-care.jpg",
    "categoryLabel": "Personal Care",
    "filterGroup": "personal",
    "tagline": "Dog walking, pet grooming, sitting & vet assistance",
    "startingPrice": 199,
    "priceUnit": "walk",
    "rating": 4.9,
    "reviewsCount": 890,
    "eta": "45 mins",
    "popular": false,
    "badges": [
      "Animal Lovers",
      "GPS Tracked Walk"
    ],
    "description": "Dedicated pet sitters and professional groomers providing loving attention, exercise, and care for furry companions."
  },
  {
    "id": "makeup-artist",
    "title": "Makeup Artist",
    "icon": "💄",
    "image": "/images/services/makeup-artist.jpg",
    "categoryLabel": "Personal Care",
    "filterGroup": "personal",
    "tagline": "Bridal makeup, party styling, hair design & skin prep",
    "startingPrice": 899,
    "priceUnit": "makeover",
    "rating": 4.9,
    "reviewsCount": 730,
    "eta": "On Booking",
    "popular": true,
    "badges": [
      "Luxury Cosmetics",
      "Portfolio Verified"
    ],
    "description": "Certified aesthetic artists using top global brands (MAC, Huda, Sephora) for stunning occasion styling."
  },
  {
    "id": "photographer",
    "title": "Photographer",
    "icon": "📸",
    "image": "/images/services/photographer.jpg",
    "categoryLabel": "Personal Care",
    "filterGroup": "personal",
    "tagline": "Event photography, portraits, pre-wedding & product shoots",
    "startingPrice": 1499,
    "priceUnit": "session",
    "rating": 4.8,
    "reviewsCount": 460,
    "eta": "Scheduled",
    "popular": false,
    "badges": [
      "4K Equipment",
      "Raw + Edited"
    ],
    "description": "Creative visual storytellers equipped with high-end cameras, lighting setups, and prompt color-graded deliverables."
  },
  {
    "id": "tailor",
    "title": "Doorstep Tailor",
    "icon": "🧵",
    "image": "/images/services/tailor.jpg",
    "categoryLabel": "Personal Care",
    "filterGroup": "personal",
    "tagline": "Custom stitching, dress alterations & doorstep measurements",
    "startingPrice": 249,
    "priceUnit": "garment",
    "rating": 4.7,
    "reviewsCount": 580,
    "eta": "Home Visit",
    "popular": false,
    "badges": [
      "Perfect Fit Guarantee",
      "Fast Return"
    ],
    "description": "Master tailors who take measurements at your convenience, craft custom fits, and deliver neatly finished apparel."
  },
  {
    "id": "ac-repair",
    "title": "AC Repair",
    "icon": "🔧",
    "image": "/images/services/ac-repair.jpg",
    "categoryLabel": "Home Repair",
    "filterGroup": "repairs",
    "tagline": "Split & window AC servicing, jet cleaning, gas refill & cooling fix",
    "startingPrice": 399,
    "priceUnit": "appliance",
    "rating": 4.9,
    "reviewsCount": 2890,
    "eta": "30 mins",
    "popular": true,
    "badges": [
      "90-Day Guarantee",
      "Original Spares"
    ],
    "description": "Master HVAC technicians for split and window AC jet cleaning, gas charging, PCB fixes, and cooling restoration."
  },
  {
    "id": "pest-control",
    "title": "Pest Control",
    "icon": "🪲",
    "image": "/images/services/pest-control.jpg",
    "categoryLabel": "Cleaning",
    "filterGroup": "cleaning",
    "tagline": "Odorless cockroach, termite, ant & mosquito treatment",
    "startingPrice": 699,
    "priceUnit": "visit",
    "rating": 4.8,
    "reviewsCount": 1040,
    "eta": "Same Day",
    "popular": false,
    "badges": [
      "Child & Pet Safe",
      "6-Mo Protection"
    ],
    "description": "Government-approved odorless gel and spray pest eradication for kitchens, bedrooms, and outdoor spaces."
  },
  {
    "id": "sofa-carpet-clean",
    "title": "Sofa & Carpet Care",
    "icon": "🛋️",
    "image": "/images/services/sofa-carpet-clean.jpg",
    "categoryLabel": "Cleaning",
    "filterGroup": "cleaning",
    "tagline": "Foam shampooing, stain removal, vacuuming & sanitization",
    "startingPrice": 499,
    "priceUnit": "set",
    "rating": 4.9,
    "reviewsCount": 870,
    "eta": "45 mins",
    "popular": false,
    "badges": [
      "Quick Dry",
      "Allergen Free"
    ],
    "description": "Deep extraction upholstery shampooing and dry-foam restoration for fabric sofas, mattresses, and rugs."
  },
  {
    "id": "car-wash",
    "title": "Doorstep Car Wash",
    "icon": "🚘",
    "image": "/images/services/car-wash.jpg",
    "categoryLabel": "Transport",
    "filterGroup": "transport",
    "tagline": "Waterless foam wash, interior vacuuming & wax polish",
    "startingPrice": 399,
    "priceUnit": "wash",
    "rating": 4.8,
    "reviewsCount": 740,
    "eta": "40 mins",
    "popular": false,
    "badges": [
      "Eco Foam",
      "Microfiber Care"
    ],
    "description": "Mobile car detailing team offering high-pressure rinse, dashboard dressing, and ceramic spray protection at your parking spot."
  },
  {
    "id": "cctv-smart-lock",
    "title": "CCTV & Smart Lock Setup",
    "icon": "📹",
    "image": "/images/services/cctv-smart-lock.jpg",
    "categoryLabel": "Tech & IT",
    "filterGroup": "tech",
    "tagline": "Wi-Fi camera mounting, smart door locks & mobile app pairing",
    "startingPrice": 799,
    "priceUnit": "setup",
    "rating": 4.9,
    "reviewsCount": 615,
    "eta": "Same Day",
    "popular": false,
    "badges": [
      "Security Certified",
      "App Setup"
    ],
    "description": "Precision installation and mobile cloud configuration for home CCTV cameras, video doorbells, and biometric locks."
  },
  {
    "id": "appliance-repair",
    "title": "Appliance Repair",
    "icon": "🔌",
    "image": "/images/services/appliance-repair.jpg",
    "categoryLabel": "Home Repair",
    "filterGroup": "repairs",
    "tagline": "Refrigerator, washing machine, microwave & geyser repair",
    "startingPrice": 349,
    "priceUnit": "appliance",
    "rating": 4.8,
    "reviewsCount": 1540,
    "eta": "40 mins",
    "popular": false,
    "badges": [
      "90-Day Warranty",
      "Genuine Spares"
    ],
    "description": "Trained technicians for refrigerator cooling issues, washing machine drum/motor fixes, microwave, and geyser servicing."
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Select Professional Service',
    desc: 'Browse from 20+ specialized service categories and enter your locality for immediate availability.',
    icon: '🔍'
  },
  {
    step: '02',
    title: 'Get Matched with Verified Specialist',
    desc: 'Choose from certified, background-checked specialists with transparent fixed rates and real ratings.',
    icon: '🤝'
  },
  {
    step: '03',
    title: 'Express Arrival & Safe Payment',
    desc: 'Your specialist arrives on time with complete equipment. Pay securely only after 100% satisfactory completion.',
    icon: '🛡️'
  }
];

export const WHY_CHOOSE_US = [
  {
    icon: '🛡️',
    title: '100% Background-Checked Specialists',
    desc: 'Every service professional undergoes police verification, identity check, and practical trade skill assessment.'
  },
  {
    icon: '💳',
    title: 'Transparent Upfront Pricing',
    desc: 'No hidden charges or surprise hourly surge. You receive fixed quotes and itemized invoices for every task.'
  },
  {
    icon: '⏱️',
    title: '30-45 Min Express Dispatch',
    desc: 'Need an electrician or plumber right now? Our geo-dispatch connects you with the nearest active specialist.'
  },
  {
    icon: '🔒',
    title: 'LocalServ Damage Protection',
    desc: 'Enjoy complete peace of mind with our ₹10,000 complimentary insurance cover on all booked services.'
  },
  {
    icon: '💬',
    title: '24/7 Dedicated Support',
    desc: 'Our customer care desk is always active to coordinate, reschedule, or address any concerns smoothly.'
  },
  {
    icon: '🔁',
    title: 'Re-work Satisfaction Guarantee',
    desc: 'If a service does not meet your quality expectations, we will send another senior specialist to fix it free of charge.'
  }
];

// Time slots offered while booking / rescheduling
export const TIME_SLOTS = [
  '08:00 AM - 10:00 AM',
  '10:00 AM - 12:00 PM',
  '12:00 PM - 02:00 PM',
  '02:00 PM - 04:00 PM',
  '04:00 PM - 06:00 PM',
  '06:00 PM - 08:00 PM',
];

// Membership plans (monthly / yearly prices in INR)
export const PLANS = [
  {
    id: 'basic',
    name: 'LocalServ Standard',
    monthly: 0,
    yearly: 0,
    description: 'Essential access to 20+ verified home and personal service professionals.',
    features: [
      'Access to all 20+ service categories',
      'Standard booking & verified dispatch',
      'Transparent upfront fixed pricing',
      'Standard customer support',
    ],
  },
  {
    id: 'plus',
    name: 'LocalServ Premium Pass',
    monthly: 299,
    yearly: 2499,
    popular: true,
    description: 'Maximum savings, zero inspection fees, and priority pro allocation for families.',
    features: [
      '15% flat discount on all 20 categories',
      'Priority express dispatch (under 25 mins)',
      'Zero inspection & visit charges',
      '₹25,000 complimentary damage cover',
      '24/7 VIP priority support hotline',
      'Free unlimited booking rescheduling',
    ],
  },
  {
    id: 'business',
    name: 'LocalServ Enterprise / Villa',
    monthly: 799,
    yearly: 7999,
    description: 'For large residences, offices, villas, and commercial property maintenance.',
    features: [
      'Dedicated relationship manager',
      'Monthly routine electrical & plumbing audit',
      '2 free deep cleaning sessions per year',
      '20% discount on all on-demand repairs',
      'Itemized business GST invoices',
      '₹50,000 extended damage insurance',
    ],
  },
];

// Bundled combos. serviceId decides which provider type receives the request.
export const COMBOS = [
  { id: 'combo-1', serviceId: 'house-cleaning', icon: '🏡', title: 'Home Care Elite Combo', desc: 'Deep House Cleaning + AC Servicing + Plumbing Inspection', originalPrice: 1697, bundlePrice: 1299, save: 'Save 25%' },
  { id: 'combo-2', serviceId: 'movers-packers', icon: '🚚', title: 'New Home Shifting Setup', desc: 'Movers & Packers + Electrician Fitting + Wall Touchup Painter', originalPrice: 3597, bundlePrice: 2799, save: 'Save 22%' },
  { id: 'combo-3', serviceId: 'computer-repair', icon: '💻', title: 'Smart Gadget & IT Care', desc: 'Laptop Servicing + Mobile Screen Diagnostic + Wi-Fi Tuning', originalPrice: 1197, bundlePrice: 899, save: 'Save 25%' },
  { id: 'combo-4', serviceId: 'home-chef', icon: '👨‍🍳', title: 'Family Wellness & Chef', desc: 'Home Chef Weekly Plan + Deep Kitchen Sanitization', originalPrice: 1498, bundlePrice: 1150, save: 'Save 23%' },
];
