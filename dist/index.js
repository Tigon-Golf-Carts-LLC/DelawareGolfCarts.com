// server/index.ts
import express2 from "express";
import { createServer } from "http";

// server/routes.ts
import { Router } from "express";
import { z as z2 } from "zod";

// server/data/vehicles.ts
var vehicles = [
  // DENAGO Electric Vehicles - 6 models
  {
    id: "denago-ev-city",
    name: "DENAGO\xAE EV CITY",
    brand: "DENAGO",
    category: "Street Legal",
    price: 15e3,
    description: "The DENAGO EV CITY is perfect for urban adventures with street-legal capabilities and premium features.",
    images: ["/attached_assets/DENAGONEVCITY_1751893047472_1753135231313.jpg"],
    externalUrl: "https://tigongolfcarts.com/denago-ev/city/",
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
    name: "DENAGO\xAE EV NOMAD",
    brand: "DENAGO",
    category: "Off-Road",
    price: 8495,
    description: "Built for adventure with rugged off-road capabilities and reliable performance.",
    images: ["/attached_assets/DENAGONEVNOMAD_1751893047472_1753135231313.jpg"],
    externalUrl: "https://tigongolfcarts.com/denago-ev/nomad/",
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
    name: "DENAGO\xAE EV NOMAD XL",
    brand: "DENAGO",
    category: "Off-Road",
    price: 8495,
    description: "Extended version with 4-seater capacity for family adventures.",
    images: ["/attached_assets/DENAGONEVNOMADXL_1751893047472_1753135231313.jpg"],
    externalUrl: "https://tigongolfcarts.com/denago-ev/nomad-xl/",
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
    name: "DENAGO\xAE EV ROVER XL",
    brand: "DENAGO",
    category: "Utility",
    price: 9995,
    description: "Heavy-duty utility vehicle perfect for work applications.",
    images: ["/attached_assets/DENAGONEVROVERXL_1751893047473_1753135231313.jpg"],
    externalUrl: "https://tigongolfcarts.com/denago-ev/rover-xl/",
    specifications: {
      topSpeed: "25 mph",
      range: "45 miles",
      seatingCapacity: 2,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["Heavy Duty", "Utility Bed", "All-Terrain", "Commercial Grade"],
    inStock: true,
    isNew: true
  },
  {
    id: "denago-ev-rover-xl6",
    name: "DENAGO\xAE EV ROVER XL6",
    brand: "DENAGO",
    category: "Utility",
    price: 11995,
    description: "6-seater utility vehicle for larger work crews and families.",
    images: ["/attached_assets/DENAGONEVROVERXL6_1751893047473_1753135231313.jpg"],
    externalUrl: "https://tigongolfcarts.com/denago-ev/rover-xl6/",
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "1000 lbs"
    },
    features: ["6-Seater", "Utility Bed", "Heavy Duty", "Extended Capacity"],
    inStock: true,
    isNew: true
  },
  {
    id: "denago-ev-rover-xxl",
    name: "DENAGO\xAE EV ROVER XXL",
    brand: "DENAGO",
    category: "Utility",
    price: 11995,
    description: "Extra large utility vehicle with maximum cargo capacity.",
    images: ["/attached_assets/DENAGONEVROVERXXL_1751893047473_1753135231313.jpg"],
    externalUrl: "https://tigongolfcarts.com/denago-ev/rover-xxl/",
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "1200 lbs"
    },
    features: ["Extra Large Bed", "Maximum Capacity", "Heavy Duty", "Commercial Grade"],
    inStock: true,
    isNew: true
  },
  // EVOLUTION Series - 31 models
  {
    id: "evolution-carrier-6-plus",
    name: "EVolution\xAE Carrier 6 Plus",
    brand: "EVOLUTION",
    category: "Carrier",
    price: 9595,
    description: "6-passenger carrier with premium features and comfort.",
    images: ["/attached_assets/EVOLUTIONCARRIER6PLUS_1751893115778_1753135231314.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/carrier/6-plus/",
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "750 lbs"
    },
    features: ["6-Passenger", "Premium Comfort", "Plus Package", "Enhanced Features"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-carrier-8-plus",
    name: "EVolution\xAE Carrier 8 Plus",
    brand: "EVOLUTION",
    category: "Carrier",
    price: 13995,
    description: "8-passenger carrier for large groups with premium comfort.",
    images: ["/attached_assets/EVOLUTIONCARRIER8PLUS_1751893115779_1753135231314.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/carrier/8-plus/",
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 8,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "1000 lbs"
    },
    features: ["8-Passenger", "Large Group Transport", "Plus Package", "Premium Features"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-classic-2-plus",
    name: "EVolution\xAE Classic 2 Plus",
    brand: "EVOLUTION",
    category: "Classic",
    price: 6695,
    description: "2-passenger classic design with modern reliability.",
    images: ["/attached_assets/EVOLUTIONCLASSIC2PLUS_1751893115779_1753135231314.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/classic/2-plus/",
    specifications: {
      topSpeed: "20 mph",
      range: "30 miles",
      seatingCapacity: 2,
      batteryType: "48V Lithium",
      chargingTime: "4-6 hours",
      payload: "400 lbs"
    },
    features: ["Classic Styling", "2-Passenger", "Plus Package", "Reliable Performance"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-classic-2-pro",
    name: "EVolution\xAE Classic 2 Pro",
    brand: "EVOLUTION",
    category: "Classic",
    price: 6995,
    description: "Professional 2-passenger classic with enhanced features.",
    images: ["/attached_assets/EVOLUTIONCLASSIC2PRO_1751893115779_1753135231314.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/classic/2-pro/",
    specifications: {
      topSpeed: "20 mph",
      range: "35 miles",
      seatingCapacity: 2,
      batteryType: "48V Lithium",
      chargingTime: "4-6 hours",
      payload: "450 lbs"
    },
    features: ["Professional Package", "Enhanced Features", "2-Passenger", "Pro Styling"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-classic-4-plus",
    name: "EVolution\xAE Classic 4 Plus",
    brand: "EVOLUTION",
    category: "Classic",
    price: 6995,
    description: "Classic design with modern reliability and 4-passenger capacity.",
    images: ["/attached_assets/EVOLUTIONCLASSIC4PLUS_1751893115779_1753135231314.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/classic/4-plus/",
    specifications: {
      topSpeed: "20 mph",
      range: "30 miles",
      seatingCapacity: 4,
      batteryType: "48V Lithium",
      chargingTime: "4-6 hours",
      payload: "500 lbs"
    },
    features: ["Classic Styling", "4-Passenger", "Plus Package", "Reliable Performance"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-classic-4-pro",
    name: "EVolution\xAE Classic 4 Pro",
    brand: "EVOLUTION",
    category: "Classic",
    price: 6995,
    description: "Professional 4-passenger classic with enhanced features.",
    images: ["/attached_assets/EVOLUTIONCLASSIC4PRO_1751893115780_1753135231314.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/classic/4-pro/",
    specifications: {
      topSpeed: "20 mph",
      range: "35 miles",
      seatingCapacity: 4,
      batteryType: "48V Lithium",
      chargingTime: "4-6 hours",
      payload: "550 lbs"
    },
    features: ["Professional Package", "Enhanced Features", "4-Passenger", "Pro Styling"],
    inStock: true,
    isNew: true
  },
  // D5 Maverick Series - 6 models
  {
    id: "evolution-d5-maverick-2-plus-2-plus",
    name: "EVolution\xAE D5 Maverick 2+2 Plus",
    brand: "EVOLUTION",
    category: "D5 Maverick",
    price: 8995,
    description: "2+2 seating configuration with Plus package features.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK2+2PLUS_1751893115780_1753135231312.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/d5-maverick/2-plus-2-plus/",
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "600 lbs"
    },
    features: ["2+2 Seating", "Plus Package", "D5 Performance", "Premium Features"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-2-plus-2",
    name: "EVolution\xAE D5 Maverick 2+2",
    brand: "EVOLUTION",
    category: "D5 Maverick",
    price: 8595,
    description: "Standard 2+2 seating with D5 performance.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK2+2_1751893115780_1753135231312.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/d5-maverick/2-plus-2/",
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "600 lbs"
    },
    features: ["2+2 Seating", "D5 Performance", "Standard Features", "Reliable Performance"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-4-plus-2-plus",
    name: "EVolution\xAE D5 Maverick 4+2 Plus",
    brand: "EVOLUTION",
    category: "D5 Maverick",
    price: 9995,
    description: "6-passenger 4+2 configuration with Plus package.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK4+2PLUS_1751893115780_1753135231312.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/d5-maverick/4-plus-2-plus/",
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "750 lbs"
    },
    features: ["4+2 Seating", "Plus Package", "6-Passenger", "Extended Capacity"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-4-plus",
    name: "EVolution\xAE D5 Maverick 4 Plus",
    brand: "EVOLUTION",
    category: "D5 Maverick",
    price: 9995,
    description: "4-passenger Maverick with Plus package features.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK4PLUS_1751893115781_1753135231312.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/d5-maverick/4-plus/",
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "650 lbs"
    },
    features: ["4-Passenger", "Plus Package", "D5 Performance", "Premium Features"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-4",
    name: "EVolution\xAE D5 Maverick 4",
    brand: "EVOLUTION",
    category: "D5 Maverick",
    price: 9595,
    description: "Standard 4-passenger Maverick with D5 performance.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK4_1751893115780_1753135231312.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/d5-maverick/4/",
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "650 lbs"
    },
    features: ["4-Passenger", "D5 Performance", "Standard Features", "Reliable Performance"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-6-plus",
    name: "EVolution\xAE D5 Maverick 6 Plus",
    brand: "EVOLUTION",
    category: "D5 Maverick",
    price: 11595,
    description: "6-passenger Maverick with Plus package features.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK6PLUS_1751893115781_1753135350622.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/d5-maverick/6-plus/",
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "750 lbs"
    },
    features: ["6-Passenger", "Plus Package", "D5 Performance", "Extended Capacity"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-6",
    name: "EVolution\xAE D5 Maverick 6",
    brand: "EVOLUTION",
    category: "D5 Maverick",
    price: 11195,
    description: "Standard 6-passenger Maverick with D5 performance.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK6_1751893115781_1753135350621.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/d5-maverick/6/",
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "750 lbs"
    },
    features: ["6-Passenger", "D5 Performance", "Standard Features", "Extended Seating"],
    inStock: true,
    isNew: true
  },
  // D5 Ranger Series - 6 models
  {
    id: "evolution-d5-ranger-2-plus-2-plus",
    name: "EVolution\xAE D5 Ranger 2+2 Plus",
    brand: "EVOLUTION",
    category: "D5 Ranger",
    price: 8995,
    description: "Ranger 2+2 configuration with Plus package features.",
    images: ["/attached_assets/EVOLUTIOND5RANGER2+2PLUS_1751893115782_1753135350622.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/d5-ranger/2-plus-2-plus/",
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "600 lbs"
    },
    features: ["2+2 Seating", "Plus Package", "Ranger Performance", "Premium Features"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-2-plus-2",
    name: "EVolution\xAE D5 Ranger 2+2",
    brand: "EVOLUTION",
    category: "D5 Ranger",
    price: 8595,
    description: "Standard Ranger 2+2 with D5 performance.",
    images: ["/attached_assets/EVOLUTIOND5RANGER2+2_1751893115781_1753135350622.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/d5-ranger/2-plus-2/",
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "600 lbs"
    },
    features: ["2+2 Seating", "D5 Performance", "Ranger Styling", "Reliable Performance"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-4-plus-2-plus",
    name: "EVolution\xAE D5 Ranger 4+2 Plus",
    brand: "EVOLUTION",
    category: "D5 Ranger",
    price: 9995,
    description: "6-passenger Ranger 4+2 configuration with Plus package.",
    images: ["/attached_assets/EVOLUTIOND5RANGER4+2PLUS(9)_1751893115782_1753135350622.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/d5-ranger/4-plus-2-plus/",
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "750 lbs"
    },
    features: ["4+2 Seating", "Plus Package", "6-Passenger", "Extended Capacity"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-4-plus",
    name: "EVolution\xAE D5 Ranger 4 Plus",
    brand: "EVOLUTION",
    category: "D5 Ranger",
    price: 9595,
    description: "4-passenger Ranger with Plus package features.",
    images: ["/attached_assets/EVOLUTIOND5RANGER4PLUS_1751893115782_1753135350622.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/d5-ranger/4-plus/",
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "650 lbs"
    },
    features: ["4-Passenger", "Plus Package", "Ranger Performance", "Premium Features"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-4",
    name: "EVolution\xAE D5 Ranger 4",
    brand: "EVOLUTION",
    category: "D5 Ranger",
    price: 9195,
    description: "Standard 4-passenger Ranger with D5 performance.",
    images: ["/attached_assets/EVOLUTIOND5RANGER4_1751893115782_1753135350622.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/d5-ranger/4/",
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "650 lbs"
    },
    features: ["4-Passenger", "D5 Performance", "Ranger Styling", "Reliable Performance"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-6-plus",
    name: "EVolution\xAE D5 Ranger 6 Plus",
    brand: "EVOLUTION",
    category: "D5 Ranger",
    price: 11595,
    description: "6-passenger Ranger with Plus package features.",
    images: ["/attached_assets/EVOLUTIOND5RANGER6PLUS_1751893159004_1753135350619.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/d5-ranger/6-plus/",
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "750 lbs"
    },
    features: ["6-Passenger", "Plus Package", "Ranger Performance", "Extended Capacity"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-6",
    name: "EVolution\xAE D5 Ranger 6",
    brand: "EVOLUTION",
    category: "D5 Ranger",
    price: 11195,
    description: "Standard 6-passenger Ranger with D5 performance.",
    images: ["/attached_assets/EVOLUTIOND5RANGER6_1751893159004_1753135350623.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/d5-ranger/6/",
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "750 lbs"
    },
    features: ["6-Passenger", "D5 Performance", "Ranger Styling", "Extended Seating"],
    inStock: true,
    isNew: true
  },
  // D6 Max Series - 4 models
  {
    id: "evolution-d6-max-gt4",
    name: "EVolution\xAE D6 Max GT4",
    brand: "EVOLUTION",
    category: "D6 Max",
    price: 15995,
    description: "4-passenger D6 Max with GT performance package.",
    images: ["/attached_assets/EVOLUTIOND6MAXGT4_1751893159004_1753135350620.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/d6-max/gt4/",
    specifications: {
      topSpeed: "30 mph",
      range: "45 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "700 lbs"
    },
    features: ["GT Performance", "D6 Max Power", "4-Passenger", "High Performance"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d6-max-gt6",
    name: "EVolution\xAE D6 Max GT6",
    brand: "EVOLUTION",
    category: "D6 Max",
    price: 17995,
    description: "6-passenger D6 Max with GT performance package.",
    images: ["/attached_assets/EVOLUTIOND6MAXGT6_1751893159004_1753135350620.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/d6-max/gt6/",
    specifications: {
      topSpeed: "30 mph",
      range: "40 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "850 lbs"
    },
    features: ["GT Performance", "D6 Max Power", "6-Passenger", "High Performance"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d6-max-xt4",
    name: "EVolution\xAE D6 Max XT4",
    brand: "EVOLUTION",
    category: "D6 Max",
    price: 15595,
    description: "4-passenger D6 Max with XT performance package.",
    images: ["/attached_assets/EVOLUTIOND6MAXXT4_1751893159005_1753135437836.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/d6-max/xt4/",
    specifications: {
      topSpeed: "28 mph",
      range: "45 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "700 lbs"
    },
    features: ["XT Performance", "D6 Max Power", "4-Passenger", "Enhanced Performance"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d6-max-xt6",
    name: "EVolution\xAE D6 Max XT6",
    brand: "EVOLUTION",
    category: "D6 Max",
    price: 17595,
    description: "6-passenger D6 Max with XT performance package.",
    images: ["/attached_assets/EVOLUTIOND6MAXXT6_1751893159005_1753135437836.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/d6-max/xt6/",
    specifications: {
      topSpeed: "28 mph",
      range: "40 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "850 lbs"
    },
    features: ["XT Performance", "D6 Max Power", "6-Passenger", "Enhanced Performance"],
    inStock: true,
    isNew: true
  },
  // Forester Series - 2 models
  {
    id: "evolution-forester-4-plus",
    name: "EVolution\xAE Forester 4 Plus",
    brand: "EVOLUTION",
    category: "Forester",
    price: 8995,
    description: "4-passenger Forester with Plus package features.",
    images: ["/attached_assets/EVOLUTIONFORESTER4PLUS_1751893159005_1753135437836.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/forester/4-plus/",
    specifications: {
      topSpeed: "25 mph",
      range: "40 miles",
      seatingCapacity: 4,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "650 lbs"
    },
    features: ["4-Passenger", "Plus Package", "Forester Styling", "Premium Features"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-forester-6-plus",
    name: "EVolution\xAE Forester 6 Plus",
    brand: "EVOLUTION",
    category: "Forester",
    price: 10995,
    description: "6-passenger Forester with Plus package features.",
    images: ["/attached_assets/EVOLUTIONFORESTER6PLUS_1751893159005_1753135437837.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/forester/6-plus/",
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 6,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "750 lbs"
    },
    features: ["6-Passenger", "Plus Package", "Forester Styling", "Extended Capacity"],
    inStock: true,
    isNew: true
  },
  // Turfman Series - 3 models
  {
    id: "evolution-turfman-200",
    name: "EVolution\xAE Turfman 200",
    brand: "EVOLUTION",
    category: "Turfman",
    price: 5995,
    description: "Compact utility vehicle perfect for turf management and maintenance.",
    images: ["/attached_assets/EVOLUTIONTURFMAN200_1751893159006_1753135437837.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/turfman/200/",
    specifications: {
      topSpeed: "15 mph",
      range: "25 miles",
      seatingCapacity: 2,
      batteryType: "48V Lithium",
      chargingTime: "4-6 hours",
      payload: "800 lbs"
    },
    features: ["Utility Focused", "Compact Design", "Turf Management", "Work Vehicle"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-turfman-800",
    name: "EVolution\xAE Turfman 800",
    brand: "EVOLUTION",
    category: "Turfman",
    price: 7995,
    description: "Mid-size utility vehicle for professional turf management.",
    images: ["/attached_assets/EVOLUTIONTURFMAN800_1751893159006_1753135437836.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/turfman/800/",
    specifications: {
      topSpeed: "20 mph",
      range: "30 miles",
      seatingCapacity: 2,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "1000 lbs"
    },
    features: ["Mid-Size Utility", "Professional Grade", "Enhanced Payload", "Work Vehicle"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-turfman-1000",
    name: "EVolution\xAE Turfman 1000",
    brand: "EVOLUTION",
    category: "Turfman",
    price: 9995,
    description: "Heavy-duty utility vehicle for demanding turf management applications.",
    images: ["/attached_assets/EVOLUTIONTURFMAN1000_1751893159006_1753135437836.jpg"],
    externalUrl: "https://tigongolfcarts.com/evolution/turfman/1000/",
    specifications: {
      topSpeed: "25 mph",
      range: "35 miles",
      seatingCapacity: 2,
      batteryType: "72V Lithium",
      chargingTime: "6-8 hours",
      payload: "1200 lbs"
    },
    features: ["Heavy-Duty", "Maximum Payload", "Professional Grade", "Work Vehicle"],
    inStock: true,
    isNew: true
  }
];
var vehicles_default = vehicles;
var denagoVehicles = vehicles.filter((v) => v.brand === "DENAGO");
var evolutionVehicles = vehicles.filter((v) => v.brand === "EVOLUTION");

// server/storage.ts
var MemStorage = class {
  vehicles = vehicles_default;
  constructor() {
  }
  async getVehicles() {
    return this.vehicles;
  }
  async getVehicleById(id) {
    return this.vehicles.find((v) => v.id === id) || null;
  }
  async getVehiclesByBrand(brand) {
    return this.vehicles.filter((v) => v.brand.toLowerCase() === brand.toLowerCase());
  }
  async createVehicle(vehicle) {
    const newVehicle = {
      ...vehicle,
      id: `vehicle-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };
    this.vehicles.push(newVehicle);
    return newVehicle;
  }
  async updateVehicle(id, updates) {
    const index = this.vehicles.findIndex((v) => v.id === id);
    if (index === -1) return null;
    this.vehicles[index] = { ...this.vehicles[index], ...updates };
    return this.vehicles[index];
  }
  async deleteVehicle(id) {
    const index = this.vehicles.findIndex((v) => v.id === id);
    if (index === -1) return false;
    this.vehicles.splice(index, 1);
    return true;
  }
  async submitContactForm(form) {
    console.log("Contact form submitted:", form);
    return true;
  }
};
var storage = new MemStorage();
var storage_default = storage;

// shared/schema.ts
import { z } from "zod";
var vehicleSchema = z.object({
  id: z.string(),
  name: z.string(),
  brand: z.string(),
  category: z.string(),
  price: z.number(),
  description: z.string(),
  images: z.array(z.string()),
  externalUrl: z.string().optional(),
  specifications: z.object({
    topSpeed: z.string(),
    range: z.string(),
    seatingCapacity: z.number(),
    batteryType: z.string(),
    chargingTime: z.string(),
    payload: z.string()
  }),
  features: z.array(z.string()),
  inStock: z.boolean(),
  isNew: z.boolean()
});
var insertVehicleSchema = vehicleSchema.omit({
  id: true
});
var contactFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  interest: z.enum(["sales", "service", "parts", "general"]),
  message: z.string().min(10, "Message must be at least 10 characters")
});
var golfCartSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  price: z.number(),
  category: z.enum(["new", "used", "custom"]),
  imageUrl: z.string(),
  brand: z.string(),
  model: z.string(),
  year: z.number().optional(),
  featured: z.boolean().default(false)
});

// server/email.ts
import nodemailer from "nodemailer";
var getEmailTransporter = () => {
  return nodemailer.createTransport({
    // Use a generic SMTP configuration
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: parseInt(process.env.SMTP_PORT || "587"),
    secure: false,
    // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    },
    // For development, if no credentials are provided, use a test account
    ...(!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) && {
      streamTransport: true,
      newline: "unix",
      buffer: true
    }
  });
};
var sendContactEmail = async (formData) => {
  try {
    const transporter = getEmailTransporter();
    const interestLabels = {
      sales: "Sales Inquiry",
      service: "Service Request",
      parts: "Parts Inquiry",
      general: "General Question"
    };
    const interestLabel = interestLabels[formData.interest] || formData.interest;
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #0e2e55; margin-bottom: 10px;">Carbon County Golf Carts</h1>
          <h2 style="color: #ff6100; margin: 0;">New Contact Form Submission</h2>
        </div>
        
        <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <h3 style="color: #0e2e55; margin-top: 0;">Contact Information</h3>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #333; width: 120px;">Name:</td>
              <td style="padding: 8px 0; color: #666;">${formData.firstName} ${formData.lastName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #333;">Email:</td>
              <td style="padding: 8px 0; color: #666;"><a href="mailto:${formData.email}" style="color: #0e2e55;">${formData.email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #333;">Phone:</td>
              <td style="padding: 8px 0; color: #666;"><a href="tel:${formData.phone}" style="color: #0e2e55;">${formData.phone}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #333;">Interest:</td>
              <td style="padding: 8px 0; color: #666;">
                <span style="background-color: #ff6100; color: white; padding: 4px 12px; border-radius: 4px; font-size: 12px; text-transform: uppercase;">
                  ${interestLabel}
                </span>
              </td>
            </tr>
          </table>
        </div>
        
        <div style="background-color: #fff; padding: 20px; border: 1px solid #e9ecef; border-radius: 8px;">
          <h3 style="color: #0e2e55; margin-top: 0;">Message</h3>
          <p style="color: #666; line-height: 1.6; white-space: pre-wrap;">${formData.message}</p>
        </div>
        
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e9ecef; text-align: center; color: #999; font-size: 12px;">
          <p>This email was sent from the Carbon County Golf Carts contact form.</p>
          <p>Respond directly to this email to contact the customer.</p>
        </div>
      </div>
    `;
    const textContent = `
Carbon County Golf Carts - New Contact Form Submission

Contact Information:
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone}
Interest: ${interestLabel}

Message:
${formData.message}

---
This email was sent from the Carbon County Golf Carts contact form.
Respond directly to this email to contact the customer.
    `;
    const mailOptions = {
      from: `"Carbon County Golf Carts Contact Form" <${process.env.EMAIL_USER || "info@carbongolfcarts.com"}>`,
      to: "sales@tigongolfcarts.com",
      replyTo: formData.email,
      // Set reply-to as the customer's email
      subject: `[ CARBON COUNTY GOLF CARTS ] New Inquiry`,
      text: textContent,
      html: htmlContent
    };
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
      console.log("No email credentials found. Contact form data:", {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: formData.phone,
        interest: interestLabel,
        message: formData.message
      });
      console.log("Email would be sent to: sales@tigongolfcarts.com");
      console.log("Email subject:", `[ CARBON COUNTY GOLF CARTS ] New Inquiry`);
      console.log("Email content:", textContent);
      return true;
    }
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully:", info.messageId);
    return true;
  } catch (error) {
    console.error("Error sending email:", error);
    return false;
  }
};

// server/routes.ts
var router = Router();
router.get("/api/vehicles", async (req, res) => {
  try {
    const { brand, category } = req.query;
    let vehicles2 = await storage_default.getVehicles();
    if (brand && typeof brand === "string") {
      vehicles2 = vehicles2.filter((v) => v.brand === brand);
    }
    if (category && typeof category === "string") {
      vehicles2 = vehicles2.filter((v) => v.category === category);
    }
    res.json(vehicles2);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch vehicles" });
  }
});
router.get("/api/vehicles/:id", async (req, res) => {
  try {
    const vehicle = await storage_default.getVehicleById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ error: "Vehicle not found" });
    }
    res.json(vehicle);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch vehicle" });
  }
});
router.get("/api/vehicles/brand/:brand", async (req, res) => {
  try {
    const { brand } = req.params;
    const vehicles2 = await storage_default.getVehiclesByBrand(brand);
    res.json(vehicles2);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch vehicles by brand" });
  }
});
router.post("/api/vehicles", async (req, res) => {
  try {
    const validatedData = insertVehicleSchema.parse(req.body);
    const vehicle = await storage_default.createVehicle(validatedData);
    res.status(201).json(vehicle);
  } catch (error) {
    if (error instanceof z2.ZodError) {
      return res.status(400).json({ error: "Invalid vehicle data", details: error.errors });
    }
    res.status(500).json({ error: "Failed to create vehicle" });
  }
});
router.put("/api/vehicles/:id", async (req, res) => {
  try {
    const validatedData = insertVehicleSchema.partial().parse(req.body);
    const vehicle = await storage_default.updateVehicle(req.params.id, validatedData);
    if (!vehicle) {
      return res.status(404).json({ error: "Vehicle not found" });
    }
    res.json(vehicle);
  } catch (error) {
    if (error instanceof z2.ZodError) {
      return res.status(400).json({ error: "Invalid vehicle data", details: error.errors });
    }
    res.status(500).json({ error: "Failed to update vehicle" });
  }
});
router.delete("/api/vehicles/:id", async (req, res) => {
  try {
    const deleted = await storage_default.deleteVehicle(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Vehicle not found" });
    }
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete vehicle" });
  }
});
router.post("/api/contact", async (req, res) => {
  try {
    const validatedData = contactFormSchema.parse(req.body);
    const emailSent = await sendContactEmail(validatedData);
    if (!emailSent) {
      return res.status(500).json({
        error: "Failed to send email. Please try again or contact us directly."
      });
    }
    const success = await storage_default.submitContactForm(validatedData);
    res.json({
      success: true,
      message: "Contact form submitted successfully. We'll get back to you soon!"
    });
  } catch (error) {
    console.error("Contact form error:", error);
    if (error instanceof z2.ZodError) {
      return res.status(400).json({ error: "Invalid form data", details: error.errors });
    }
    res.status(500).json({ error: "Failed to submit contact form" });
  }
});
router.get("/sitemap.xml", (req, res) => {
  res.set("Content-Type", "application/xml");
  res.sendFile("sitemap.xml", { root: "client/public" });
});
router.get("/robots.txt", (req, res) => {
  res.set("Content-Type", "text/plain");
  res.sendFile("robots.txt", { root: "client/public" });
});
var routes_default = router;

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  if (req.header("x-forwarded-proto") !== "https" && process.env.NODE_ENV === "production") {
    res.redirect(`https://${req.header("host")}${req.url}`);
    return;
  }
  res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Content-Security-Policy", "default-src 'self' https:; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://ssl.google-analytics.com https://connect.facebook.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https: blob:; media-src 'self' https:; object-src 'none'; frame-src 'self' https://www.google.com https://www.youtube.com; connect-src 'self' https://www.google-analytics.com https://stats.g.doubleclick.net;");
  next();
});
app.use("/attached_assets", express2.static("attached_assets"));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  app.use(routes_default);
  const server = createServer(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
})();
