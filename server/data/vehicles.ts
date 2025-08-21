// Updated vehicles data with correct schema structure and pricing from TIGON Golf Carts pricing sheet

// DENAGO Electric Vehicles
export const denagoVehicles = [
  {
    id: "denago-ev-city",
    name: "DENAGO EV CITY",
    brand: "DENAGO",
    category: "Street Legal",
    price: 15000,
    description: "The DENAGO EV CITY is perfect for urban adventures with street-legal capabilities and premium features.",
    images: ["/attached_assets/DENAGONEVCITY_1751893047472_1753135231313.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 2,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "500 lbs"
    },
    features: ["Street Legal", "LED Lights", "Premium Sound", "Weather Protection"],
    inStock: true,
    isNew: true
  },
  {
    id: "denago-ev-nomad",
    name: "DENAGO EV NOMAD",
    brand: "DENAGO",
    category: "Off-Road",
    price: 8495,
    description: "Built for adventure with rugged off-road capabilities and reliable performance.",
    images: ["/attached_assets/DENAGONEVNOMAD_1751893047472_1753135231313.jpg"],
    specifications: {
      topSpeed: "20 mph",
      range: "35 miles",
      seatingCapacity: 2,
      batteryType: "48V Lithium",
      chargingTime: "4-6 hours",
      payload: "400 lbs"
    },
    features: ["All-Terrain Tires", "LED Lighting", "Storage Compartment", "Durable Frame"],
    inStock: true,
    isNew: true
  },
  {
    id: "denago-ev-nomad-xl",
    name: "DENAGO EV NOMAD XL",
    brand: "DENAGO",
    category: "Off-Road",
    price: 8495,
    description: "Extended version with 4-seater capacity for family adventures.",
    images: ["/attached_assets/DENAGONEVNOMADXL_1751893047472_1753135231313.jpg"],
    specifications: {
      topSpeed: "20 mph",
      range: "35 miles",
      seatingCapacity: 4,
      batteryType: "48V Lithium",
      chargingTime: "4-6 hours",
      payload: "600 lbs"
    },
    features: ["Extended Seating", "All-Terrain Tires", "LED Package", "Cargo Space"],
    inStock: true,
    isNew: true
  },
  {
    id: "denago-ev-rover-xl",
    name: "DENAGO EV ROVER XL",
    brand: "DENAGO",
    category: "Utility",
    price: 9995,
    description: "Heavy-duty utility vehicle perfect for work applications.",
    images: ["/attached_assets/DENAGONEVROVERXL_1751893047473_1753135231313.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 2,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["Heavy Duty Suspension", "Cargo Bed", "All-Terrain Package", "Work Ready"],
    inStock: true,
    isNew: true
  },
  {
    id: "denago-ev-rover-xl6",
    name: "DENAGO EV ROVER XL6",
    brand: "DENAGO",
    category: "Utility",
    price: 11995,
    description: "6-passenger utility vehicle for large group transportation.",
    images: ["/attached_assets/DENAGONEVROVERXL6_1751893047473_1753135231313.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "1000 lbs"
    },
    features: ["6-Passenger Seating", "Heavy Duty Frame", "Extended Range", "Premium Package"],
    inStock: true,
    isNew: true
  },
  {
    id: "denago-ev-rover-xxl",
    name: "DENAGO EV ROVER XXL",
    brand: "DENAGO",
    category: "Commercial",
    price: 11995,
    description: "Commercial-grade vehicle for demanding professional applications.",
    images: ["/attached_assets/DENAGONEVROVERXXL_1751893047473_1753135231313.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "45 miles",
      seatingCapacity: 2,
      batteryType: "96V Lithium",
      chargingTime: "8-10 hours",
      payload: "1200 lbs"
    },
    features: ["Commercial Grade", "Extended Range", "Heavy Payload", "Professional Package"],
    inStock: true,
    isNew: true
  }
];

// EVOLUTION Electric Vehicles - All 31 Models
export const evolutionVehicles = [
  // Carrier Series (2 models)
  {
    id: "evolution-carrier-6-plus",
    name: "EVOLUTION CARRIER 6 PLUS",
    brand: "EVOLUTION",
    category: "Utility",
    price: 9595,
    description: "6-passenger utility vehicle perfect for commercial transportation needs.",
    images: ["/attached_assets/EVOLUTIONCARRIER6PLUS_1751893115778_1753135231314.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["6-Passenger Transport", "Utility Package", "Extended Range", "Commercial Ready"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-carrier-8-plus",
    name: "EVOLUTION CARRIER 8 PLUS",
    brand: "EVOLUTION",
    category: "Utility",
    price: 11995,
    description: "8-passenger utility vehicle for maximum group transportation capacity.",
    images: ["/attached_assets/EVOLUTIONCARRIER8PLUS_1751893115779_1753135231314.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "30 miles",
      seatingCapacity: 8,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "1000 lbs"
    },
    features: ["8-Passenger Transport", "Extended Chassis", "Heavy Duty", "Commercial Grade"],
    inStock: true,
    isNew: true
  },
  // Classic Series (4 models)
  {
    id: "evolution-classic-2-plus",
    name: "EVOLUTION CLASSIC 2 PLUS",
    brand: "EVOLUTION",
    category: "Classic",
    price: 6695,
    description: "Classic 2-passenger golf cart with timeless design and modern reliability.",
    images: ["/attached_assets/EVOLUTIONCLASSIC2PLUS_1751893115779_1753135231314.jpg"],
    specifications: {
      topSpeed: "20 mph",
      range: "30 miles",
      seatingCapacity: 2,
      batteryType: "48V Lithium",
      chargingTime: "4-6 hours",
      payload: "400 lbs"
    },
    features: ["Classic Styling", "2-Passenger", "Value Package", "Reliable Performance"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-classic-2-pro",
    name: "EVOLUTION CLASSIC 2 PRO",
    brand: "EVOLUTION",
    category: "Classic",
    price: 7295,
    description: "Professional grade 2-passenger cart with enhanced features.",
    images: ["/attached_assets/EVOLUTIONCLASSIC2PRO_1751893115779_1753135231314.jpg"],
    specifications: {
      topSpeed: "22 mph",
      range: "35 miles",
      seatingCapacity: 2,
      batteryType: "48V Lithium",
      chargingTime: "4-6 hours",
      payload: "450 lbs"
    },
    features: ["Pro Package", "Enhanced Performance", "Premium Seats", "LED Lighting"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-classic-4-plus",
    name: "EVOLUTION CLASSIC 4 PLUS",
    brand: "EVOLUTION",
    category: "Classic",
    price: 6995,
    description: "Classic design with modern reliability and 4-passenger capacity.",
    images: ["/attached_assets/EVOLUTIONCLASSIC4PLUS_1751893115779_1753135231314.jpg"],
    specifications: {
      topSpeed: "20 mph",
      range: "30 miles",
      seatingCapacity: 4,
      batteryType: "48V Lithium",
      chargingTime: "4-6 hours",
      payload: "500 lbs"
    },
    features: ["Classic Styling", "4-Passenger", "Value Package", "Reliable Performance"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-classic-4-pro",
    name: "EVOLUTION CLASSIC 4 PRO",
    brand: "EVOLUTION",
    category: "Classic",
    price: 7595,
    description: "Professional 4-passenger cart with enhanced features and performance.",
    images: ["/attached_assets/EVOLUTIONCLASSIC4PRO_1751893115780_1753135231314.jpg"],
    specifications: {
      topSpeed: "22 mph",
      range: "35 miles",
      seatingCapacity: 4,
      batteryType: "48V Lithium",
      chargingTime: "4-6 hours",
      payload: "550 lbs"
    },
    features: ["Pro Package", "4-Passenger", "Enhanced Performance", "Premium Features"],
    inStock: true,
    isNew: true
  },
  // D3 Series (2 models)
  {
    id: "evolution-d3-standard",
    name: "EVOLUTION D3 STANDARD",
    brand: "EVOLUTION",
    category: "Standard",
    price: 8995,
    description: "Standard D3 model with reliable performance and modern features.",
    images: ["/attached_assets/EVOLUTIOND6MAXGT4_1751893159004_1753135350620.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "600 lbs"
    },
    features: ["D3 Platform", "Standard Features", "4-Passenger", "Reliable Performance"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d3-lifted",
    name: "EVOLUTION D3 LIFTED",
    brand: "EVOLUTION",
    category: "Off-Road",
    price: 9995,
    description: "Lifted D3 model for off-road adventures and rugged terrain.",
    images: ["/attached_assets/EVOLUTIOND6MAXGT4_1751893159004_1753135350620.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "600 lbs"
    },
    features: ["Lifted Suspension", "Off-Road Tires", "Enhanced Ground Clearance", "Rugged Design"],
    inStock: true,
    isNew: true
  },
  // D5 Maverick Series (7 models)
  {
    id: "evolution-d5-maverick-22",
    name: "EVOLUTION D5 MAVERICK 2+2",
    brand: "EVOLUTION",
    category: "Sport",
    price: 8995,
    description: "Sport-tuned 2+2 seating configuration with enhanced performance.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK2+2_1751893115780_1753135350620.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "550 lbs"
    },
    features: ["2+2 Seating", "Sport Suspension", "Performance Package", "Enhanced Styling"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-22-plus",
    name: "EVOLUTION D5 MAVERICK 2+2 PLUS",
    brand: "EVOLUTION",
    category: "Sport",
    price: 9595,
    description: "Premium 2+2 Maverick with enhanced features and luxury package.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK2+2PLUS_1751893115780_1753135231312.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "550 lbs"
    },
    features: ["2+2 Plus Package", "Premium Features", "Sport Performance", "Luxury Styling"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-4",
    name: "EVOLUTION D5 MAVERICK 4",
    brand: "EVOLUTION",
    category: "Sport",
    price: 8795,
    description: "4-passenger Maverick with sport-tuned performance and styling.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK4_1751893115780_1753135350621.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "600 lbs"
    },
    features: ["4-Passenger", "Sport Suspension", "Performance Package", "Enhanced Styling"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-4-plus",
    name: "EVOLUTION D5 MAVERICK 4 PLUS",
    brand: "EVOLUTION",
    category: "Sport",
    price: 9995,
    description: "Sport-tuned 4-passenger vehicle with enhanced performance features.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK4PLUS_1751893115781_1753135350621.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "600 lbs"
    },
    features: ["Sport Suspension", "Performance Package", "4-Passenger", "Enhanced Styling"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-42-plus",
    name: "EVOLUTION D5 MAVERICK 4+2 PLUS",
    brand: "EVOLUTION",
    category: "Sport",
    price: 10995,
    description: "Extended 4+2 seating Maverick with premium sport features.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK4+2PLUS_1751893115780_1753135350621.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "700 lbs"
    },
    features: ["4+2 Seating", "Sport Package", "Extended Chassis", "Premium Features"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-6",
    name: "EVOLUTION D5 MAVERICK 6",
    brand: "EVOLUTION",
    category: "Sport",
    price: 10295,
    description: "6-passenger Maverick with sport performance and extended seating.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK6_1751893115781_1753135350621.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "750 lbs"
    },
    features: ["6-Passenger", "Sport Suspension", "Extended Chassis", "Performance Package"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-6-plus",
    name: "EVOLUTION D5 MAVERICK 6 PLUS",
    brand: "EVOLUTION",
    category: "Sport",
    price: 11595,
    description: "Premium 6-passenger Maverick with luxury features and sport performance.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK6PLUS_1751893115781_1753135350622.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "750 lbs"
    },
    features: ["6-Passenger Plus", "Premium Package", "Sport Performance", "Luxury Features"],
    inStock: true,
    isNew: true
  },
  // D5 Ranger Series (7 models)
  {
    id: "evolution-d5-ranger-22",
    name: "EVOLUTION D5 RANGER 2+2",
    brand: "EVOLUTION",
    category: "Recreation",
    price: 8795,
    description: "Versatile 2+2 seating Ranger perfect for family recreation.",
    images: ["/attached_assets/EVOLUTIOND5RANGER2+2_1751893115781_1753135350622.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "550 lbs"
    },
    features: ["2+2 Seating", "Recreation Package", "Family Friendly", "Versatile Design"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-22-plus",
    name: "EVOLUTION D5 RANGER 2+2 PLUS",
    brand: "EVOLUTION",
    category: "Recreation",
    price: 9395,
    description: "Premium 2+2 Ranger with enhanced features and comfort package.",
    images: ["/attached_assets/EVOLUTIOND5RANGER2+2PLUS_1751893115782_1753135350622.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "550 lbs"
    },
    features: ["2+2 Plus Package", "Premium Comfort", "Enhanced Features", "Recreation Ready"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-4",
    name: "EVOLUTION D5 RANGER 4",
    brand: "EVOLUTION",
    category: "Recreation",
    price: 8595,
    description: "4-passenger Ranger designed for recreational adventures.",
    images: ["/attached_assets/EVOLUTIOND5RANGER4_1751893115782_1753135350622.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "600 lbs"
    },
    features: ["4-Passenger", "Recreation Package", "Adventure Ready", "Reliable Performance"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-4-plus",
    name: "EVOLUTION D5 RANGER 4 PLUS",
    brand: "EVOLUTION",
    category: "Recreation",
    price: 9595,
    description: "Perfect family vehicle with 4-passenger seating and premium features.",
    images: ["/attached_assets/EVOLUTIOND5RANGER4PLUS_1751893115782_1753135350622.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "600 lbs"
    },
    features: ["4-Passenger Seating", "LED Light Package", "Premium Seats", "Weather Protection"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-42-plus",
    name: "EVOLUTION D5 RANGER 4+2 PLUS",
    brand: "EVOLUTION",
    category: "Recreation",
    price: 10795,
    description: "Extended 4+2 seating Ranger with premium features for large families.",
    images: ["/attached_assets/EVOLUTIOND5RANGER4+2PLUS(9)_1751893115782_1753135350622.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "30 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "700 lbs"
    },
    features: ["4+2 Seating", "Extended Chassis", "Premium Package", "Family Ready"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-6",
    name: "EVOLUTION D5 RANGER 6",
    brand: "EVOLUTION",
    category: "Recreation",
    price: 10095,
    description: "6-passenger Ranger for large group recreational activities.",
    images: ["/attached_assets/EVOLUTIOND5RANGER6_1751893159004_1753135350623.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "30 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "750 lbs"
    },
    features: ["6-Passenger", "Extended Chassis", "Recreation Package", "Group Ready"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-6-plus",
    name: "EVOLUTION D5 RANGER 6 PLUS",
    brand: "EVOLUTION",
    category: "Recreation",
    price: 11595,
    description: "Extended 6-passenger vehicle for large group transportation.",
    images: ["/attached_assets/EVOLUTIOND5RANGER6PLUS_1751893159004_1753135350619.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "30 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["6-Passenger Seating", "Extended Chassis", "Premium Package", "Enhanced Suspension"],
    inStock: true,
    isNew: true
  },
  // D6 Max Series (4 models)
  {
    id: "evolution-d6-max-gt4",
    name: "EVOLUTION D6 MAX GT4",
    brand: "EVOLUTION",
    category: "Premium",
    price: 15295,
    description: "Premium GT4 model with luxury features and high performance.",
    images: ["/attached_assets/EVOLUTIOND6MAXGT4_1751893159004_1753135350620.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "50 miles",
      seatingCapacity: 4,
      batteryType: "96V Lithium",
      chargingTime: "8-10 hours",
      payload: "700 lbs"
    },
    features: ["GT Package", "Premium Features", "Extended Range", "Luxury Performance"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d6-max-gt6",
    name: "EVOLUTION D6 MAX GT6",
    brand: "EVOLUTION",
    category: "Premium",
    price: 16995,
    description: "6-passenger GT model with ultimate luxury and performance features.",
    images: ["/attached_assets/EVOLUTIOND6MAXGT6_1751893159004_1753135350620.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "45 miles",
      seatingCapacity: 6,
      batteryType: "96V Lithium",
      chargingTime: "8-10 hours",
      payload: "900 lbs"
    },
    features: ["GT6 Package", "6-Passenger Luxury", "Premium Performance", "Ultimate Features"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d6-max-xt4",
    name: "EVOLUTION D6 MAX XT4",
    brand: "EVOLUTION",
    category: "Premium",
    price: 15595,
    description: "Premium 4-passenger vehicle with luxury features and extended range.",
    images: ["/attached_assets/EVOLUTIOND6MAXXT4_1751893159005_1753135437836.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "50 miles",
      seatingCapacity: 4,
      batteryType: "96V Lithium",
      chargingTime: "8-10 hours",
      payload: "700 lbs"
    },
    features: ["Premium Package", "Extended Range", "4WD Option", "Luxury Features"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d6-max-xt6",
    name: "EVOLUTION D6 MAX XT6",
    brand: "EVOLUTION",
    category: "Premium",
    price: 17995,
    description: "Ultimate 6-passenger XT model with maximum luxury and performance.",
    images: ["/attached_assets/EVOLUTIOND6MAXXT6_1751893159005_1753135437836.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "45 miles",
      seatingCapacity: 6,
      batteryType: "96V Lithium",
      chargingTime: "8-10 hours",
      payload: "900 lbs"
    },
    features: ["XT6 Ultimate", "6-Passenger Luxury", "Maximum Performance", "Premium Everything"],
    inStock: true,
    isNew: true
  },
  // Forester Series (2 models)
  {
    id: "evolution-forester-4-plus",
    name: "EVOLUTION FORESTER 4 PLUS",
    brand: "EVOLUTION",
    category: "Off-Road",
    price: 11295,
    description: "Rugged 4-passenger off-road vehicle for outdoor adventures.",
    images: ["/attached_assets/EVOLUTIONFORESTER4PLUS_1751893159005_1753135437836.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "650 lbs"
    },
    features: ["Off-Road Package", "4-Passenger", "Rugged Design", "Adventure Ready"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-forester-6-plus",
    name: "EVOLUTION FORESTER 6 PLUS",
    brand: "EVOLUTION",
    category: "Off-Road",
    price: 12995,
    description: "6-passenger off-road vehicle for large group outdoor adventures.",
    images: ["/attached_assets/EVOLUTIONFORESTER6PLUS_1751893159005_1753135437837.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "850 lbs"
    },
    features: ["Off-Road Package", "6-Passenger", "Extended Chassis", "All-Terrain Ready"],
    inStock: true,
    isNew: true
  },
  // Turfman Series (3 models)
  {
    id: "evolution-turfman-200",
    name: "EVOLUTION TURFMAN 200",
    brand: "EVOLUTION",
    category: "Commercial",
    price: 6995,
    description: "Mid-range commercial vehicle with enhanced performance and capacity.",
    images: ["/attached_assets/EVOLUTIONTURFMAN200_1751893159006_1753135437837.jpg"],
    specifications: {
      topSpeed: "20 mph",
      range: "30 miles",
      seatingCapacity: 2,
      batteryType: "48V Lithium",
      chargingTime: "4-5 hours",
      payload: "500 lbs"
    },
    features: ["Enhanced Performance", "Larger Bed", "Commercial Ready", "Extended Range"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-turfman-800",
    name: "EVOLUTION TURFMAN 800",
    brand: "EVOLUTION",
    category: "Commercial",
    price: 8795,
    description: "Heavy-duty commercial vehicle for demanding work applications.",
    images: ["/attached_assets/EVOLUTIONTURFMAN800_1751893159006_1753135437836.jpg"],
    specifications: {
      topSpeed: "22 mph",
      range: "35 miles",
      seatingCapacity: 2,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["Heavy Duty", "Enhanced Capacity", "Commercial Grade", "Work Ready"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-turfman-1000",
    name: "EVOLUTION TURFMAN 1000",
    brand: "EVOLUTION",
    category: "Commercial",
    price: 9995,
    description: "Top-tier commercial utility vehicle for maximum work capacity.",
    images: ["/attached_assets/EVOLUTIONTURFMAN1000_1751893159006_1753135437836.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 2,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "1000 lbs"
    },
    features: ["Maximum Capacity", "Heavy Duty Frame", "Commercial Grade", "Ultimate Work Vehicle"],
    inStock: true,
    isNew: true
  }
];

// Combined vehicle array
export const vehicles = [...denagoVehicles, ...evolutionVehicles];

export default vehicles;