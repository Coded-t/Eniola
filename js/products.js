// Sample product data
const products = [
    {
        id: 1,
        name: "boAt Airdopes 111",
        price: 1299.00,
        originalPrice: 2990.00,
        rating: 4.5,
        reviews: 128,
        category: "airpodes",
        image: "images/products/airpodes/boAt Airdopes 111 1.webp",
        images: [
            "images/products/airpodes/boAt Airdopes 111 1.webp",
            "images/products/airpodes/boAt Airdopes 111 2.webp",
            "images/products/airpodes/boAt Airdopes 111 3.webp",
            "images/products/airpodes/boAt Airdopes 111 4.webp"
        ],
        description: "High-quality wireless Bluetooth earbuds with noise cancellation, 30-hour battery life, and premium sound quality.",
        features: ["Active Noise Cancellation", "30-hour Battery Life", "Bluetooth 5.0", "Comfortable Design"],
        inStock: true,
        stockQuantity: 25
    },
    {
        id: 2,
        name: "boAt Airdopes 115",
        price: 1499.00,
        originalPrice: 2990.00,
        rating: 4.3,
        reviews: 89,
        category: "airpodes",
        image: "images/products/airpodes/boAt Airdopes 115 1.webp",
        images: [
            "images/products/airpodes/boAt Airdopes 115 1.webp",
            "images/products/airpodes/boAt Airdopes 115 2.webp"
        ],
        description: "Advanced wireless earbuds with heart rate monitor, GPS, and multiple sports modes.",
        features: ["Heart Rate Monitor", "GPS Tracking", "Water Resistant", "Multiple Sports Modes"],
        inStock: true,
        stockQuantity: 15
    },
    {
        id: 3,
        name: "realme 7 Pro (Mirror Silver, 128 GB)",
        price: 19999.00,
        originalPrice: 22999.00,
        rating: 4.0,
        reviews: 45,
        category: "mobile",
        image: "images/products/mobile/realme 7 Pro (Mirror Silver, 128 GB) (6 GB RAM) 1.webp",
        images: [
            "images/products/mobile/realme 7 Pro (Mirror Silver, 128 GB) (6 GB RAM) 1.webp",
            "images/products/mobile/realme 7 Pro (Mirror Silver, 128 GB) (6 GB RAM) 2.webp",
            "images/products/mobile/realme 7 Pro (Mirror Silver, 128 GB) (6 GB RAM) 3.webp",
            "images/products/mobile/realme 7 Pro (Mirror Silver, 128 GB) (6 GB RAM) 4.webp"
        ],
        description: "Comfortable smartphone with 100% quality camera available in multiple colors and sizes.",
        features: ["100% Quality", "Multiple Colors", "Machine Washable", "Comfortable Fit"],
        inStock: true,
        stockQuantity: 50
    },
    {
        id: 4,
        name: "SAMSUNG Galaxy A03 (Black, 32 GB)",
        price: 7999.00,
        originalPrice: 9999.00,
        rating: 4.7,
        reviews: 203,
        category: "mobile",
        image: "images/products/mobile/SAMSUNG Galaxy A03 (Black, 32 GB) (3 GB RAM) 1.webp",
        images: [
            "images/products/mobile/SAMSUNG Galaxy A03 (Black, 32 GB) (3 GB RAM) 1.webp",
            "images/products/mobile/SAMSUNG Galaxy A03 (Black, 32 GB) (3 GB RAM) 2.webp",
            "images/products/mobile/SAMSUNG Galaxy A03 (Black, 32 GB) (3 GB RAM) 3.webp",
            "images/products/mobile/SAMSUNG Galaxy A03 (Black, 32 GB) (3 GB RAM) 4.webp"
        ],
        description: "Professional smartphone with advanced features and support for all terrains.",
        features: ["Advanced Features", "Breathable Material", "Lightweight Design", "Durable Build"],
        inStock: true,
        stockQuantity: 30
    },
    {
        id: 5,
        name: "Canon EOS 5D Mark IV 30.4 MP Digital SLR Camera",
        price: 249999.00,
        originalPrice: 299999.00,
        rating: 4.2,
        reviews: 67,
        category: "camera",
        image: "images/products/camera/Canon EOS 5D Mark IV 30.4 MP Digital SLR Camera (Black) + EF 24-105mm is II USM Lens Kit 1.jpg",
        images: [
            "images/products/camera/Canon EOS 5D Mark IV 30.4 MP Digital SLR Camera (Black) + EF 24-105mm is II USM Lens Kit 1.jpg",
            "images/products/camera/Canon EOS 5D Mark IV 30.4 MP Digital SLR Camera (Black) + EF 24-105mm is II USM Lens Kit 2.jpg",
            "images/products/camera/Canon EOS 5D Mark IV 30.4 MP Digital SLR Camera (Black) + EF 24-105mm is II USM Lens Kit 3.jpg",
            "images/products/camera/Canon EOS 5D Mark IV 30.4 MP Digital SLR Camera (Black) + EF 24-105mm is II USM Lens Kit 4.jpg"
        ],
        description: "Durable camera with brass fittings and kink-resistant design.",
        features: ["Kink Resistant", "Brass Fittings", "50ft Length", "Weather Resistant"],
        inStock: true,
        stockQuantity: 20
    },
    {
        id: 6,
        name: "acer I Series 127 cm (50 inch) Ultra HD (4K) LED Smart Android TV",
        price: 34999.00,
        originalPrice: 49999.00,
        rating: 4.4,
        reviews: 156,
        category: "TV",
        image: "images/products/TV/acer I Series 127 cm (50 inch) Ultra HD (4K) LED Smart Android TV with Android 11, 30W Dolby Audio, MEMC (2022 Model) (AR50AR2851UDFL) 1.webp",
        images: [
            "images/products/TV/acer I Series 127 cm (50 inch) Ultra HD (4K) LED Smart Android TV with Android 11, 30W Dolby Audio, MEMC (2022 Model) (AR50AR2851UDFL) 1.webp",
            "images/products/TV/acer I Series 127 cm (50 inch) Ultra HD (4K) LED Smart Android TV with Android 11, 30W Dolby Audio, MEMC (2022 Model) (AR50AR2851UDFL) 2.webp",
            "images/products/TV/acer I Series 127 cm (50 inch) Ultra HD (4K) LED Smart Android TV with Android 11, 30W Dolby Audio, MEMC (2022 Model) (AR50AR2851UDFL) 3.webp",
            "images/products/TV/acer I Series 127 cm (50 inch) Ultra HD (4K) LED Smart Android TV with Android 11, 30W Dolby Audio, MEMC (2022 Model) (AR50AR2851UDFL) 4.webp"
        ],
        description: "Programmable TV with thermal carafe and auto-shutoff feature.",
        features: ["Programmable Timer", "Thermal Carafe", "Auto Shutoff", "12-Cup Capacity"],
        inStock: true,
        stockQuantity: 12
    },
    {
        id: 7,
        name: "boAt Airdopes 131",
        price: 1299.00,
        originalPrice: 2990.00,
        rating: 4.6,
        reviews: 94,
        category: "airpodes",
        image: "images/products/airpodes/boAt Airdopes 131 1.webp",
        images: [
            "images/products/airpodes/boAt Airdopes 131 1.webp",
            "images/products/airpodes/boAt Airdopes 131 2.webp",
            "images/products/airpodes/boAt Airdopes 131 3.webp",
            "images/products/airpodes/boAt Airdopes 131 4.webp"
        ],
        description: "Non-slip earbuds with carrying strap and alignment guides.",
        features: ["Non-Slip Surface", "Carrying Strap", "Alignment Guides", "Eco-Friendly Material"],
        inStock: true,
        stockQuantity: 35
    },
    {
        id: 8,
        name: "SAMSUNG Galaxy A13 (Blue, 128 GB)",
        price: 14999.00,
        originalPrice: 19999.00,
        rating: 4.1,
        reviews: 78,
        category: "mobile",
        image: "images/products/mobile/SAMSUNG Galaxy A13 (Blue, 128 GB) (6 GB RAM) 1.webp",
        images: [
            "images/products/mobile/SAMSUNG Galaxy A13 (Blue, 128 GB) (6 GB RAM) 1.webp",
            "images/products/mobile/SAMSUNG Galaxy A13 (Blue, 128 GB) (6 GB RAM) 2.webp",
            "images/products/mobile/SAMSUNG Galaxy A13 (Blue, 128 GB) (6 GB RAM) 3.webp",
            "images/products/mobile/SAMSUNG Galaxy A13 (Blue, 128 GB) (6 GB RAM) 4.webp"
        ],
        description: "Classic fit smartphone with comfortable stretch and modern styling.",
        features: ["Stretch Denim", "Classic Fit", "Multiple Sizes", "Machine Washable"],
        inStock: true,
        stockQuantity: 40
    },
    {
        id: 9,
        name: "PHILIPS BT1232-15 Trimmer",
        price: 899.00,
        originalPrice: 1299.00,
        rating: 4.3,
        reviews: 156,
        category: "trimmers",
        image: "images/products/trimmers/PHILIPS BT1232-15 Trimmer 30 mins Runtime 3 Length Settings (Blue) 1.webp",
        images: [
            "images/products/trimmers/PHILIPS BT1232-15 Trimmer 30 mins Runtime 3 Length Settings (Blue) 1.webp",
            "images/products/trimmers/PHILIPS BT1232-15 Trimmer 30 mins Runtime 3 Length Settings (Blue) 2.webp",
            "images/products/trimmers/PHILIPS BT1232-15 Trimmer 30 mins Runtime 3 Length Settings (Blue) 3.webp",
            "images/products/trimmers/PHILIPS BT1232-15 Trimmer 30 mins Runtime 3 Length Settings (Blue) 4.webp"
        ],
        description: "Professional hair trimmer with 30 mins runtime and 3 length settings.",
        features: ["30 mins Runtime", "3 Length Settings", "Cordless Operation", "Easy to Clean"],
        inStock: true,
        stockQuantity: 45
    },
    {
        id: 10,
        name: "PHILIPS BT3101-15 Trimmer",
        price: 1199.00,
        originalPrice: 1599.00,
        rating: 4.5,
        reviews: 89,
        category: "trimmers",
        image: "images/products/trimmers/PHILIPS BT3101-15 Trimmer 45 min Runtime 10 Length Settings (Black, White) 1.webp",
        images: [
            "images/products/trimmers/PHILIPS BT3101-15 Trimmer 45 min Runtime 10 Length Settings (Black, White) 1.webp",
            "images/products/trimmers/PHILIPS BT3101-15 Trimmer 45 min Runtime 10 Length Settings (Black, White) 2.jpeg",
            "images/products/trimmers/PHILIPS BT3101-15 Trimmer 45 min Runtime 10 Length Settings (Black, White) 3.webp",
            "images/products/trimmers/PHILIPS BT3101-15 Trimmer 45 min Runtime 10 Length Settings (Black, White) 4.webp"
        ],
        description: "Advanced trimmer with 45 mins runtime and 10 length settings for precise grooming.",
        features: ["45 mins Runtime", "10 Length Settings", "Precision Blades", "Cordless"],
        inStock: true,
        stockQuantity: 32
    },
    {
        id: 11,
        name: "Mi XXQ01HM Trimmer",
        price: 999.00,
        originalPrice: 1499.00,
        rating: 4.2,
        reviews: 134,
        category: "trimmers",
        image: "images/products/trimmers/Mi XXQ01HM Trimmer 90 min Runtime 40 Length Settings (Black) 1.webp",
        images: [
            "images/products/trimmers/Mi XXQ01HM Trimmer 90 min Runtime 40 Length Settings (Black) 1.webp",
            "images/products/trimmers/Mi XXQ01HM Trimmer 90 min Runtime 40 Length Settings (Black) 2.webp",
            "images/products/trimmers/Mi XXQ01HM Trimmer 90 min Runtime 40 Length Settings (Black) 3.webp",
            "images/products/trimmers/Mi XXQ01HM Trimmer 90 min Runtime 40 Length Settings (Black) 4.webp"
        ],
        description: "High-performance trimmer with 90 mins runtime and 40 length settings.",
        features: ["90 mins Runtime", "40 Length Settings", "USB Charging", "Waterproof"],
        inStock: true,
        stockQuantity: 28
    },
    {
        id: 12,
        name: "Logitech B100 Wired Optical Mouse",
        price: 299.00,
        originalPrice: 499.00,
        rating: 4.4,
        reviews: 203,
        category: "mouse",
        image: "images/products/mouse/Logitech B100 Wired Optical Mouse (USB, Black) 1.webp",
        images: [
            "images/products/mouse/Logitech B100 Wired Optical Mouse (USB, Black) 1.webp",
            "images/products/mouse/Logitech B100 Wired Optical Mouse (USB, Black) 2.webp",
            "images/products/mouse/Logitech B100 Wired Optical Mouse (USB, Black) 3.webp",
            "images/products/mouse/Logitech B100 Wired Optical Mouse (USB, Black) 4.webp"
        ],
        description: "Reliable wired optical mouse with USB connectivity and comfortable design.",
        features: ["USB Connectivity", "Optical Tracking", "Comfortable Design", "Plug & Play"],
        inStock: true,
        stockQuantity: 60
    },
    {
        id: 13,
        name: "HP x1000 Wired Optical Mouse",
        price: 349.00,
        originalPrice: 599.00,
        rating: 4.1,
        reviews: 87,
        category: "mouse",
        image: "images/products/mouse/HP x1000 Wired Optical Mouse (USB 2.0, Black) 1.webp",
        images: [
            "images/products/mouse/HP x1000 Wired Optical Mouse (USB 2.0, Black) 1.webp",
            "images/products/mouse/HP x1000 Wired Optical Mouse (USB 2.0, Black) 2.webp",
            "images/products/mouse/HP x1000 Wired Optical Mouse (USB 2.0, Black) 3.webp",
            "images/products/mouse/HP x1000 Wired Optical Mouse (USB 2.0, Black) 4.webp"
        ],
        description: "Durable wired optical mouse with USB 2.0 connectivity and ergonomic design.",
        features: ["USB 2.0", "Optical Tracking", "Ergonomic Design", "Long Battery Life"],
        inStock: true,
        stockQuantity: 45
    },
    {
        id: 14,
        name: "DELL MS 116 Wired Optical Mouse",
        price: 399.00,
        originalPrice: 699.00,
        rating: 4.3,
        reviews: 156,
        category: "mouse",
        image: "images/products/mouse/DELL MS 116 Wired Optical Mouse (USB, Black) 1.webp",
        images: [
            "images/products/mouse/DELL MS 116 Wired Optical Mouse (USB, Black) 1.webp",
            "images/products/mouse/DELL MS 116 Wired Optical Mouse (USB, Black) 2.webp",
            "images/products/mouse/DELL MS 116 Wired Optical Mouse (USB, Black) 3.webp",
            "images/products/mouse/DELL MS 116 Wired Optical Mouse (USB, Black) 4.webp"
        ],
        description: "Professional wired optical mouse designed for office and home use.",
        features: ["USB Connectivity", "Optical Sensor", "Comfort Grip", "Plug & Play"],
        inStock: true,
        stockQuantity: 52
    },
    {
        id: 15,
        name: "boAt Stone 620 Bluetooth Speaker",
        price: 1999.00,
        originalPrice: 3999.00,
        rating: 4.5,
        reviews: 312,
        category: "speakers",
        image: "images/products/speakers/boAt Stone 620 1.webp",
        images: [
            "images/products/speakers/boAt Stone 620 1.webp",
            "images/products/speakers/boAt Stone 620 2.webp",
            "images/products/speakers/boAt Stone 620 3.webp",
            "images/products/speakers/boAt Stone 620 4.webp"
        ],
        description: "Powerful Bluetooth speaker with 10W RMS sound, 8 hours playback, and IPX7 water resistance.",
        features: ["10W RMS Sound", "8 Hours Playback", "IPX7 Water Resistance", "Bluetooth 5.0"],
        inStock: true,
        stockQuantity: 25
    },
    {
        id: 16,
        name: "boAt Stone 1200 Bluetooth Speaker",
        price: 3499.00,
        originalPrice: 6999.00,
        rating: 4.7,
        reviews: 245,
        category: "speakers",
        image: "images/products/speakers/boAt Stone 1200 1.webp",
        images: [
            "images/products/speakers/boAt Stone 1200 1.webp",
            "images/products/speakers/boAt Stone 1200 2.webp",
            "images/products/speakers/boAt Stone 1200 3.webp",
            "images/products/speakers/boAt Stone 1200 4.webp"
        ],
        description: "High-performance Bluetooth speaker with 12W RMS sound, 10 hours playback, and rugged design.",
        features: ["12W RMS Sound", "10 Hours Playback", "Rugged Design", "Bluetooth 5.0"],
        inStock: true,
        stockQuantity: 20
    },
    {
        id: 17,
        name: "boAt Stone 1450 Bluetooth Speaker",
        price: 3999.00,
        originalPrice: 7999.00,
        rating: 4.6,
        reviews: 189,
        category: "speakers",
        image: "images/products/speakers/boAt Stone 1450 1.webp",
        images: [
            "images/products/speakers/boAt Stone 1450 1.webp",
            "images/products/speakers/boAt Stone 1450 2.webp",
            "images/products/speakers/boAt Stone 1450 3.webp",
            "images/products/speakers/boAt Stone 1450 4.webp"
        ],
        description: "Premium Bluetooth speaker with 14W RMS sound, 12 hours playback, and wireless charging.",
        features: ["14W RMS Sound", "12 Hours Playback", "Wireless Charging", "IPX7 Water Resistance"],
        inStock: true,
        stockQuantity: 18
    },
    {
        id: 18,
        name: "boAt Stone 1508 Bluetooth Speaker",
        price: 2999.00,
        originalPrice: 5999.00,
        rating: 4.4,
        reviews: 156,
        category: "speakers",
        image: "images/products/speakers/boAt Stone 1508 1.webp",
        images: [
            "images/products/speakers/boAt Stone 1508 1.webp",
            "images/products/speakers/boAt Stone 1508 2.webp",
            "images/products/speakers/boAt Stone 1508 3.webp",
            "images/products/speakers/boAt Stone 1508 4.webp"
        ],
        description: "Compact Bluetooth speaker with 15W RMS sound, 9 hours playback, and portable design.",
        features: ["15W RMS Sound", "9 Hours Playback", "Portable Design", "Bluetooth 5.0"],
        inStock: true,
        stockQuantity: 22
    },
    {
        id: 19,
        name: "boAt Stone 180 Bluetooth Speaker",
        price: 1499.00,
        originalPrice: 2999.00,
        rating: 4.3,
        reviews: 134,
        category: "speakers",
        image: "images/products/speakers/boAt Stone 180 1.webp",
        images: [
            "images/products/speakers/boAt Stone 180 1.webp",
            "images/products/speakers/boAt Stone 180 2.webp",
            "images/products/speakers/boAt Stone 180 3.webp"
        ],
        description: "Affordable Bluetooth speaker with 8W RMS sound, 6 hours playback, and splash resistance.",
        features: ["8W RMS Sound", "6 Hours Playback", "Splash Resistant", "Bluetooth 4.2"],
        inStock: true,
        stockQuantity: 30
    },
    {
        id: 20,
        name: "boAt Stone 190 Bluetooth Speaker",
        price: 1699.00,
        originalPrice: 3399.00,
        rating: 4.4,
        reviews: 178,
        category: "speakers",
        image: "images/products/speakers/boAt Stone 190 1.webp",
        images: [
            "images/products/speakers/boAt Stone 190 1.webp",
            "images/products/speakers/boAt Stone 190 2.webp",
            "images/products/speakers/boAt Stone 190 3.webp"
        ],
        description: "Versatile Bluetooth speaker with 9W RMS sound, 7 hours playback, and multi-connectivity.",
        features: ["9W RMS Sound", "7 Hours Playback", "Multi-Connectivity", "IPX5 Water Resistance"],
        inStock: true,
        stockQuantity: 28
    },
    {
        id: 21,
        name: "boAt Rugby Plus Bluetooth Speaker",
        price: 2499.00,
        originalPrice: 4999.00,
        rating: 4.5,
        reviews: 201,
        category: "speakers",
        image: "images/products/speakers/boAt Rugby Plus 1.webp",
        images: [
            "images/products/speakers/boAt Rugby Plus 1.webp",
            "images/products/speakers/boAt Rugby Plus 2.webp",
            "images/products/speakers/boAt Rugby Plus 3.webp"
        ],
        description: "Rugged Bluetooth speaker with 10W RMS sound, 8 hours playback, and shockproof design.",
        features: ["10W RMS Sound", "8 Hours Playback", "Shockproof Design", "IPX7 Water Resistance"],
        inStock: true,
        stockQuantity: 24
    },
    {
        id: 22,
        name: "boAt Stone 200 Bluetooth Speaker",
        price: 1299.00,
        originalPrice: 2599.00,
        rating: 4.2,
        reviews: 145,
        category: "speakers",
        image: "images/products/speakers/Stone 200 1.webp",
        images: [
            "images/products/speakers/Stone 200 1.webp",
            "images/products/speakers/Stone 200 2.webp",
            "images/products/speakers/Stone 200 3.webp",
            "images/products/speakers/Stone 200 4.webp"
        ],
        description: "Compact Bluetooth speaker with 6W RMS sound, 5 hours playback, and lightweight design.",
        features: ["6W RMS Sound", "5 Hours Playback", "Lightweight Design", "Bluetooth 5.0"],
        inStock: true,
        stockQuantity: 35
    },
    {
        id: 23,
        name: "boAt Stone 260 Bluetooth Speaker",
        price: 1799.00,
        originalPrice: 3599.00,
        rating: 4.3,
        reviews: 167,
        category: "speakers",
        image: "images/products/speakers/Stone 260 1.webp",
        images: [
            "images/products/speakers/Stone 260 1.webp",
            "images/products/speakers/Stone 260 2.webp",
            "images/products/speakers/Stone 260 3.webp",
            "images/products/speakers/Stone 260 4.webp"
        ],
        description: "Portable Bluetooth speaker with 7W RMS sound, 6 hours playback, and built-in mic.",
        features: ["7W RMS Sound", "6 Hours Playback", "Built-in Mic", "IPX5 Water Resistance"],
        inStock: true,
        stockQuantity: 32
    },
    {
        id: 24,
        name: "boAt Stone 350 Bluetooth Speaker",
        price: 2299.00,
        originalPrice: 4599.00,
        rating: 4.4,
        reviews: 198,
        category: "speakers",
        image: "images/products/speakers/Stone 350 1.webp",
        images: [
            "images/products/speakers/Stone 350 1.webp",
            "images/products/speakers/Stone 350 2.webp",
            "images/products/speakers/Stone 350 3.webp"
        ],
        description: "Mid-range Bluetooth speaker with 8W RMS sound, 7 hours playback, and TWS functionality.",
        features: ["8W RMS Sound", "7 Hours Playback", "TWS Functionality", "Bluetooth 5.0"],
        inStock: true,
        stockQuantity: 26
    },
    {
        id: 25,
        name: "boAt Stone 500 Bluetooth Speaker",
        price: 2799.00,
        originalPrice: 5599.00,
        rating: 4.5,
        reviews: 223,
        category: "speakers",
        image: "images/products/speakers/Stone 500 1.webp",
        images: [
            "images/products/speakers/Stone 500 1.webp",
            "images/products/speakers/Stone 500 2.webp",
            "images/products/speakers/Stone 500 3.webp",
            "images/products/speakers/Stone 500 4.webp"
        ],
        description: "Powerful Bluetooth speaker with 10W RMS sound, 8 hours playback, and RGB lights.",
        features: ["10W RMS Sound", "8 Hours Playback", "RGB Lights", "IPX7 Water Resistance"],
        inStock: true,
        stockQuantity: 21
    },
    {
        id: 26,
        name: "boAt Stone 1000 Bluetooth Speaker",
        price: 3199.00,
        originalPrice: 6399.00,
        rating: 4.6,
        reviews: 234,
        category: "speakers",
        image: "images/products/speakers/Stone 1000 1.webp",
        images: [
            "images/products/speakers/Stone 1000 1.webp"
        ],
        description: "High-capacity Bluetooth speaker with 12W RMS sound, 10 hours playback, and deep bass.",
        features: ["12W RMS Sound", "10 Hours Playback", "Deep Bass", "Bluetooth 5.0"],
        inStock: true,
        stockQuantity: 19
    },
    {
        id: 27,
        name: "boAt Stone 1350 Bluetooth Speaker",
        price: 3599.00,
        originalPrice: 7199.00,
        rating: 4.7,
        reviews: 256,
        category: "speakers",
        image: "images/products/speakers/Stone 1350 1.webp",
        images: [
            "images/products/speakers/Stone 1350 1.webp",
            "images/products/speakers/Stone 1350 2.webp",
            "images/products/speakers/Stone 1350 3.webp"
        ],
        description: "Premium Bluetooth speaker with 13W RMS sound, 11 hours playback, and 360° sound.",
        features: ["13W RMS Sound", "11 Hours Playback", "360° Sound", "IPX7 Water Resistance"],
        inStock: true,
        stockQuantity: 17
    },
    {
        id: 28,
        name: "BLITZ 2000 Bluetooth Speaker",
        price: 4999.00,
        originalPrice: 9999.00,
        rating: 4.8,
        reviews: 89,
        category: "speakers",
        image: "images/products/speakers/BLITZ 2000 1.webp",
        images: [
            "images/products/speakers/BLITZ 2000 1.webp"
        ],
        description: "Flagship Bluetooth speaker with 20W RMS sound, 15 hours playback, and premium build.",
        features: ["20W RMS Sound", "15 Hours Playback", "Premium Build", "Bluetooth 5.0"],
        inStock: true,
        stockQuantity: 10
    },
    {
        id: 29,
        name: "Canon MG2570S Multi-function Color Inkjet Printer",
        price: 3499.00,
        originalPrice: 4999.00,
        rating: 4.2,
        reviews: 156,
        category: "printers",
        image: "images/products/printers/Canon MG2570S Multi-function Color Inkjet Printer (Black, Ink Cartridge) 1.webp",
        images: [
            "images/products/printers/Canon MG2570S Multi-function Color Inkjet Printer (Black, Ink Cartridge) 1.webp",
            "images/products/printers/Canon MG2570S Multi-function Color Inkjet Printer (Black, Ink Cartridge) 2.webp",
            "images/products/printers/Canon MG2570S Multi-function Color Inkjet Printer (Black, Ink Cartridge) 3.webp",
            "images/products/printers/Canon MG2570S Multi-function Color Inkjet Printer (Black, Ink Cartridge) 4.webp",
            "images/products/printers/Canon MG2570S Multi-function Color Inkjet Printer (Black, Ink Cartridge) 5.webp"
        ],
        description: "Multi-function color inkjet printer with print, copy, and scan capabilities.",
        features: ["Print, Copy, Scan", "Color Inkjet", "USB Connectivity", "Compact Design"],
        inStock: true,
        stockQuantity: 20
    },
    {
        id: 30,
        name: "Canon PIXMA MG2470 All-in-One Inkjet Printer",
        price: 2999.00,
        originalPrice: 3999.00,
        rating: 4.0,
        reviews: 123,
        category: "printers",
        image: "images/products/printers/Canon PIXMA MG2470 All-in-One Inkjet Printer (White, Grey, Ink Cartridge) 1.webp",
        images: [
            "images/products/printers/Canon PIXMA MG2470 All-in-One Inkjet Printer (White, Grey, Ink Cartridge) 1.webp",
            "images/products/printers/Canon PIXMA MG2470 All-in-One Inkjet Printer (White, Grey, Ink Cartridge) 2.webp"
        ],
        description: "All-in-one inkjet printer with wireless connectivity and mobile printing support.",
        features: ["All-in-One", "Wireless Printing", "Mobile Support", "Inkjet Technology"],
        inStock: true,
        stockQuantity: 18,
        reviewsData: [
            {
                user: "John D.",
                rating: 5,
                date: "2024-01-15",
                comment: "Excellent printer for home use. Easy setup and great print quality.",
                helpful: 12
            },
            {
                user: "Sarah M.",
                rating: 4,
                date: "2024-01-10",
                comment: "Good value for money. Wireless printing works perfectly with my phone.",
                helpful: 8
            },
            {
                user: "Mike R.",
                rating: 3,
                date: "2024-01-05",
                comment: "Decent printer but ink cartridges are expensive to replace.",
                helpful: 5
            }
        ]
    }
];

// Load featured products on homepage
function loadFeaturedProducts() {
    const featuredContainer = document.getElementById('featured-products');
    if (!featuredContainer) return;

    // Get first 4 products as featured
    const featuredProducts = products.slice(0, 4);

    featuredContainer.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
}

// Load all products on products page
function loadAllProducts() {
    const productContainer = document.getElementById('product-list');
    if (!productContainer) return;

    // Get URL parameters for filtering
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const search = urlParams.get('search');

    let filteredProducts = products;

    // Filter by category
    if (category) {
        filteredProducts = filteredProducts.filter(product => product.category === category);
    }

    // Filter by search
    if (search) {
        const searchLower = search.toLowerCase();
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(searchLower) ||
            product.description.toLowerCase().includes(searchLower) ||
            product.category.toLowerCase().includes(searchLower)
        );
    }

    // Apply sorting
    const sortBy = document.getElementById('sort-filter')?.value || 'name';
    filteredProducts.sort((a, b) => {
        switch(sortBy) {
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            default:
                return a.name.localeCompare(b.name);
        }
    });

    productContainer.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');

    // Update page title if filtered
    if (category) {
        document.querySelector('h2').textContent = `${category.charAt(0).toUpperCase() + category.slice(1)} Products`;
    } else if (search) {
        document.querySelector('h2').textContent = `Search Results for "${search}"`;
    }
}

// Create product card HTML
function createProductCard(product) {
    const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

    return `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" onerror="this.src='images/placeholder.jpg'">
            ${discount > 0 ? `<div class="discount-badge">${discount}% OFF</div>` : ''}
            <div class="product-info">
                <h3><a href="product-detail.html?id=${product.id}">${product.name}</a></h3>
                <div class="rating">
                    ${createStarRating(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
                <div class="price">
                    ${formatPrice(product.price)}
                    ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
                </div>
                <button class="btn btn-primary" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
}

// Setup filters on products page
function setupFilters() {
    const categoryFilter = document.getElementById('category-filter');
    const sortFilter = document.getElementById('sort-filter');

    if (categoryFilter) {
        categoryFilter.addEventListener('change', loadAllProducts);
    }

    if (sortFilter) {
        sortFilter.addEventListener('change', loadAllProducts);
    }

    // Set initial filter values from URL
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    if (category && categoryFilter) {
        categoryFilter.value = category;
    }
}

// Load product detail page
function loadProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));

    if (!productId) {
        window.location.href = 'products.html';
        return;
    }

    const product = products.find(p => p.id === productId);
    if (!product) {
        window.location.href = 'products.html';
        return;
    }

    const detailContainer = document.getElementById('product-detail-content');
    if (!detailContainer) return;

    detailContainer.innerHTML = `
        <div class="product-images">
            <img src="${product.image}" alt="${product.name}" onerror="this.src='images/placeholder.jpg'">
        </div>
        <div class="product-info">
            <h2>${product.name}</h2>
            <div class="rating">
                ${createStarRating(product.rating)}
                <span>(${product.reviews} reviews)</span>
            </div>
            <div class="price">
                ${formatPrice(product.price)}
                ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
            </div>
            <div class="description">
                <p>${product.description}</p>
                <ul>
                    ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
            <div class="quantity-selector">
                <button onclick="changeQuantity(-1)">-</button>
                <input type="number" id="quantity" value="1" min="1" max="${product.stockQuantity}">
                <button onclick="changeQuantity(1)">+</button>
            </div>
            <button class="btn btn-primary" onclick="addToCart(${product.id}, parseInt(document.getElementById('quantity').value))">
                Add to Cart - ${formatPrice(product.price)}
            </button>
            <p class="stock-status ${product.inStock ? 'in-stock' : 'out-of-stock'}">
                ${product.inStock ? `In Stock (${product.stockQuantity} available)` : 'Out of Stock'}
            </p>
        </div>
    `;

    // Load related products
    loadRelatedProducts(product.category, product.id);

    // Load product reviews
    loadProductReviews(product.id);

    // Setup review form submission
    setupReviewForm(productId);
}

// Load related products
function loadRelatedProducts(category, excludeId) {
    const relatedContainer = document.getElementById('related-products');
    if (!relatedContainer) return;

    const relatedProducts = products
        .filter(p => p.category === category && p.id !== excludeId)
        .slice(0, 4);

    relatedContainer.innerHTML = relatedProducts.map(product => createProductCard(product)).join('');
}

// Change quantity on product detail page
function changeQuantity(change) {
    const quantityInput = document.getElementById('quantity');
    const currentValue = parseInt(quantityInput.value);
    const newValue = currentValue + change;

    if (newValue >= 1 && newValue <= parseInt(quantityInput.max)) {
        quantityInput.value = newValue;
    }
}

// Add product to cart
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const cart = getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }

    saveCart(cart);
    showNotification(`${product.name} added to cart!`);
}

// Get product by ID
function getProductById(id) {
    return products.find(p => p.id === id);
}

// Load product reviews
function loadProductReviews(productId) {
    const reviewsContainer = document.getElementById('product-reviews');
    if (!reviewsContainer) return;

    const product = products.find(p => p.id === productId);
    if (!product) return;

    let reviewsHTML = '<h3>Customer Reviews</h3>';

    if (product.reviewsData && product.reviewsData.length > 0) {
        reviewsHTML += '<div class="reviews-list">';
        product.reviewsData.forEach(review => {
            reviewsHTML += `
                <div class="review-item">
                    <div class="review-header">
                        <div class="review-user">${review.user}</div>
                        <div class="review-rating">${createStarRating(review.rating)}</div>
                        <div class="review-date">${review.date}</div>
                    </div>
                    <div class="review-comment">${review.comment}</div>
                    <div class="review-helpful">${review.helpful} people found this helpful</div>
                </div>
            `;
        });
        reviewsHTML += '</div>';
    } else {
        reviewsHTML += '<p>No reviews yet. Be the first to review this product!</p>';
    }

    reviewsContainer.innerHTML = reviewsHTML;
}

// Submit a new review
function submitReview(productId, reviewData) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Initialize reviewsData if it doesn't exist
    if (!product.reviewsData) {
        product.reviewsData = [];
    }

    // Add the new review
    const newReview = {
        user: reviewData.user,
        rating: parseInt(reviewData.rating),
        date: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
        comment: reviewData.comment,
        helpful: 0
    };

    product.reviewsData.push(newReview);

    // Update product rating and reviews count
    const totalRating = product.reviewsData.reduce((sum, review) => sum + review.rating, 0);
    product.rating = totalRating / product.reviewsData.length;
    product.reviews = product.reviewsData.length;

    // Save to localStorage for persistence
    saveReviewsToStorage();

    // Reload reviews
    loadProductReviews(productId);

    // Show success message
    showNotification('Review submitted successfully!');
}

// Save reviews to localStorage
function saveReviewsToStorage() {
    const reviewsData = {};
    products.forEach(product => {
        if (product.reviewsData) {
            reviewsData[product.id] = product.reviewsData;
        }
    });
    localStorage.setItem('productReviews', JSON.stringify(reviewsData));
}

// Load reviews from localStorage
function loadReviewsFromStorage() {
    const storedReviews = localStorage.getItem('productReviews');
    if (storedReviews) {
        const reviewsData = JSON.parse(storedReviews);
        products.forEach(product => {
            if (reviewsData[product.id]) {
                product.reviewsData = reviewsData[product.id];
                // Update rating and reviews count
                if (product.reviewsData.length > 0) {
                    const totalRating = product.reviewsData.reduce((sum, review) => sum + review.rating, 0);
                    product.rating = totalRating / product.reviewsData.length;
                    product.reviews = product.reviewsData.length;
                }
            }
        });
    }
}

// Setup review form submission
function setupReviewForm(productId) {
    const form = document.getElementById('submit-review-form');
    if (!form) return;

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const formData = new FormData(form);
        const reviewData = {
            user: formData.get('user'),
            rating: formData.get('rating'),
            comment: formData.get('comment')
        };

        // Validate form data
        if (!reviewData.user || !reviewData.rating || !reviewData.comment) {
            showNotification('Please fill in all fields.');
            return;
        }

        // Submit the review
        submitReview(productId, reviewData);

        // Reset the form
        form.reset();
    });
}
