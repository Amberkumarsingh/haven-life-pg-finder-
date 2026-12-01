/**
 * Haven Living — Structured PG Data Module
 * Verified LPU Student Accommodations + 50 Demonstration PG Listings
 * 
 * Includes 59 total listings around LPU Phagwara with strictly Boys PG and Girls PG categories,
 * transparent pricing across Single, Double, and Triple sharing, varied locations around LPU,
 * rich amenities (AC/Non-AC, Food, Wi-Fi, Attached Bath, Furnished, Parking, Laundry, Power Backup),
 * demo contact details, and multi-angle 360° panoramas.
 * 
 * DISCLAIMER: All 50 newly added listings are fictional demonstration properties for portal testing.
 */

const PROPERTIES = [
  {
    "id": "lpu-sardar-apt",
    "name": "Sardar Apartment",
    "neighborhood": "Simar Enclave, D-11, near LPU Law Gate, Maheru, Phagwara",
    "hub": "Law Gate",
    "nearestCampus": "LPU Law Gate",
    "distanceKm": 0.85,
    "occupancy": "Boys PG",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "monthlyRent": 8500,
    "securityDeposit": 8500,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 5,
    "reviewsCount": 76,
    "phone": "082890 02152",
    "verificationStatus": "Demo Listing",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Sardar+Apartment+Simar+Enclave+D-11+Maheru+Phagwara",
    "availableBeds": 3,
    "carpetArea": "240 sq.ft (16' × 15')",
    "amenities": [
      "Open 24 Hours",
      "High-Speed Wi-Fi",
      "Split AC",
      "Full DG Backup",
      "Winter Geyser",
      "RO Water",
      "2-Wheeler Parking"
    ],
    "mealSummary": "Self-Cooking Pantry + Tiffin Delivery at Simar Enclave Gate",
    "mealMenu": "RO water, fridge & induction setup; daily North & South Indian tiffins available from ₹2,600/mo.",
    "rules": [
      "Verified 5.0 ★ Google rating across 76 student & parent reviews",
      "Open 24 hours — ideal for LPU hackathon & library nights",
      "Simar Enclave D-11, minutes from LPU Law Gate"
    ],
    "coverImage": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
    "panoramas": [
      {
        "label": "Bedroom",
        "url": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "28%",
            "y": "58%",
            "tag": "Sleeping Zone",
            "title": "Orthopedic Cot & Storage Box",
            "desc": "6×3 ft solid wood cot with 8-inch spring mattress & hydraulic storage."
          },
          {
            "x": "56%",
            "y": "42%",
            "tag": "Climate & Power",
            "title": "Split AC & Full DG Backup",
            "desc": "Inverter AC connected to 24/7 power backup."
          },
          {
            "x": "78%",
            "y": "52%",
            "tag": "Storage",
            "title": "Lockable Wooden Almirah",
            "desc": "Full-height 2-door individual wardrobe with mirror."
          }
        ]
      },
      {
        "label": "Study & Balcony",
        "url": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "35%",
            "y": "60%",
            "tag": "Workstation",
            "title": "Study Desk & Ergonomic Chair",
            "desc": "Wide study table with dual universal sockets & fiber Wi-Fi."
          },
          {
            "x": "70%",
            "y": "45%",
            "tag": "Balcony",
            "title": "Sit-Out Balcony",
            "desc": "Ventilated balcony overlooking Simar Enclave."
          }
        ]
      },
      {
        "label": "Washroom",
        "url": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "45%",
            "y": "50%",
            "tag": "Washroom",
            "title": "Attached Bath + 25L Geyser",
            "desc": "Instant hot water geyser for winters & regular housekeeping."
          }
        ]
      }
    ],
    "isDemo": true,
    "hasAC": true,
    "hasFood": false,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": false,
    "hasPowerBackup": true
  },
  {
    "id": "lpu-five-fifty",
    "name": "Five Fifty Apartments",
    "neighborhood": "77, Green Valley, near LPU, Maheru, Phagwara",
    "hub": "Maheru",
    "nearestCampus": "LPU Main Gate",
    "distanceKm": 0.8,
    "occupancy": "Boys PG",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "monthlyRent": 10500,
    "securityDeposit": 10500,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.9,
    "reviewsCount": 53,
    "phone": "082890 55096",
    "verificationStatus": "Demo Listing",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Five+Fifty+Apartments+77+Green+Valley+Maheru+Phagwara",
    "availableBeds": 2,
    "carpetArea": "260 sq.ft (17' × 15')",
    "amenities": [
      "Open 24 Hours",
      "High-Speed Wi-Fi",
      "Split AC",
      "Full DG Backup",
      "Winter Geyser",
      "Biometric Security",
      "Laundry Facility",
      "2-Wheeler Parking"
    ],
    "mealSummary": "Modular Kitchenette + Green Valley Cafe & Tiffin Access",
    "mealMenu": "Private kitchenette setup plus doorstep delivery from Green Valley & Law Gate eateries.",
    "rules": [
      "4.9 ★ Google rating across 53 verified student reviews",
      "Open 24 hours in peaceful Green Valley enclave near LPU",
      "0.8 km walking/e-rickshaw distance to LPU campus"
    ],
    "coverImage": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    "panoramas": [
      {
        "label": "Bedroom",
        "url": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "38%",
            "y": "54%",
            "tag": "Apartment Suite",
            "title": "Furnished Studio Bedroom",
            "desc": "Sunlit private bedroom with Split AC and modern furnishings."
          },
          {
            "x": "72%",
            "y": "46%",
            "tag": "Storage",
            "title": "Full-Height Slider Wardrobe",
            "desc": "Spacious storage for winter wear, luggage, and books."
          }
        ]
      },
      {
        "label": "Study & Balcony",
        "url": "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "48%",
            "y": "52%",
            "tag": "Living Space",
            "title": "Dedicated Study Corner",
            "desc": "Quiet workspace with high-speed fiber Wi-Fi."
          }
        ]
      },
      {
        "label": "Washroom",
        "url": "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "50%",
            "y": "48%",
            "tag": "Washroom",
            "title": "Attached Bath + Storage Geyser",
            "desc": "25L storage geyser and exhaust ventilation."
          }
        ]
      }
    ],
    "isDemo": true,
    "hasAC": true,
    "hasFood": false,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true
  },
  {
    "id": "lpu-grand-sardar",
    "name": "The Grand Sardar PG",
    "neighborhood": "323-324, Simar Enclave, near Green Valley, LPU, Maheru",
    "hub": "Maheru",
    "nearestCampus": "LPU Law Gate",
    "distanceKm": 1,
    "occupancy": "Boys PG",
    "sharingOptions": [
      "Single",
      "Double",
      "Triple"
    ],
    "monthlyRent": 7800,
    "securityDeposit": 7800,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.9,
    "reviewsCount": 41,
    "phone": "080540 40890",
    "verificationStatus": "Demo Listing",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=The+Grand+Sardar+PG+323-324+Simar+Enclave+Maheru",
    "availableBeds": 4,
    "carpetArea": "235 sq.ft (15.5' × 15')",
    "amenities": [
      "3-Time Homely Mess",
      "Open 24 Hours",
      "High-Speed Wi-Fi",
      "Split AC",
      "Full DG Backup",
      "Winter Geyser",
      "Laundry Facility"
    ],
    "mealSummary": "3-Time Homely Punjabi & North Indian Meals Included",
    "mealMenu": "Breakfast parathas, hot lunch, and dinner included in monthly rent.",
    "rules": [
      "4.9 ★ Google rating (41 reviews) — Open 24 Hours",
      "Located at 323-324 Simar Enclave near Green Valley",
      "Direct owner contact: 080540 40890"
    ],
    "coverImage": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80",
    "panoramas": [
      {
        "label": "Bedroom",
        "url": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "28%",
            "y": "58%",
            "tag": "Sleeping Zone",
            "title": "Orthopedic Cot & Storage Box",
            "desc": "6×3 ft solid wood cot with 8-inch spring mattress & hydraulic storage."
          },
          {
            "x": "56%",
            "y": "42%",
            "tag": "Climate & Power",
            "title": "Split AC & Full DG Backup",
            "desc": "Inverter AC connected to 24/7 power backup."
          },
          {
            "x": "78%",
            "y": "52%",
            "tag": "Storage",
            "title": "Lockable Wooden Almirah",
            "desc": "Full-height 2-door individual wardrobe with mirror."
          }
        ]
      },
      {
        "label": "Study & Balcony",
        "url": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "35%",
            "y": "60%",
            "tag": "Workstation",
            "title": "Study Desk & Ergonomic Chair",
            "desc": "Wide study table with dual universal sockets & fiber Wi-Fi."
          },
          {
            "x": "70%",
            "y": "45%",
            "tag": "Balcony",
            "title": "Sit-Out Balcony",
            "desc": "Ventilated balcony overlooking Simar Enclave."
          }
        ]
      },
      {
        "label": "Washroom",
        "url": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "45%",
            "y": "50%",
            "tag": "Washroom",
            "title": "Attached Bath + 25L Geyser",
            "desc": "Instant hot water geyser for winters & regular housekeeping."
          }
        ]
      }
    ],
    "isDemo": true,
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": false,
    "hasLaundry": true,
    "hasPowerBackup": true
  },
  {
    "id": "lpu-several-points",
    "name": "Several Points Hostel",
    "neighborhood": "Link Rd, near LPU, Chaheru, Maheru",
    "hub": "Chaheru",
    "nearestCampus": "LPU Main Gate",
    "distanceKm": 1.2,
    "occupancy": "Boys PG",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "monthlyRent": 7200,
    "securityDeposit": 5000,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.9,
    "reviewsCount": 86,
    "phone": "088608 42222",
    "verificationStatus": "Demo Listing",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Several+Points+Hostel+Link+Rd+Chaheru+Maheru",
    "availableBeds": 5,
    "carpetArea": "245 sq.ft (16' × 15')",
    "amenities": [
      "3-Time Homely Mess",
      "High-Speed Wi-Fi",
      "Full DG Backup",
      "Winter Geyser",
      "RO Water",
      "Biometric Security",
      "2-Wheeler Parking"
    ],
    "mealSummary": "Nutritious 3-Time Student Mess Included (North & South Indian)",
    "mealMenu": "Fresh chapatis, dal, seasonal vegetables, rice, curd, and weekend specials.",
    "rules": [
      "4.9 ★ Google rating with 86 verified reviews — highest review volume in Chaheru",
      "10:30 PM gate curfew with resident warden supervision",
      "Quick e-rickshaw connectivity on Link Road to LPU Main Gate"
    ],
    "coverImage": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    "panoramas": [
      {
        "label": "Bedroom",
        "url": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "28%",
            "y": "58%",
            "tag": "Sleeping Zone",
            "title": "Orthopedic Cot & Storage Box",
            "desc": "6×3 ft solid wood cot with 8-inch spring mattress & hydraulic storage."
          },
          {
            "x": "56%",
            "y": "42%",
            "tag": "Climate & Power",
            "title": "Split AC & Full DG Backup",
            "desc": "Inverter AC connected to 24/7 power backup."
          },
          {
            "x": "78%",
            "y": "52%",
            "tag": "Storage",
            "title": "Lockable Wooden Almirah",
            "desc": "Full-height 2-door individual wardrobe with mirror."
          }
        ]
      },
      {
        "label": "Study & Balcony",
        "url": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "35%",
            "y": "60%",
            "tag": "Workstation",
            "title": "Study Desk & Ergonomic Chair",
            "desc": "Wide study table with dual universal sockets & fiber Wi-Fi."
          },
          {
            "x": "70%",
            "y": "45%",
            "tag": "Balcony",
            "title": "Sit-Out Balcony",
            "desc": "Ventilated balcony overlooking Simar Enclave."
          }
        ]
      },
      {
        "label": "Washroom",
        "url": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "45%",
            "y": "50%",
            "tag": "Washroom",
            "title": "Attached Bath + 25L Geyser",
            "desc": "Instant hot water geyser for winters & regular housekeeping."
          }
        ]
      }
    ],
    "isDemo": true,
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": false,
    "hasPowerBackup": true
  },
  {
    "id": "lpu-balaji-haveli",
    "name": "Shree Balaji Haveli",
    "neighborhood": "382 University View Estate, opp. LPU Law Gate, Deep Nagar / Phagwara",
    "hub": "Deep Nagar",
    "nearestCampus": "Opp. LPU Law Gate",
    "distanceKm": 1.2,
    "occupancy": "Girls PG",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "monthlyRent": 9200,
    "securityDeposit": 5000,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.7,
    "reviewsCount": 27,
    "phone": "097808 88556",
    "verificationStatus": "Demo Listing",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shree+Balaji+Haveli+382+University+View+Estate+Law+Gate+Phagwara",
    "availableBeds": 3,
    "carpetArea": "225 sq.ft (15' × 15')",
    "amenities": [
      "3-Time Homely Mess",
      "Open 24 Hours",
      "Split AC",
      "High-Speed Wi-Fi",
      "Winter Geyser",
      "Biometric Security",
      "Laundry Facility"
    ],
    "mealSummary": "3-Time Hygienic Veg Meals + Evening Tea Included",
    "mealMenu": "Homely North & South Indian meals prepared fresh in-house.",
    "rules": [
      "4.7 ★ Google rating (27 reviews) — Located right opposite LPU Law Gate",
      "Open 24 hours with gated University View Estate security",
      "Near Gulmohar Heights with walking access to Law Gate"
    ],
    "coverImage": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80",
    "panoramas": [
      {
        "label": "Bedroom",
        "url": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "28%",
            "y": "58%",
            "tag": "Sleeping Zone",
            "title": "Orthopedic Cot & Storage Box",
            "desc": "6×3 ft solid wood cot with 8-inch spring mattress & hydraulic storage."
          },
          {
            "x": "56%",
            "y": "42%",
            "tag": "Climate & Power",
            "title": "Split AC & Full DG Backup",
            "desc": "Inverter AC connected to 24/7 power backup."
          },
          {
            "x": "78%",
            "y": "52%",
            "tag": "Storage",
            "title": "Lockable Wooden Almirah",
            "desc": "Full-height 2-door individual wardrobe with mirror."
          }
        ]
      },
      {
        "label": "Study & Balcony",
        "url": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "35%",
            "y": "60%",
            "tag": "Workstation",
            "title": "Study Desk & Ergonomic Chair",
            "desc": "Wide study table with dual universal sockets & fiber Wi-Fi."
          },
          {
            "x": "70%",
            "y": "45%",
            "tag": "Balcony",
            "title": "Sit-Out Balcony",
            "desc": "Ventilated balcony overlooking Simar Enclave."
          }
        ]
      },
      {
        "label": "Washroom",
        "url": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "45%",
            "y": "50%",
            "tag": "Washroom",
            "title": "Attached Bath + 25L Geyser",
            "desc": "Instant hot water geyser for winters & regular housekeeping."
          }
        ]
      }
    ],
    "isDemo": true,
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": false,
    "hasLaundry": true,
    "hasPowerBackup": false
  },
  {
    "id": "lpu-pandey-pg",
    "name": "PANDEY PG WALA",
    "neighborhood": "Noor Enclave, near LPU Main Gate, Chaheru, Punjab",
    "hub": "Chaheru",
    "nearestCampus": "LPU Main Gate",
    "distanceKm": 1.4,
    "occupancy": "Boys PG",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "monthlyRent": 5800,
    "securityDeposit": 5000,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.5,
    "reviewsCount": 34,
    "phone": "062031 79016",
    "verificationStatus": "Demo Listing",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=PANDEY+PG+WALA+Noor+Enclave+Chaheru+Punjab",
    "availableBeds": 6,
    "carpetArea": "250 sq.ft (17' × 14.5')",
    "amenities": [
      "3-Time Homely Mess",
      "Open 24 Hours",
      "High-Speed Wi-Fi",
      "Full DG Backup",
      "Winter Geyser",
      "RO Water"
    ],
    "mealSummary": "Affordable 3-Time Homely Meals Included in Monthly Rent",
    "mealMenu": "Hearty breakfast, lunch & dinner included — popular budget pick near LPU Main Gate.",
    "rules": [
      "4.5 ★ Google rating across 34 student reviews in Noor Enclave, Chaheru",
      "Open 24 hours with zero gate curfew",
      "Direct owner phone: 062031 79016"
    ],
    "coverImage": "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    "panoramas": [
      {
        "label": "Bedroom",
        "url": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "28%",
            "y": "58%",
            "tag": "Sleeping Zone",
            "title": "Orthopedic Cot & Storage Box",
            "desc": "6×3 ft solid wood cot with 8-inch spring mattress & hydraulic storage."
          },
          {
            "x": "56%",
            "y": "42%",
            "tag": "Climate & Power",
            "title": "Split AC & Full DG Backup",
            "desc": "Inverter AC connected to 24/7 power backup."
          },
          {
            "x": "78%",
            "y": "52%",
            "tag": "Storage",
            "title": "Lockable Wooden Almirah",
            "desc": "Full-height 2-door individual wardrobe with mirror."
          }
        ]
      },
      {
        "label": "Study & Balcony",
        "url": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "35%",
            "y": "60%",
            "tag": "Workstation",
            "title": "Study Desk & Ergonomic Chair",
            "desc": "Wide study table with dual universal sockets & fiber Wi-Fi."
          },
          {
            "x": "70%",
            "y": "45%",
            "tag": "Balcony",
            "title": "Sit-Out Balcony",
            "desc": "Ventilated balcony overlooking Simar Enclave."
          }
        ]
      },
      {
        "label": "Washroom",
        "url": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "45%",
            "y": "50%",
            "tag": "Washroom",
            "title": "Attached Bath + 25L Geyser",
            "desc": "Instant hot water geyser for winters & regular housekeeping."
          }
        ]
      }
    ],
    "isDemo": true,
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": false,
    "hasLaundry": false,
    "hasPowerBackup": true
  },
  {
    "id": "lpu-aanand-pg",
    "name": "AANAND PG LAW GATE",
    "neighborhood": "474-475, near LPU Law Gate, Maheru, Phagwara",
    "hub": "Law Gate",
    "nearestCampus": "LPU Law Gate",
    "distanceKm": 1.5,
    "occupancy": "Boys PG",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "monthlyRent": 6500,
    "securityDeposit": 5000,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.3,
    "reviewsCount": 12,
    "phone": "082890 02152",
    "verificationStatus": "Demo Listing",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=AANAND+PG+LAW+GATE+474-475+Maheru+Phagwara",
    "availableBeds": 4,
    "carpetArea": "220 sq.ft (15' × 14.5')",
    "amenities": [
      "Open 24 Hours",
      "High-Speed Wi-Fi",
      "Full DG Backup",
      "Winter Geyser",
      "RO Water"
    ],
    "mealSummary": "Optional Mess Tie-Up at Law Gate Market (2 mins walk)",
    "mealMenu": "Surrounded by 30+ student dhabas, cafes, and monthly tiffin providers at Law Gate.",
    "rules": [
      "4.3 ★ Google rating (12 reviews) at 474-475 Law Gate, Maheru",
      "Open 24 hours — flexible entry for LPU students",
      "Walking distance to Law Gate eateries & stationery hubs"
    ],
    "coverImage": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
    "panoramas": [
      {
        "label": "Bedroom",
        "url": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "28%",
            "y": "58%",
            "tag": "Sleeping Zone",
            "title": "Orthopedic Cot & Storage Box",
            "desc": "6×3 ft solid wood cot with 8-inch spring mattress & hydraulic storage."
          },
          {
            "x": "56%",
            "y": "42%",
            "tag": "Climate & Power",
            "title": "Split AC & Full DG Backup",
            "desc": "Inverter AC connected to 24/7 power backup."
          },
          {
            "x": "78%",
            "y": "52%",
            "tag": "Storage",
            "title": "Lockable Wooden Almirah",
            "desc": "Full-height 2-door individual wardrobe with mirror."
          }
        ]
      },
      {
        "label": "Study & Balcony",
        "url": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "35%",
            "y": "60%",
            "tag": "Workstation",
            "title": "Study Desk & Ergonomic Chair",
            "desc": "Wide study table with dual universal sockets & fiber Wi-Fi."
          },
          {
            "x": "70%",
            "y": "45%",
            "tag": "Balcony",
            "title": "Sit-Out Balcony",
            "desc": "Ventilated balcony overlooking Simar Enclave."
          }
        ]
      },
      {
        "label": "Washroom",
        "url": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "45%",
            "y": "50%",
            "tag": "Washroom",
            "title": "Attached Bath + 25L Geyser",
            "desc": "Instant hot water geyser for winters & regular housekeeping."
          }
        ]
      }
    ],
    "isDemo": true,
    "hasAC": true,
    "hasFood": false,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": false,
    "hasLaundry": false,
    "hasPowerBackup": true
  },
  {
    "id": "lpu-sunrise-pg",
    "name": "Sunrise PG",
    "neighborhood": "G-75, Law Gate Rd, near LPU, Rama Mandi / Maheru",
    "hub": "Rama Mandi",
    "nearestCampus": "LPU Law Gate Road",
    "distanceKm": 1.1,
    "occupancy": "Girls PG",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "monthlyRent": 8000,
    "securityDeposit": 5000,
    "curfew": "10:00 PM Curfew",
    "noCurfew": false,
    "rating": 5,
    "reviewsCount": 2,
    "phone": "080540 40890",
    "verificationStatus": "Demo Listing",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Sunrise+PG+G-75+Law+Gate+Rd+Maheru+Phagwara",
    "availableBeds": 3,
    "carpetArea": "215 sq.ft (15' × 14.3')",
    "amenities": [
      "3-Time Homely Mess",
      "High-Speed Wi-Fi",
      "Split AC",
      "Winter Geyser",
      "RO Water",
      "Laundry Facility"
    ],
    "mealSummary": "3-Time Homely Meals Included in Monthly Rent",
    "mealMenu": "Freshly cooked vegetarian meals with morning breakfast, lunch & dinner.",
    "rules": [
      "5.0 ★ Google rating at G-75 Law Gate Road",
      "10:00 PM gate curfew with resident caretaker",
      "1.1 km from LPU Law Gate"
    ],
    "coverImage": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80",
    "panoramas": [
      {
        "label": "Bedroom",
        "url": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "28%",
            "y": "58%",
            "tag": "Sleeping Zone",
            "title": "Orthopedic Cot & Storage Box",
            "desc": "6×3 ft solid wood cot with 8-inch spring mattress & hydraulic storage."
          },
          {
            "x": "56%",
            "y": "42%",
            "tag": "Climate & Power",
            "title": "Split AC & Full DG Backup",
            "desc": "Inverter AC connected to 24/7 power backup."
          },
          {
            "x": "78%",
            "y": "52%",
            "tag": "Storage",
            "title": "Lockable Wooden Almirah",
            "desc": "Full-height 2-door individual wardrobe with mirror."
          }
        ]
      },
      {
        "label": "Study & Balcony",
        "url": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "35%",
            "y": "60%",
            "tag": "Workstation",
            "title": "Study Desk & Ergonomic Chair",
            "desc": "Wide study table with dual universal sockets & fiber Wi-Fi."
          },
          {
            "x": "70%",
            "y": "45%",
            "tag": "Balcony",
            "title": "Sit-Out Balcony",
            "desc": "Ventilated balcony overlooking Simar Enclave."
          }
        ]
      },
      {
        "label": "Washroom",
        "url": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "45%",
            "y": "50%",
            "tag": "Washroom",
            "title": "Attached Bath + 25L Geyser",
            "desc": "Instant hot water geyser for winters & regular housekeeping."
          }
        ]
      }
    ],
    "isDemo": true,
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": false,
    "hasLaundry": true,
    "hasPowerBackup": false
  },
  {
    "id": "lpu-deo-niwas-phagwara",
    "name": "Deo Niwas Boys Hostel & PG",
    "neighborhood": "Satnampura, GT Road Corridor, Phagwara (Direct LPU Bus Route)",
    "hub": "Phagwara",
    "nearestCampus": "LPU Main Gate (GT Road)",
    "distanceKm": 4.8,
    "occupancy": "Boys PG",
    "sharingOptions": [
      "Single",
      "Double",
      "Triple"
    ],
    "monthlyRent": 6200,
    "securityDeposit": 4000,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.6,
    "reviewsCount": 29,
    "phone": "098140 61240",
    "verificationStatus": "Demo Listing",
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Deo+Niwas+Satnampura+Phagwara",
    "availableBeds": 6,
    "carpetArea": "255 sq.ft (17' × 15')",
    "amenities": [
      "3-Time Homely Mess",
      "Open 24 Hours",
      "High-Speed Wi-Fi",
      "Split AC",
      "Full DG Backup",
      "2-Wheeler Parking"
    ],
    "mealSummary": "3-Time Homely Punjabi Meals + Direct LPU Shuttle Stop (150m)",
    "mealMenu": "Peaceful residential neighborhood in Satnampura with direct LPU bus & auto access.",
    "rules": [
      "4.6 ★ Google rating (29 reviews) in Satnampura, Phagwara",
      "4.8 km via NH-44 GT Road — 8 mins by LPU shuttle/auto",
      "Zero brokerage direct owner management"
    ],
    "coverImage": "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
    "panoramas": [
      {
        "label": "Bedroom",
        "url": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "28%",
            "y": "58%",
            "tag": "Sleeping Zone",
            "title": "Orthopedic Cot & Storage Box",
            "desc": "6×3 ft solid wood cot with 8-inch spring mattress & hydraulic storage."
          },
          {
            "x": "56%",
            "y": "42%",
            "tag": "Climate & Power",
            "title": "Split AC & Full DG Backup",
            "desc": "Inverter AC connected to 24/7 power backup."
          },
          {
            "x": "78%",
            "y": "52%",
            "tag": "Storage",
            "title": "Lockable Wooden Almirah",
            "desc": "Full-height 2-door individual wardrobe with mirror."
          }
        ]
      },
      {
        "label": "Study & Balcony",
        "url": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "35%",
            "y": "60%",
            "tag": "Workstation",
            "title": "Study Desk & Ergonomic Chair",
            "desc": "Wide study table with dual universal sockets & fiber Wi-Fi."
          },
          {
            "x": "70%",
            "y": "45%",
            "tag": "Balcony",
            "title": "Sit-Out Balcony",
            "desc": "Ventilated balcony overlooking Simar Enclave."
          }
        ]
      },
      {
        "label": "Washroom",
        "url": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1800&q=80",
        "hotspots": [
          {
            "x": "45%",
            "y": "50%",
            "tag": "Washroom",
            "title": "Attached Bath + 25L Geyser",
            "desc": "Instant hot water geyser for winters & regular housekeeping."
          }
        ]
      }
    ],
    "isDemo": true,
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": false,
    "hasPowerBackup": true
  },
  {
    "id": "lpu-pg-royal-residency-pg",
    "name": "Royal Residency PG",
    "occupancy": "Boys PG",
    "hub": "Law Gate",
    "nearestCampus": "LPU Law Gate",
    "distanceKm": 0.4,
    "neighborhood": "Demo Plot #100, Law Gate, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 9000,
      "Double": 6000
    },
    "monthlyRent": 6000,
    "securityDeposit": 6000,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 15,
    "phone": "+91 987600000",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Royal%20Residency%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 2,
    "carpetArea": "220 sq.ft (14' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Law Gate",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-urban-nest-pg",
    "name": "Urban Nest PG",
    "occupancy": "Girls PG",
    "hub": "Green Valley Area",
    "nearestCampus": "LPU Green Valley Gate",
    "distanceKm": 0.78,
    "neighborhood": "Demo Plot #101, Green Valley Area, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 6300,
      "Triple": 4400
    },
    "monthlyRent": 4400,
    "securityDeposit": 4400,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 28,
    "phone": "+91 987600231",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Urban%20Nest%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 3,
    "carpetArea": "250 sq.ft (15' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Green Valley Area",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-green-valley-pg",
    "name": "Green Valley PG",
    "occupancy": "Boys PG",
    "hub": "Green Valley Area",
    "nearestCampus": "LPU Green Valley Gate",
    "distanceKm": 0.96,
    "neighborhood": "Demo Plot #102, Green Valley Area, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Single": 9700,
      "Double": 6500,
      "Triple": 4600
    },
    "monthlyRent": 4600,
    "securityDeposit": 4600,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 41,
    "phone": "+91 987600462",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Green%20Valley%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 4,
    "carpetArea": "280 sq.ft (16' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": false,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": false,
    "hasPowerBackup": true,
    "mealSummary": "Self-Cooking Kitchenette + Tiffin Delivery Service",
    "mealMenu": "Access to shared modular pantry with induction, RO water & refrigerator; local tiffins available.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Green Valley Area",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-comfort-stay-pg",
    "name": "Comfort Stay PG",
    "occupancy": "Girls PG",
    "hub": "LPU Main Gate Area",
    "nearestCampus": "LPU Main Gate (GT Road)",
    "distanceKm": 0.75,
    "neighborhood": "Demo Plot #103, LPU Main Gate Area, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 10100,
      "Double": 6800
    },
    "monthlyRent": 6800,
    "securityDeposit": 6800,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 54,
    "phone": "+91 987600693",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Comfort%20Stay%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 5,
    "carpetArea": "310 sq.ft (14' × 15')",
    "amenities": [
      "Air Cooler / Non-AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": false,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": false,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near LPU Main Gate Area",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-elite-living-pg",
    "name": "Elite Living PG",
    "occupancy": "Boys PG",
    "hub": "Law Gate",
    "nearestCampus": "LPU Law Gate",
    "distanceKm": 0.88,
    "neighborhood": "Demo Plot #104, Law Gate, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 7000,
      "Triple": 4900
    },
    "monthlyRent": 4900,
    "securityDeposit": 4900,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 67,
    "phone": "+91 987600924",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Elite%20Living%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 6,
    "carpetArea": "220 sq.ft (15' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": false,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Law Gate",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1540518614846-7ede433c4550?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-dream-home-pg",
    "name": "Dream Home PG",
    "occupancy": "Girls PG",
    "hub": "Chaheru",
    "nearestCampus": "LPU Gate 3 (Chaheru)",
    "distanceKm": 1.9,
    "neighborhood": "Demo Plot #105, Chaheru, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 10800,
      "Double": 7300
    },
    "monthlyRent": 7300,
    "securityDeposit": 7300,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 80,
    "phone": "+91 987601155",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Dream%20Home%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 2,
    "carpetArea": "250 sq.ft (16' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": true,
    "hasFood": false,
    "hasWifi": true,
    "hasAttachedBath": false,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "Self-Cooking Kitchenette + Tiffin Delivery Service",
    "mealMenu": "Access to shared modular pantry with induction, RO water & refrigerator; local tiffins available.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Chaheru",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-sunrise-residency",
    "name": "Sunrise Residency",
    "occupancy": "Boys PG",
    "hub": "Phagwara",
    "nearestCampus": "LPU Main Gate (Phagwara Side)",
    "distanceKm": 2.4,
    "neighborhood": "Demo Plot #106, Phagwara, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 7500,
      "Triple": 5300
    },
    "monthlyRent": 5300,
    "securityDeposit": 5300,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 18,
    "phone": "+91 987601386",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Sunrise%20Residency%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 3,
    "carpetArea": "280 sq.ft (14' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Semi-Furnished",
      "2-Wheeler / Car Parking",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Semi-Furnished",
    "hasParking": true,
    "hasLaundry": false,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Phagwara",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-campus-comfort-pg",
    "name": "Campus Comfort PG",
    "occupancy": "Girls PG",
    "hub": "Nearby University Road",
    "nearestCampus": "LPU Uni Road Access",
    "distanceKm": 0.9,
    "neighborhood": "Demo Plot #107, Nearby University Road, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Single": 11500,
      "Double": 7800,
      "Triple": 5500
    },
    "monthlyRent": 5500,
    "securityDeposit": 5500,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 31,
    "phone": "+91 987601617",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Campus%20Comfort%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 4,
    "carpetArea": "310 sq.ft (15' × 15')",
    "amenities": [
      "Air Cooler / Non-AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Unfurnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": false,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Unfurnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Nearby University Road",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-smart-stay-pg",
    "name": "Smart Stay PG",
    "occupancy": "Boys PG",
    "hub": "Chaheru",
    "nearestCampus": "LPU Gate 3 (Chaheru)",
    "distanceKm": 1.24,
    "neighborhood": "Demo Plot #108, Chaheru, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 11800,
      "Double": 8000
    },
    "monthlyRent": 8000,
    "securityDeposit": 8000,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 44,
    "phone": "+91 987601848",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Smart%20Stay%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 5,
    "carpetArea": "220 sq.ft (16' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": false,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": false,
    "mealSummary": "Self-Cooking Kitchenette + Tiffin Delivery Service",
    "mealMenu": "Access to shared modular pantry with induction, RO water & refrigerator; local tiffins available.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Chaheru",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-galaxy-boys-pg",
    "name": "Galaxy Boys PG",
    "occupancy": "Boys PG",
    "hub": "Law Gate",
    "nearestCampus": "LPU Law Gate",
    "distanceKm": 0.64,
    "neighborhood": "Demo Plot #109, Law Gate, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 8300,
      "Triple": 5800
    },
    "monthlyRent": 5800,
    "securityDeposit": 5800,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 57,
    "phone": "+91 987602079",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Galaxy%20Boys%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 6,
    "carpetArea": "250 sq.ft (14' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": false,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Law Gate",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-harmony-girls-pg",
    "name": "Harmony Girls PG",
    "occupancy": "Girls PG",
    "hub": "Law Gate",
    "nearestCampus": "LPU Law Gate",
    "distanceKm": 0.76,
    "neighborhood": "Demo Plot #110, Law Gate, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 12500,
      "Double": 8500
    },
    "monthlyRent": 8500,
    "securityDeposit": 8500,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 70,
    "phone": "+91 987602310",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Harmony%20Girls%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 2,
    "carpetArea": "280 sq.ft (15' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": false,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Law Gate",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-metro-luxury-living-pg",
    "name": "Metro Luxury Living PG",
    "occupancy": "Boys PG",
    "hub": "Phagwara",
    "nearestCampus": "LPU Main Gate (Phagwara Side)",
    "distanceKm": 4.15,
    "neighborhood": "Demo Plot #111, Phagwara, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 8800,
      "Triple": 6200
    },
    "monthlyRent": 6200,
    "securityDeposit": 6200,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 83,
    "phone": "+91 987602541",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Metro%20Luxury%20Living%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 3,
    "carpetArea": "310 sq.ft (16' × 15')",
    "amenities": [
      "Air Cooler / Non-AC",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": false,
    "hasFood": false,
    "hasWifi": false,
    "hasAttachedBath": false,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "Self-Cooking Kitchenette + Tiffin Delivery Service",
    "mealMenu": "Access to shared modular pantry with induction, RO water & refrigerator; local tiffins available.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Phagwara",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-scholars-den-pg",
    "name": "Scholars Den PG",
    "occupancy": "Boys PG",
    "hub": "Nearby University Road",
    "nearestCampus": "LPU Uni Road Access",
    "distanceKm": 0.7,
    "neighborhood": "Demo Plot #112, Nearby University Road, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Single": 13200,
      "Double": 9000,
      "Triple": 6400
    },
    "monthlyRent": 6400,
    "securityDeposit": 6400,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 21,
    "phone": "+91 987602772",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Scholars%20Den%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 4,
    "carpetArea": "220 sq.ft (14' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Nearby University Road",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-blossom-girls-pg",
    "name": "Blossom Girls PG",
    "occupancy": "Girls PG",
    "hub": "Green Valley Area",
    "nearestCampus": "LPU Green Valley Gate",
    "distanceKm": 1.14,
    "neighborhood": "Demo Plot #113, Green Valley Area, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 13600,
      "Double": 9300
    },
    "monthlyRent": 9300,
    "securityDeposit": 9300,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 34,
    "phone": "+91 987603003",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Blossom%20Girls%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 5,
    "carpetArea": "250 sq.ft (15' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": false,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Green Valley Area",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-prime-haven-pg",
    "name": "Prime Haven PG",
    "occupancy": "Boys PG",
    "hub": "LPU Main Gate Area",
    "nearestCampus": "LPU Main Gate (GT Road)",
    "distanceKm": 0.6,
    "neighborhood": "Demo Plot #114, LPU Main Gate Area, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 9500,
      "Triple": 6700
    },
    "monthlyRent": 6700,
    "securityDeposit": 6700,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 47,
    "phone": "+91 987603234",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Prime%20Haven%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 6,
    "carpetArea": "280 sq.ft (16' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "Attached Bathroom",
      "Semi-Furnished",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": false,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Semi-Furnished",
    "hasParking": false,
    "hasLaundry": false,
    "hasPowerBackup": true,
    "mealSummary": "Self-Cooking Kitchenette + Tiffin Delivery Service",
    "mealMenu": "Access to shared modular pantry with induction, RO water & refrigerator; local tiffins available.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near LPU Main Gate Area",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-oxford-student-stay-pg",
    "name": "Oxford Student Stay PG",
    "occupancy": "Boys PG",
    "hub": "Law Gate",
    "nearestCampus": "LPU Law Gate",
    "distanceKm": 0.52,
    "neighborhood": "Demo Plot #115, Law Gate, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 14300,
      "Double": 9800
    },
    "monthlyRent": 9800,
    "securityDeposit": 9800,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 60,
    "phone": "+91 987603465",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Oxford%20Student%20Stay%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 2,
    "carpetArea": "310 sq.ft (14' × 15')",
    "amenities": [
      "Air Cooler / Non-AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Unfurnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": false,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Unfurnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Law Gate",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-krishna-residency",
    "name": "Krishna Residency",
    "occupancy": "Girls PG",
    "hub": "Chaheru",
    "nearestCampus": "LPU Gate 3 (Chaheru)",
    "distanceKm": 1.68,
    "neighborhood": "Demo Plot #116, Chaheru, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 6200,
      "Triple": 4300
    },
    "monthlyRent": 4300,
    "securityDeposit": 4300,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 73,
    "phone": "+91 987603696",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Krishna%20Residency%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 3,
    "carpetArea": "220 sq.ft (15' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Chaheru",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-silver-oak-boys-pg",
    "name": "Silver Oak Boys PG",
    "occupancy": "Boys PG",
    "hub": "Nearby University Road",
    "nearestCampus": "LPU Uni Road Access",
    "distanceKm": 1.7,
    "neighborhood": "Demo Plot #117, Nearby University Road, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Single": 9500,
      "Double": 6500,
      "Triple": 4500
    },
    "monthlyRent": 4500,
    "securityDeposit": 4500,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 86,
    "phone": "+91 987603927",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Silver%20Oak%20Boys%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 4,
    "carpetArea": "250 sq.ft (16' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": true,
    "hasFood": false,
    "hasWifi": true,
    "hasAttachedBath": false,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "Self-Cooking Kitchenette + Tiffin Delivery Service",
    "mealMenu": "Access to shared modular pantry with induction, RO water & refrigerator; local tiffins available.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Nearby University Road",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-shivalik-girls-residency",
    "name": "Shivalik Girls Residency",
    "occupancy": "Girls PG",
    "hub": "Law Gate",
    "nearestCampus": "LPU Law Gate",
    "distanceKm": 0.88,
    "neighborhood": "Demo Plot #118, Law Gate, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 9800,
      "Double": 6700
    },
    "monthlyRent": 6700,
    "securityDeposit": 6700,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 24,
    "phone": "+91 987604158",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Shivalik%20Girls%20Residency%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 5,
    "carpetArea": "280 sq.ft (14' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": false,
    "hasPowerBackup": false,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Law Gate",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-apex-living-pg",
    "name": "Apex Living PG",
    "occupancy": "Boys PG",
    "hub": "Phagwara",
    "nearestCampus": "LPU Main Gate (Phagwara Side)",
    "distanceKm": 2.75,
    "neighborhood": "Demo Plot #119, Phagwara, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 7000,
      "Triple": 4800
    },
    "monthlyRent": 4800,
    "securityDeposit": 4800,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 37,
    "phone": "+91 987604389",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Apex%20Living%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 6,
    "carpetArea": "310 sq.ft (15' × 15')",
    "amenities": [
      "Air Cooler / Non-AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": false,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": false,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Phagwara",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-golden-palms-pg",
    "name": "Golden Palms PG",
    "occupancy": "Girls PG",
    "hub": "LPU Main Gate Area",
    "nearestCampus": "LPU Main Gate (GT Road)",
    "distanceKm": 0.3,
    "neighborhood": "Demo Plot #120, LPU Main Gate Area, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 10500,
      "Double": 7200
    },
    "monthlyRent": 7200,
    "securityDeposit": 7200,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 50,
    "phone": "+91 987604620",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Golden%20Palms%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 2,
    "carpetArea": "220 sq.ft (16' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": false,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "Self-Cooking Kitchenette + Tiffin Delivery Service",
    "mealMenu": "Access to shared modular pantry with induction, RO water & refrigerator; local tiffins available.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near LPU Main Gate Area",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-heritage-court-pg",
    "name": "Heritage Court PG",
    "occupancy": "Boys PG",
    "hub": "Green Valley Area",
    "nearestCampus": "LPU Green Valley Gate",
    "distanceKm": 0.78,
    "neighborhood": "Demo Plot #121, Green Valley Area, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 7500,
      "Triple": 5200
    },
    "monthlyRent": 5200,
    "securityDeposit": 5200,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 63,
    "phone": "+91 987604851",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Heritage%20Court%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 3,
    "carpetArea": "250 sq.ft (14' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Green Valley Area",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-phoenix-boys-hostel-pg",
    "name": "Phoenix Boys Hostel & PG",
    "occupancy": "Boys PG",
    "hub": "Chaheru",
    "nearestCampus": "LPU Gate 3 (Chaheru)",
    "distanceKm": 1.68,
    "neighborhood": "Demo Plot #122, Chaheru, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Single": 11200,
      "Double": 7700,
      "Triple": 5400
    },
    "monthlyRent": 5400,
    "securityDeposit": 5400,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 76,
    "phone": "+91 987605082",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Phoenix%20Boys%20Hostel%20%26%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 4,
    "carpetArea": "280 sq.ft (15' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Semi-Furnished",
      "2-Wheeler / Car Parking",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Semi-Furnished",
    "hasParking": true,
    "hasLaundry": false,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Chaheru",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-tulsi-girls-haven-pg",
    "name": "Tulsi Girls Haven PG",
    "occupancy": "Girls PG",
    "hub": "Phagwara",
    "nearestCampus": "LPU Main Gate (Phagwara Side)",
    "distanceKm": 4.15,
    "neighborhood": "Demo Plot #123, Phagwara, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 11600,
      "Double": 8000
    },
    "monthlyRent": 8000,
    "securityDeposit": 8000,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 89,
    "phone": "+91 987605313",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Tulsi%20Girls%20Haven%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 5,
    "carpetArea": "310 sq.ft (16' × 15')",
    "amenities": [
      "Air Cooler / Non-AC",
      "Unfurnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": false,
    "hasFood": false,
    "hasWifi": false,
    "hasAttachedBath": false,
    "furnishedStatus": "Unfurnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": false,
    "mealSummary": "Self-Cooking Kitchenette + Tiffin Delivery Service",
    "mealMenu": "Access to shared modular pantry with induction, RO water & refrigerator; local tiffins available.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Phagwara",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-grand-vista-pg",
    "name": "Grand Vista PG",
    "occupancy": "Boys PG",
    "hub": "Law Gate",
    "nearestCampus": "LPU Law Gate",
    "distanceKm": 0.76,
    "neighborhood": "Demo Plot #124, Law Gate, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 8200,
      "Triple": 5700
    },
    "monthlyRent": 5700,
    "securityDeposit": 5700,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 27,
    "phone": "+91 987605544",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Grand%20Vista%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 6,
    "carpetArea": "220 sq.ft (14' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": false,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Law Gate",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-alpine-heights-pg",
    "name": "Alpine Heights PG",
    "occupancy": "Girls PG",
    "hub": "Green Valley Area",
    "nearestCampus": "LPU Green Valley Gate",
    "distanceKm": 0.6,
    "neighborhood": "Demo Plot #125, Green Valley Area, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 12300,
      "Double": 8500
    },
    "monthlyRent": 8500,
    "securityDeposit": 8500,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 40,
    "phone": "+91 987605775",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Alpine%20Heights%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 2,
    "carpetArea": "250 sq.ft (15' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Green Valley Area",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-blue-bells-girls-pg",
    "name": "Blue Bells Girls PG",
    "occupancy": "Girls PG",
    "hub": "LPU Main Gate Area",
    "nearestCampus": "LPU Main Gate (GT Road)",
    "distanceKm": 0.6,
    "neighborhood": "Demo Plot #126, LPU Main Gate Area, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 8700,
      "Triple": 6100
    },
    "monthlyRent": 6100,
    "securityDeposit": 6100,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 53,
    "phone": "+91 987606006",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Blue%20Bells%20Girls%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 3,
    "carpetArea": "280 sq.ft (16' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": false,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": false,
    "hasPowerBackup": true,
    "mealSummary": "Self-Cooking Kitchenette + Tiffin Delivery Service",
    "mealMenu": "Access to shared modular pantry with induction, RO water & refrigerator; local tiffins available.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near LPU Main Gate Area",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-serene-living-pg",
    "name": "Serene Living PG",
    "occupancy": "Girls PG",
    "hub": "Nearby University Road",
    "nearestCampus": "LPU Uni Road Access",
    "distanceKm": 1.3,
    "neighborhood": "Demo Plot #127, Nearby University Road, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Single": 13000,
      "Double": 9000,
      "Triple": 6300
    },
    "monthlyRent": 6300,
    "securityDeposit": 6300,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 66,
    "phone": "+91 987606237",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Serene%20Living%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 4,
    "carpetArea": "310 sq.ft (14' × 15')",
    "amenities": [
      "Air Cooler / Non-AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": false,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Nearby University Road",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-starlight-boys-pg",
    "name": "Starlight Boys PG",
    "occupancy": "Boys PG",
    "hub": "Chaheru",
    "nearestCampus": "LPU Gate 3 (Chaheru)",
    "distanceKm": 1.68,
    "neighborhood": "Demo Plot #128, Chaheru, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 13300,
      "Double": 9200
    },
    "monthlyRent": 9200,
    "securityDeposit": 9200,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 79,
    "phone": "+91 987606468",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Starlight%20Boys%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 5,
    "carpetArea": "220 sq.ft (15' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": false,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Chaheru",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-olive-garden-residency",
    "name": "Olive Garden Residency",
    "occupancy": "Boys PG",
    "hub": "Nearby University Road",
    "nearestCampus": "LPU Uni Road Access",
    "distanceKm": 1.7,
    "neighborhood": "Demo Plot #129, Nearby University Road, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 9500,
      "Triple": 6600
    },
    "monthlyRent": 6600,
    "securityDeposit": 6600,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 17,
    "phone": "+91 987606699",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Olive%20Garden%20Residency%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 6,
    "carpetArea": "250 sq.ft (16' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "Furnished",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": true,
    "hasFood": false,
    "hasWifi": true,
    "hasAttachedBath": false,
    "furnishedStatus": "Furnished",
    "hasParking": false,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "Self-Cooking Kitchenette + Tiffin Delivery Service",
    "mealMenu": "Access to shared modular pantry with induction, RO water & refrigerator; local tiffins available.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Nearby University Road",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1540518614846-7ede433c4550?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-regal-palms-pg",
    "name": "Regal Palms PG",
    "occupancy": "Girls PG",
    "hub": "Phagwara",
    "nearestCampus": "LPU Main Gate (Phagwara Side)",
    "distanceKm": 2.4,
    "neighborhood": "Demo Plot #130, Phagwara, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 14000,
      "Double": 9700
    },
    "monthlyRent": 9700,
    "securityDeposit": 9700,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 30,
    "phone": "+91 987606930",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Regal%20Palms%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 2,
    "carpetArea": "280 sq.ft (14' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Semi-Furnished",
      "2-Wheeler / Car Parking",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Semi-Furnished",
    "hasParking": true,
    "hasLaundry": false,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Phagwara",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-lotus-blossom-girls-pg",
    "name": "Lotus Blossom Girls PG",
    "occupancy": "Girls PG",
    "hub": "Law Gate",
    "nearestCampus": "LPU Law Gate",
    "distanceKm": 0.76,
    "neighborhood": "Demo Plot #131, Law Gate, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 6200,
      "Triple": 7000
    },
    "monthlyRent": 7000,
    "securityDeposit": 7000,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 43,
    "phone": "+91 987607161",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Lotus%20Blossom%20Girls%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 3,
    "carpetArea": "310 sq.ft (15' × 15')",
    "amenities": [
      "Air Cooler / Non-AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Unfurnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": false,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Unfurnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Law Gate",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-falcon-nest-boys-pg",
    "name": "Falcon Nest Boys PG",
    "occupancy": "Boys PG",
    "hub": "LPU Main Gate Area",
    "nearestCampus": "LPU Main Gate (GT Road)",
    "distanceKm": 0.3,
    "neighborhood": "Demo Plot #132, LPU Main Gate Area, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Single": 9200,
      "Double": 6400,
      "Triple": 4400
    },
    "monthlyRent": 4400,
    "securityDeposit": 4400,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 56,
    "phone": "+91 987607392",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Falcon%20Nest%20Boys%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 4,
    "carpetArea": "220 sq.ft (16' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": false,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "Self-Cooking Kitchenette + Tiffin Delivery Service",
    "mealMenu": "Access to shared modular pantry with induction, RO water & refrigerator; local tiffins available.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near LPU Main Gate Area",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-maple-leaf-pg",
    "name": "Maple Leaf PG",
    "occupancy": "Girls PG",
    "hub": "Chaheru",
    "nearestCampus": "LPU Gate 3 (Chaheru)",
    "distanceKm": 1.46,
    "neighborhood": "Demo Plot #133, Chaheru, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 9600,
      "Double": 6700
    },
    "monthlyRent": 6700,
    "securityDeposit": 6700,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 69,
    "phone": "+91 987607623",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Maple%20Leaf%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 5,
    "carpetArea": "250 sq.ft (14' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": false,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Chaheru",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-signature-comfort-pg",
    "name": "Signature Comfort PG",
    "occupancy": "Boys PG",
    "hub": "Green Valley Area",
    "nearestCampus": "LPU Green Valley Gate",
    "distanceKm": 1.32,
    "neighborhood": "Demo Plot #134, Green Valley Area, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 6900,
      "Triple": 4700
    },
    "monthlyRent": 4700,
    "securityDeposit": 4700,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 82,
    "phone": "+91 987607854",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Signature%20Comfort%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 6,
    "carpetArea": "280 sq.ft (15' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": false,
    "hasLaundry": false,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Green Valley Area",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-ivy-league-student-residence",
    "name": "Ivy League Student Residence",
    "occupancy": "Boys PG",
    "hub": "Law Gate",
    "nearestCampus": "LPU Law Gate",
    "distanceKm": 0.4,
    "neighborhood": "Demo Plot #135, Law Gate, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 10300,
      "Double": 7200
    },
    "monthlyRent": 7200,
    "securityDeposit": 7200,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 20,
    "phone": "+91 987608085",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Ivy%20League%20Student%20Residence%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 2,
    "carpetArea": "310 sq.ft (16' × 15')",
    "amenities": [
      "Air Cooler / Non-AC",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": false,
    "hasFood": false,
    "hasWifi": false,
    "hasAttachedBath": false,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "Self-Cooking Kitchenette + Tiffin Delivery Service",
    "mealMenu": "Access to shared modular pantry with induction, RO water & refrigerator; local tiffins available.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Law Gate",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-saraswati-girls-home-pg",
    "name": "Saraswati Girls Home PG",
    "occupancy": "Girls PG",
    "hub": "Nearby University Road",
    "nearestCampus": "LPU Uni Road Access",
    "distanceKm": 0.7,
    "neighborhood": "Demo Plot #136, Nearby University Road, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 7400,
      "Triple": 5100
    },
    "monthlyRent": 5100,
    "securityDeposit": 5100,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 33,
    "phone": "+91 987608316",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Saraswati%20Girls%20Home%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 3,
    "carpetArea": "220 sq.ft (14' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Nearby University Road",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-punjab-pride-boys-pg",
    "name": "Punjab Pride Boys PG",
    "occupancy": "Boys PG",
    "hub": "Phagwara",
    "nearestCampus": "LPU Main Gate (Phagwara Side)",
    "distanceKm": 2.75,
    "neighborhood": "Demo Plot #137, Phagwara, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Single": 11000,
      "Double": 7700,
      "Triple": 5300
    },
    "monthlyRent": 5300,
    "securityDeposit": 5300,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 46,
    "phone": "+91 987608547",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Punjab%20Pride%20Boys%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 4,
    "carpetArea": "250 sq.ft (15' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Phagwara",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-cyber-park-living-pg",
    "name": "Cyber Park Living PG",
    "occupancy": "Boys PG",
    "hub": "Chaheru",
    "nearestCampus": "LPU Gate 3 (Chaheru)",
    "distanceKm": 1.24,
    "neighborhood": "Demo Plot #138, Chaheru, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 11300,
      "Double": 7900
    },
    "monthlyRent": 7900,
    "securityDeposit": 7900,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 59,
    "phone": "+91 987608778",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Cyber%20Park%20Living%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 5,
    "carpetArea": "280 sq.ft (16' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "Attached Bathroom",
      "Semi-Furnished",
      "2-Wheeler / Car Parking",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": false,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Semi-Furnished",
    "hasParking": true,
    "hasLaundry": false,
    "hasPowerBackup": false,
    "mealSummary": "Self-Cooking Kitchenette + Tiffin Delivery Service",
    "mealMenu": "Access to shared modular pantry with induction, RO water & refrigerator; local tiffins available.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Chaheru",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-rosewood-girls-pg",
    "name": "Rosewood Girls PG",
    "occupancy": "Girls PG",
    "hub": "Green Valley Area",
    "nearestCampus": "LPU Green Valley Gate",
    "distanceKm": 1.32,
    "neighborhood": "Demo Plot #139, Green Valley Area, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 8200,
      "Triple": 5600
    },
    "monthlyRent": 5600,
    "securityDeposit": 5600,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 72,
    "phone": "+91 987609009",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Rosewood%20Girls%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 6,
    "carpetArea": "310 sq.ft (14' × 15')",
    "amenities": [
      "Air Cooler / Non-AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Unfurnished",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": false,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Unfurnished",
    "hasParking": false,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Green Valley Area",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-zen-haven-student-pg",
    "name": "Zen Haven Student PG",
    "occupancy": "Boys PG",
    "hub": "Nearby University Road",
    "nearestCampus": "LPU Uni Road Access",
    "distanceKm": 1.5,
    "neighborhood": "Demo Plot #140, Nearby University Road, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 12000,
      "Double": 8400
    },
    "monthlyRent": 8400,
    "securityDeposit": 8400,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 85,
    "phone": "+91 987609240",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Zen%20Haven%20Student%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 2,
    "carpetArea": "220 sq.ft (15' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Nearby University Road",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-paramount-living-pg",
    "name": "Paramount Living PG",
    "occupancy": "Girls PG",
    "hub": "LPU Main Gate Area",
    "nearestCampus": "LPU Main Gate (GT Road)",
    "distanceKm": 0.45,
    "neighborhood": "Demo Plot #141, LPU Main Gate Area, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 8700,
      "Triple": 6000
    },
    "monthlyRent": 6000,
    "securityDeposit": 6000,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 23,
    "phone": "+91 987609471",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Paramount%20Living%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 3,
    "carpetArea": "250 sq.ft (16' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": true,
    "hasFood": false,
    "hasWifi": true,
    "hasAttachedBath": false,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "Self-Cooking Kitchenette + Tiffin Delivery Service",
    "mealMenu": "Access to shared modular pantry with induction, RO water & refrigerator; local tiffins available.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near LPU Main Gate Area",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-sapphire-stay-pg",
    "name": "Sapphire Stay PG",
    "occupancy": "Boys PG",
    "hub": "Phagwara",
    "nearestCampus": "LPU Main Gate (Phagwara Side)",
    "distanceKm": 2.4,
    "neighborhood": "Demo Plot #142, Phagwara, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Single": 12700,
      "Double": 8900,
      "Triple": 6200
    },
    "monthlyRent": 6200,
    "securityDeposit": 6200,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 36,
    "phone": "+91 987609702",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Sapphire%20Stay%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 4,
    "carpetArea": "280 sq.ft (14' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": false,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Phagwara",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-mayflower-girls-pg",
    "name": "Mayflower Girls PG",
    "occupancy": "Girls PG",
    "hub": "Law Gate",
    "nearestCampus": "LPU Law Gate",
    "distanceKm": 0.52,
    "neighborhood": "Demo Plot #143, Law Gate, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 13100,
      "Double": 9200
    },
    "monthlyRent": 9200,
    "securityDeposit": 9200,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 49,
    "phone": "+91 987609933",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Mayflower%20Girls%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 5,
    "carpetArea": "310 sq.ft (15' × 15')",
    "amenities": [
      "Air Cooler / Non-AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": false,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": false,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Law Gate",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-vanguard-boys-pg",
    "name": "Vanguard Boys PG",
    "occupancy": "Boys PG",
    "hub": "Chaheru",
    "nearestCampus": "LPU Gate 3 (Chaheru)",
    "distanceKm": 1.24,
    "neighborhood": "Demo Plot #144, Chaheru, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 9400,
      "Triple": 6500
    },
    "monthlyRent": 6500,
    "securityDeposit": 6500,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 62,
    "phone": "+91 987610164",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Vanguard%20Boys%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 6,
    "carpetArea": "220 sq.ft (16' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "Attached Bathroom",
      "Furnished",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": false,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": false,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "Self-Cooking Kitchenette + Tiffin Delivery Service",
    "mealMenu": "Access to shared modular pantry with induction, RO water & refrigerator; local tiffins available.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Chaheru",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-cozy-corner-student-stay",
    "name": "Cozy Corner Student Stay",
    "occupancy": "Girls PG",
    "hub": "Nearby University Road",
    "nearestCampus": "LPU Uni Road Access",
    "distanceKm": 1.3,
    "neighborhood": "Demo Plot #145, Nearby University Road, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 13800,
      "Double": 9700
    },
    "monthlyRent": 9700,
    "securityDeposit": 9700,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 75,
    "phone": "+91 987610395",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Cozy%20Corner%20Student%20Stay%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 2,
    "carpetArea": "250 sq.ft (14' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Nearby University Road",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-lavender-mist-girls-pg",
    "name": "Lavender Mist Girls PG",
    "occupancy": "Girls PG",
    "hub": "Green Valley Area",
    "nearestCampus": "LPU Green Valley Gate",
    "distanceKm": 0.78,
    "neighborhood": "Demo Plot #146, Green Valley Area, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 6100,
      "Triple": 6900
    },
    "monthlyRent": 6900,
    "securityDeposit": 6900,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 88,
    "phone": "+91 987610626",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Lavender%20Mist%20Girls%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 3,
    "carpetArea": "280 sq.ft (15' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Semi-Furnished",
      "2-Wheeler / Car Parking",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Semi-Furnished",
    "hasParking": true,
    "hasLaundry": false,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Green Valley Area",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-horizon-crest-pg",
    "name": "Horizon Crest PG",
    "occupancy": "Boys PG",
    "hub": "LPU Main Gate Area",
    "nearestCampus": "LPU Main Gate (GT Road)",
    "distanceKm": 0.75,
    "neighborhood": "Demo Plot #147, LPU Main Gate Area, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Single": 14500,
      "Double": 6400,
      "Triple": 4300
    },
    "monthlyRent": 4300,
    "securityDeposit": 4300,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 26,
    "phone": "+91 987610857",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Horizon%20Crest%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 4,
    "carpetArea": "310 sq.ft (16' × 15')",
    "amenities": [
      "Air Cooler / Non-AC",
      "Unfurnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": false,
    "hasFood": false,
    "hasWifi": false,
    "hasAttachedBath": false,
    "furnishedStatus": "Unfurnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "Self-Cooking Kitchenette + Tiffin Delivery Service",
    "mealMenu": "Access to shared modular pantry with induction, RO water & refrigerator; local tiffins available.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near LPU Main Gate Area",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-nirvana-student-residency",
    "name": "Nirvana Student Residency",
    "occupancy": "Girls PG",
    "hub": "Phagwara",
    "nearestCampus": "LPU Main Gate (Phagwara Side)",
    "distanceKm": 2.4,
    "neighborhood": "Demo Plot #148, Phagwara, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Single",
      "Double"
    ],
    "pricingBySharing": {
      "Single": 9300,
      "Double": 6600
    },
    "monthlyRent": 6600,
    "securityDeposit": 6600,
    "curfew": "Open 24 Hours",
    "noCurfew": true,
    "rating": 4.2,
    "reviewsCount": 39,
    "phone": "+91 987611088",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Nirvana%20Student%20Residency%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 5,
    "carpetArea": "220 sq.ft (14' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "2-Wheeler / Car Parking",
      "Laundry Facility",
      "Winter Geyser",
      "RO Drinking Water",
      "Open 24 Hours"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": true,
    "hasLaundry": true,
    "hasPowerBackup": false,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Girls PG near Phagwara",
      "24/7 entry permitted for LPU hackathons & library nights",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  },
  {
    "id": "lpu-pg-kingston-manor-pg",
    "name": "Kingston Manor PG",
    "occupancy": "Boys PG",
    "hub": "Law Gate",
    "nearestCampus": "LPU Law Gate",
    "distanceKm": 0.4,
    "neighborhood": "Demo Plot #149, Law Gate, near LPU Campus, Phagwara, Punjab 144411 (Demo Location)",
    "sharingOptions": [
      "Double",
      "Triple"
    ],
    "pricingBySharing": {
      "Double": 6900,
      "Triple": 4600
    },
    "monthlyRent": 4600,
    "securityDeposit": 4600,
    "curfew": "10:30 PM Curfew",
    "noCurfew": false,
    "rating": 4.2,
    "reviewsCount": 52,
    "phone": "+91 987611319",
    "verificationStatus": "Demo Listing",
    "isDemo": true,
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Kingston%20Manor%20PG%20LPU%20Phagwara%20Punjab%20Demo",
    "availableBeds": 6,
    "carpetArea": "250 sq.ft (15' × 15')",
    "amenities": [
      "Split AC",
      "High-Speed Wi-Fi",
      "3-Time Homely Mess",
      "Attached Bathroom",
      "Furnished",
      "Laundry Facility",
      "Full DG Backup",
      "Winter Geyser",
      "RO Drinking Water"
    ],
    "hasAC": true,
    "hasFood": true,
    "hasWifi": true,
    "hasAttachedBath": true,
    "furnishedStatus": "Furnished",
    "hasParking": false,
    "hasLaundry": true,
    "hasPowerBackup": true,
    "mealSummary": "3-Time Homely Punjabi & North Indian Mess Included",
    "mealMenu": "Breakfast (Aloo/Paneer Parathas, Tea), Dal Tadka, Seasonal Veggies, Rotis, Rice & Curd.",
    "rules": [
      "Fictional demo PG accommodation for Boys PG near Law Gate",
      "Gate closes at 10:30 PM; biometric attendance logging",
      "Zero brokerage student direct booking"
    ],
    "coverImage": "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80",
    "panoramas": []
  }
];

// Guarantee 360° panoramas for any property without explicit panoramas
PROPERTIES.forEach(p => {
  if (!p.panoramas || p.panoramas.length === 0) {
    p.panoramas = PROPERTIES[0].panoramas;
  }
});

if (typeof window !== 'undefined') {
  window.PROPERTIES = PROPERTIES;
}
if (typeof module !== 'undefined') {
  module.exports = PROPERTIES;
}
