const carsData = [
     {
        id: 11,
        name: 'Suzuki Mehran',
        make: 'Suzuki',
        yearMade: 2019,
        transmission: 'Manual',
        fuel: 'petrol',
        color: [
            {
                code: '#06f',
                name: 'Blue',
                img: 'assets/cars/car-Suzuki-Mehran-Blue.jpeg'
            },
            {
                code: '#fff',
                name: 'White',
                img: 'assets/cars/car-Suzuki-Mehran-White.jpeg'
            }
        ],
        fuelCapacity: 0.8,
        power: 796,
        price: 6500,
        imgSrc: '../cars/car-Suzuki-Mehran-Blue.jpeg',
        imgAlt: 'Suzuki Mehran',
        featured: true
    },
     {
        id: 12,
        name: 'Toyota Mark X',
        make: 'Toyota',
        yearMade: 2019,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#111',
                name: 'Black',
                img: 'assets/cars/car-Toyota-Mark-X-Black.jpeg'
            },
            {
                code: '#808080',
                name: 'Grey',
                img: 'assets/cars/car-Toyota-Mark-X-Grey.jpeg'
            },
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/cars/car-Toyota-Mark-X-Red.jpeg'
            },
            {
                code: '#fff',
                name: 'White',
                img: 'assets/cars/car-Toyota-Mark-X-White.jpeg'
            }
        ],
        fuelCapacity: 2.5,
        power: 2499,
        price: 25000,
        imgSrc: '../cars/car-Toyota-Mark-X-Black.jpeg',
        imgAlt: 'Toyota Mark X',
        featured: false
    },
     {
      id: 14,
        name: 'Toyata Lexus',
        make: 'Toyata',
        yearMade: 2026,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#030000',
                name: 'Black',
                img: 'assets/cars/car-Toyata-Lexus-black.jpeg'
            },
            {
                code: '#0ead08',
                name: 'Green',
                img: 'assets/cars/car-Toyata-Lexus-Green.jpeg'
            },
            {
                code: 'rgb(67, 69, 86)',
                name: 'Grey',
                img: 'assets/cars/car-Toyata-Lexus-grey.jpeg'
            },
            {
                code: 'rgb(240, 241, 246)',
                name: 'White',
                img: 'assets/cars/car-Toyata-Lexus-White.jpeg'
            },
        ],
        fuelCapacity: 5.5,
        power: 5000,
        price: 535500,
        imgSrc: '../cars/car-Toyata-Lexus-black.jpeg',
        imgAlt: 'Toyota Lexus',
        featured: false
    },
       {
        id: 1,
        name: 'Ferrari 488 GTB',
        make: 'Ferrari',
        yearMade: 2018,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#f00',
                name: 'Red',
                img: 'car-Ferrari-488-GTB-Red.webp'
            },
            {
                code: '#f2c400',
                name: 'Yellow',
                img: 'car-Ferrari-488-GTB-Yellow.jpg'
            },
            {
                code: '#fff',
                name: 'White',
                img: 'car-Ferrari-488-GTB-White.jpg'
            },
            {
                code: '#06f',
                name: 'Blue',
                img: 'car-Ferrari-488-GTB-Blue.jpg'
            },
            {
                code: '#00a9c7',
                name: 'Turquoise',
                img: 'car-Ferrari-488-GTB-Turquoise.jpg'
            },
            {
                code: '#111',
                name: 'Black',
                img: 'car-Ferrari-488-GTB-Black.jpg'
            },
            {
                code: '#777',
                name: 'Silver',
                img: 'car-Ferrari-488-GTB-Silver.jpg'
            },
            {
                code: '#96745a',
                name: 'Bronze',
                img: 'car-Ferrari-488-GTB-Bronze.jpg'
            }
        ],
        fuelCapacity: 3.9,
        power: 3902,
        price: 280000,
        imgSrc: 'car-Ferrari-488-GTB-Red.webp',
        imgAlt: 'Ferrari 488 GTB',
        featured: true
    },
     {
        id: 6,
        name: 'BMW M8',
        make: 'BMW',
        yearMade: 2024,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#111',
                name: 'Black',
                img: 'assets/cars/car-BMW-M8-Black.png'
            },
            {
                code: '#06f',
                name: 'Blue',
                img: 'assets/cars/car-BMW-M8-Blue.jpeg'
            },
            {
                code: '#d4af37',
                name: 'Golden',
                img: 'assets/cars/car-BMW-M8-golden.jpeg'
            },
            {
                code: '#008000',
                name: 'Green',
                img: 'assets/cars/car-BMW-M8-Green.jpeg'
            },
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/cars/car-BMW-M8-red.jpeg'
            }
        ],
        fuelCapacity: 3.0,
        power: 2993,
        price: 85000,
        imgSrc: '../cars/car-BMW-M8-Black.png',
        imgAlt: 'BMW M8',
        featured: true
    },
    {
        id: 2,
        name: 'Bugatti Divo',
        make: 'Bugatti',
        yearMade: 2025,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#06f',
                name: 'Blue',
                img: 'assets/cars/car-Bugatti-Divo-Blue.jpeg'
            },
            {
                code: '#ff69b4',
                name: 'Pink',
                img: 'assets/cars/car-Bugatti-Divo-pink.jpeg'
            },
            {
                code: '#800080',
                name: 'Purple',
                img: 'assets/cars/car-Bugatti-Divo-Purple.jpeg'
            },
            {
                code: '#c0c0c0',
                name: 'Silver',
                img: 'assets/cars/car-Bugatti-Divo-silver.jpeg'
            },
            {
                code: '#87ceeb',
                name: 'Sky Blue',
                img: 'assets/cars/car-Bugatti-Divo-SkyBlue.jpeg'
            }
        ],
        fuelCapacity: 8.0,
        power: 7993,
        price: 8500000,
        imgSrc: '../cars/car-Bugatti-Divo-Blue.jpeg',
        imgAlt: 'Bugatti Divo',
        featured: false
    },
    {
        id: 10,
        name: 'BMW i7',
        make: 'BMW',
        yearMade: 2024,
        transmission: 'Automatic',
        fuel: 'electric',
        color: [
            {
                code: '#06f',
                name: 'Blue',
                img: 'assets/cars/car-BMW-i7-blue.jpeg'
            },
            {
                code: '#d4af37',
                name: 'Golden',
                img: 'assets/cars/car-BMW-i7-golden.jpeg'
            },
            {
                code: '#808080',
                name: 'Grey',
                img: 'assets/cars/car-BMW-i7-grey.jpeg'
            },
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/cars/car-BMW-i7-Red.jpeg'
            }
        ],
        fuelCapacity: 101.7,
        fuelCapacityUnit: 'kWh',
        fuelCapacityLabel: 'Battery capacity',
        power: 536,
        powerUnit: 'hp',
        price: 105000,
        imgSrc: '../cars/car-BMW-i7-blue.jpeg',
        imgAlt: 'BMW i7',
        featured: true
    },
     {
        id: 9,
        name: 'La Ferrari',
        make: 'Ferrari',
        yearMade: 2023,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/cars/car-Ferrari-La-Ferrari-Red.webp'
            },
            {
                code: '#06f',
                name: 'Blue',
                img: 'assets/cars/car-Ferrari-La-Ferrari-Blue.jpeg'
            },
            {
                code: '#d4af37',
                name: 'Golden',
                img: 'assets/cars/car-Ferrari-La-Ferrari-golden.jpeg'
            },
            {
                code: '#87ceeb',
                name: 'Sky Blue',
                img: 'assets/cars/car-Ferrari-La-Ferrari-Skyblue.jpeg'
            },
            {
                code: '#ff0',
                name: 'Yellow',
                img: 'assets/cars/car-Ferrari-La-Ferrari-yellow.jpeg'
            }
        ],
        fuelCapacity: 6.3,
        power: 6262,
        price: 4500000,
        imgSrc: '../cars/car-Ferrari-La-Ferrari-Red.webp',
        imgAlt: 'La Ferrari',
        featured: false
    },
    {
        id: 3,
        name: 'Bugatti Chiron Super Sport',
        make: 'Bugatti',
        yearMade: 2024,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/cars/car-Bugatti-Chiron-Super-Sport-Red.jpeg'
            },
            {
                code: '#06f',
                name: 'Blue',
                img: 'assets/cars/car-Bugatti-Chiron-Super-Sport-Blue.jpeg'
            },
            {
                code: '#fff',
                name: 'White',
                img: 'assets/cars/car-Bugatti-Chiron-Super-Sport-White.webp'
            }
        ],
        fuelCapacity: 8.0,
        power: 7993,
        price: 3900000,
        imgSrc: '../cars/car-Bugatti-Chiron-Super-Sport-Red.jpeg',
        imgAlt: 'Bugatti Chiron Super Sport',
        featured: false
    },
    {
        id: 4,
        name: 'Mercedes-AMG G 63',
        make: 'Mercedes-Benz',
        yearMade: 2024,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#111',
                name: 'Black',
                img: 'assets/cars/car-Mercedes-Benz-G63-Black.jpeg'
            },
            {
                code: '#008000',
                name: 'Green',
                img: 'assets/cars/car-Mercedes-Benz-G63-Green.jpeg'
            },
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/cars/car-Mercedes-Benz-G63-Red.jpeg'
            }
        ],
        fuelCapacity: 4.0,
        power: 3982,
        price: 185000,
        imgSrc: '../cars/car-Mercedes-Benz-G63-Black.jpeg',
        imgAlt: 'Mercedes-AMG G 63',
        featured: false
    },
    {
        id: 18,
        name: 'Mercedes-Maybach S-Class',
        make: 'Mercedes-Maybach',
        yearMade: 2024,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#111',
                name: 'Black',
                img: 'assets/cars/car-mercedes-maybach-black.jpeg'
            },
            {
                code: '#808080',
                name: 'Grey',
                img: 'assets/cars/car-mercedes-maybach-grey.jpeg'
            },
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/cars/car-mercedes-maybach-red.jpeg'
            }
        ],
        fuelCapacity: 4.0,
        power: 3982,
        price: 250000,
        imgSrc: '../cars/car-mercedes-maybach-black.jpeg',
        imgAlt: 'Mercedes-Maybach S-Class',
        featured: false
    },
    {
        id: 5,
        name: 'Rolls-Royce Cullinan',
        make: 'Rolls-Royce',
        yearMade: 2025,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#111',
                name: 'Black',
                img: 'assets/cars/car-Rolls-Royce-Cullinan-black.jpeg'
            },
            {
                code: '#06f',
                name: 'Blue',
                img: 'assets/cars/car-Rolls-Royce-Cullinan-blue.jpeg'
            },
            {
                code: '#008000',
                name: 'Green',
                img: 'assets/cars/car-Rolls-Royce-Cullinan-Green.jpeg'
            },
            {
                code: '#fffff0',
                name: 'Ivory',
                img: 'assets/cars/car-Rolls-Royce-Cullinan-Ivory.jpg'
            },
            {
                code: '#fff',
                name: 'White',
                img: 'assets/cars/car-Rolls-Royce-Cullinan-White.jpg'
            }
        ],
        fuelCapacity: 6.75,
        power: 6749,
        price: 380000,
        imgSrc: '../cars/car-Rolls-Royce-Cullinan-black.jpeg',
        imgAlt: 'Rolls-Royce Cullinan',
        featured: false
    },
   
    {
        id: 7,
        name: 'Porsche 911 GT3 RS',
        make: 'Porsche',
        yearMade: 2023,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#008000',
                name: 'Green',
                img: 'assets/cars/car-Porsche-911-GT3-RS-Green.jpeg'
            },
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/cars/car-Porsche-911-GT3-RS-Red.jpeg'
            },
            {
                code: '#c0c0c0',
                name: 'Silver',
                img: 'assets/cars/car-Porsche-911-GT3-RS-Silver.jpeg'
            },
            {
                code: '#87ceeb',
                name: 'Sky Blue',
                img: 'assets/cars/car-Porsche-911-GT3-RS-skyblue.jpeg'
            },
            {
                code: '#ff0',
                name: 'Yellow',
                img: 'assets/cars/car-Porsche-911-GT3-RS-Yellow.jpeg'
            }
        ],
        fuelCapacity: 4.0,
        power: 3996,
        price: 450000,
        imgSrc: '../cars/car-Porsche-911-GT3-RS-Green.jpeg',
        imgAlt: 'Porsche 911 GT3 RS',
        featured: false
    },
    {
        id: 8,
        name: 'Audi RS6 Avant',
        make: 'Audi',
        yearMade: 2026,
        transmission: 'Automatic',
        fuel: 'hybrid',
        color: [
            {
                code: '#06f',
                name: 'Blue',
                img: 'assets/cars/car-Audi-RS6-Avant-blue.jpeg'
            },
            {
                code: '#008000',
                name: 'Green',
                img: 'assets/cars/car-Audi-RS6-Avant-Green.jpeg'
            },
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/cars/car-Audi-RS6-Avant-Red.jpeg'
            },
            {
                code: '#fff',
                name: 'White',
                img: 'assets/cars/car-Audi-RS6-Avant-White.jpeg'
            }
        ],
        fuelCapacity: 4.0,
        power: 3996,
        price: 130000,
        imgSrc: '../cars/car-Audi-RS6-Avant-blue.jpeg',
        imgAlt: 'Audi RS6 Avant',
        featured: false
    },
    
       
    
    
    
   
   {
      id: 13,
        name: 'Super Asia Rickshaw',
        make: 'Superasia',
        yearMade: 2030,
        transmission: 'Automatic',
        fuel: 'diesel',
        color: [
            {
                code: '#fbf7f7',
                name: 'White',
                img: 'assets/cars/car-SuperAsia-Rickhaw-White.jpeg'
            },
            {
                code: '#0ead08',
                name: 'Green',
                img: 'assets/cars/car-SuperAsia-Rickhaw-Green.jpeg'
            },
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/cars/car-SuperAsia-Rickhaw-red.jpeg'
            },
            {
                code: '#d7ea0b',
                name: 'Yellow',
                img: 'assets/cars/car-SuperAsia-Rickhaw-Yellow.jpeg'
            }
        ],
        fuelCapacity: 2.5,
        power: 5000,
        price: 535,
        imgSrc: '../cars/car-SuperAsia-Rickhaw-White.jpeg',
        imgAlt: 'Super Aisa Rickshaw',
        featured: false
    },
    {
        id: 15,
        name: 'Mahindra Thar',
        make: 'Mahindra',
        yearMade: 2024,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#111',
                name: 'Black',
                img: 'assets/cars/car-Mahendra-Thar-black-.jpeg'
            },
            {
                code: '#06f',
                name: 'Blue',
                img: 'assets/cars/car-Mahendra-Thar-Blue-.jpeg'
            }
        ],
        fuelCapacity: 57,
        power: 1997,
        price: 30000,
        imgSrc: '../cars/car-Mahendra-Thar-black-.jpeg',
        imgAlt: 'Mahindra Thar',
        featured: false
    },
    {
        id: 16,
        name: 'Toyota Land Cruiser 300',
        make: 'Toyota',
        yearMade: 2024,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#111',
                name: 'Black',
                img: 'assets/cars/car-Toyota-LC-300-Black.jpeg'
            },
            {
                code: '#808080',
                name: 'Grey',
                img: 'assets/cars/car-Toyota-LC-300-grey.jpeg'
            },
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/cars/car-Toyota-LC-300-red.jpeg'
            },
            {
                code: '#fff',
                name: 'White',
                img: 'assets/cars/car-Toyota-LC-300-White.jpeg'
            }
        ],
        fuelCapacity: 110,
        power: 3445,
        price: 85000,
        imgSrc: '../cars/car-Toyota-LC-300-Black.jpeg',
        imgAlt: 'Toyota Land Cruiser 300',
        featured: false
    },
    {
        id: 17,
        name: 'Peel P50',
        make: 'Peel',
        yearMade: 2020,
        transmission: 'Manual',
        fuel: 'petrol',
        color: [
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/cars/car-Peel p50-red- .jpeg'
            },
            {
                code: '#111',
                name: 'Black',
                img: 'assets/cars/car-Peel p50-black-.jpeg'
            },
            {
                code: '#00008b',
                name: 'Dark Blue',
                img: 'assets/cars/car-Peel p50-darkblue-.jpeg'
            }
        ],
        fuelCapacity: 3.8,
        power: 49,
        price: 100000,
        imgSrc: '../cars/car-Peel p50-red- .jpeg',
        imgAlt: 'Peel P50',
        featured: false
    },
   
];