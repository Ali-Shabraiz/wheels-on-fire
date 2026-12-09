const carsData = [
     {
        id: 1,
        name: 'Fah Car',
        make: 'Fah Brand',
        yearMade: 2025,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#f00',
                name: 'Red',
                img: 'Fah Effect/car-red.jpg'
            },
            {
                code: '#0000ff',
                name: 'Blue',
                img: 'Fah Effect/car-blue.jpg'
            },
            {
                code: '#0f0',
                name: 'Green',
                img: 'Fah Effect/car-green.jpg'
            },
             {
                code: '#ff8000',
                name: 'Orange',
                img: 'Fah Effect/car-orange.jpg'
            }
        ],
        fuelCapacity: 8.0,
        power: 7993,
        price: 8500000,
        imgSrc: '../../Fah Effect/car-red.jpg',
        imgAlt: 'Bugatti Divo',
        featured: false
    },
       {
        id: 2,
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
        id: 3,
        name: 'Bugatti Divo',
        make: 'Bugatti',
        yearMade: 2025,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#06f',
                name: 'Blue',
                img: 'assets/New cars/car-Bugatti-Divo-Blue.jpeg'
            },
            {
                code: '#ff69b4',
                name: 'Pink',
                img: 'assets/New cars/car-Bugatti-Divo-pink.jpeg'
            },
            {
                code: '#800080',
                name: 'Purple',
                img: 'assets/New cars/car-Bugatti-Divo-Purple.jpeg'
            },
            {
                code: '#c0c0c0',
                name: 'Silver',
                img: 'assets/New cars/car-Bugatti-Divo-silver.jpeg'
            },
            {
                code: '#87ceeb',
                name: 'Sky Blue',
                img: 'assets/New cars/car-Bugatti-Divo-SkyBlue.jpeg'
            }
        ],
        fuelCapacity: 8.0,
        power: 7993,
        price: 8500000,
        imgSrc: '../New cars/car-Bugatti-Divo-Blue.jpeg',
        imgAlt: 'Bugatti Divo',
        featured: false
    },
    {
        id: 4,
        name: 'Bugatti Chiron Super Sport',
        make: 'Bugatti',
        yearMade: 2024,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/New cars/car-Bugatti-Chiron-Super-Sport-Red.jpeg'
            },
            {
                code: '#06f',
                name: 'Blue',
                img: 'assets/New cars/car-Bugatti-Chiron-Super-Sport-Blue.jpeg'
            },
            {
                code: '#fff',
                name: 'White',
                img: 'assets/New cars/car-Bugatti-Chiron-Super-Sport-White.webp'
            }
        ],
        fuelCapacity: 8.0,
        power: 7993,
        price: 3900000,
        imgSrc: '../New cars/car-Bugatti-Chiron-Super-Sport-Red.jpeg',
        imgAlt: 'Bugatti Chiron Super Sport',
        featured: true
    },
    {
        id: 5,
        name: 'Mercedes-AMG G 63',
        make: 'Mercedes-Benz',
        yearMade: 2024,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#111',
                name: 'Black',
                img: 'assets/New cars/car-Mercedes-Benz-G63-Black.jpeg'
            },
            {
                code: '#008000',
                name: 'Green',
                img: 'assets/New cars/car-Mercedes-Benz-G63-Green.jpeg'
            },
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/New cars/car-Mercedes-Benz-G63-Red.jpeg'
            }
        ],
        fuelCapacity: 4.0,
        power: 3982,
        price: 185000,
        imgSrc: '../New cars/car-Mercedes-Benz-G63-Black.jpeg',
        imgAlt: 'Mercedes-AMG G 63',
        featured: false
    },
    {
        id: 6,
        name: 'Rolls-Royce Wraith Black',
        make: 'Rolls-Royce',
        yearMade: 2024,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: 'Black',
        fuelCapacity: 6.6,
        power: 6592,
        price: 210000,
        imgSrc: 'car-Rolls-Royce-Wraith-Black.webp',
        imgAlt: 'Rolls-Royce Wraith Black',
        featured: false
    },
    {
        id: 7,
        name: 'Rolls-Royce Cullinan',
        make: 'Rolls-Royce',
        yearMade: 2025,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#111',
                name: 'Black',
                img: 'assets/New cars/car-Rolls-Royce-Cullinan-black.jpeg'
            },
            {
                code: '#06f',
                name: 'Blue',
                img: 'assets/New cars/car-Rolls-Royce-Cullinan-blue.jpeg'
            },
            {
                code: '#008000',
                name: 'Green',
                img: 'assets/New cars/car-Rolls-Royce-Cullinan-Green.jpeg'
            },
            {
                code: '#fffff0',
                name: 'Ivory',
                img: 'assets/New cars/car-Rolls-Royce-Cullinan-Ivory.jpg'
            },
            {
                code: '#fff',
                name: 'White',
                img: 'assets/New cars/car-Rolls-Royce-Cullinan-White.jpg'
            }
        ],
        fuelCapacity: 6.75,
        power: 6749,
        price: 380000,
        imgSrc: '../New cars/car-Rolls-Royce-Cullinan-black.jpeg',
        imgAlt: 'Rolls-Royce Cullinan',
        featured: false
    },
    {
        id: 8,
        name: 'BMW M8',
        make: 'BMW',
        yearMade: 2024,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#111',
                name: 'Black',
                img: 'assets/New cars/car-BMW-M8-Black.png'
            },
            {
                code: '#06f',
                name: 'Blue',
                img: 'assets/New cars/car-BMW-M8-Blue.jpeg'
            },
            {
                code: '#d4af37',
                name: 'Golden',
                img: 'assets/New cars/car-BMW-M8-golden.jpeg'
            },
            {
                code: '#008000',
                name: 'Green',
                img: 'assets/New cars/car-BMW-M8-Green.jpeg'
            },
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/New cars/car-BMW-M8-red.jpeg'
            }
        ],
        fuelCapacity: 3.0,
        power: 2993,
        price: 85000,
        imgSrc: '../New cars/car-BMW-M8-Black.png',
        imgAlt: 'BMW M8',
        featured: true
    },
    {
        id: 9,
        name: 'Porsche 911 GT3 RS',
        make: 'Porsche',
        yearMade: 2023,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#008000',
                name: 'Green',
                img: 'assets/New cars/car-Porsche-911-GT3-RS-Green.jpeg'
            },
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/New cars/car-Porsche-911-GT3-RS-Red.jpeg'
            },
            {
                code: '#c0c0c0',
                name: 'Silver',
                img: 'assets/New cars/car-Porsche-911-GT3-RS-Silver.jpeg'
            },
            {
                code: '#87ceeb',
                name: 'Sky Blue',
                img: 'assets/New cars/car-Porsche-911-GT3-RS-skyblue.jpeg'
            },
            {
                code: '#ff0',
                name: 'Yellow',
                img: 'assets/New cars/car-Porsche-911-GT3-RS-Yellow.jpeg'
            }
        ],
        fuelCapacity: 4.0,
        power: 3996,
        price: 450000,
        imgSrc: '../New cars/car-Porsche-911-GT3-RS-Green.jpeg',
        imgAlt: 'Porsche 911 GT3 RS',
        featured: false
    },
    {
        id: 10,
        name: 'Audi RS6 Avant',
        make: 'Audi',
        yearMade: 2026,
        transmission: 'Automatic',
        fuel: 'hybrid',
        color: [
            {
                code: '#06f',
                name: 'Blue',
                img: 'assets/New cars/car-Audi-RS6-Avant-blue.jpeg'
            },
            {
                code: '#008000',
                name: 'Green',
                img: 'assets/New cars/car-Audi-RS6-Avant-Green.jpeg'
            },
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/New cars/car-Audi-RS6-Avant-Red.jpeg'
            },
            {
                code: '#fff',
                name: 'White',
                img: 'assets/New cars/car-Audi-RS6-Avant-White.jpeg'
            }
        ],
        fuelCapacity: 4.0,
        power: 3996,
        price: 130000,
        imgSrc: '../New cars/car-Audi-RS6-Avant-blue.jpeg',
        imgAlt: 'Audi RS6 Avant',
        featured: false
    },
    {
        id: 11,
        name: 'Ferrari F8 Tributo',
        make: 'Ferrari',
        yearMade: 2021,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: 'Red',
        fuelCapacity: 3.9,
        power: 3902,
        price: 320000,
        imgSrc: 'car-Ferrari-F8-Tributo-Red.webp',
        imgAlt: 'Ferrari F8 Tributo',
        featured: false
    },
    {
        id: 12,
        name: 'Bugatti Tourbillon',
        make: 'Bugatti',
        yearMade: 2026,
        transmission: 'Automatic',
        fuel: 'hybrid',
        color: 'Blue',
        fuelCapacity: 8.0,
        power: 7993,
        price: 4600000,
        imgSrc: 'car-Bugatti-Tourbillon-White.webp',
        imgAlt: 'Bugatti Tourbillon',
        featured: false
    },
    {
        id: 13,
        name: 'Rolls-Royce Wraith White',
        make: 'Rolls-Royce',
        yearMade: 2025,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: 'White',
        fuelCapacity: 6.6,
        power: 6592,
        price: 195000,
        imgSrc: 'car-Rolls-Royce-Cullinan-Blue.webp',
        imgAlt: 'Rolls-Royce Wraith White',
        featured: false
    },
    {
        id: 14,
        name: 'BMW M4',
        make: 'BMW',
        yearMade: 2022,
        transmission: 'Automatic',
        fuel: 'petrol',
         color: [{
            code: '#c0c0c0',
            name: 'Silver',
            img: 'car-BMW-M4-Silver.webp'
        }],
        fuelCapacity: 3.0,
        power: 2993,
        price: 82000,
        imgSrc: 'car-BMW-M4-Silver.webp',
        imgAlt: 'BMW M4',
        featured: true
    },
    {

        id: 15,
        name: 'Lamborghini Revuelto',
        make: 'Lamborghini',
        yearMade: 2026,
        transmission: 'Automatic',
        fuel: 'hybrid',
        color: 'White',
        fuelCapacity: 6.5,
        power: 6498,
        price: 750000,
        imgSrc: 'car-Lamborghini-Revuelto-White.webp',
        imgAlt: 'Lamborghini Revuelto',
        featured: false
    },
     {
        id: 16,
        name: 'La Ferrari',
        make: 'Ferrari',
        yearMade: 2023,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/New cars/car-Ferrari-La-Ferrari-Red.webp'
            },
            {
                code: '#06f',
                name: 'Blue',
                img: 'assets/New cars/car-Ferrari-La-Ferrari-Blue.jpeg'
            },
            {
                code: '#d4af37',
                name: 'Golden',
                img: 'assets/New cars/car-Ferrari-La-Ferrari-golden.jpeg'
            },
            {
                code: '#87ceeb',
                name: 'Sky Blue',
                img: 'assets/New cars/car-Ferrari-La-Ferrari-Skyblue.jpeg'
            },
            {
                code: '#ff0',
                name: 'Yellow',
                img: 'assets/New cars/car-Ferrari-La-Ferrari-yellow.jpeg'
            }
        ],
        fuelCapacity: 6.3,
        power: 6262,
        price: 4500000,
        imgSrc: '../New cars/car-Ferrari-La-Ferrari-Red.webp',
        imgAlt: 'La Ferrari',
        featured: false
    },
    {
        id: 17,
        name: 'BMW i7',
        make: 'BMW',
        yearMade: 2024,
        transmission: 'Automatic',
        fuel: 'electric',
        color: [
            {
                code: '#06f',
                name: 'Blue',
                img: 'assets/New cars/car-BMW-i7-blue.jpeg'
            },
            {
                code: '#d4af37',
                name: 'Golden',
                img: 'assets/New cars/car-BMW-i7-golden.jpeg'
            },
            {
                code: '#808080',
                name: 'Grey',
                img: 'assets/New cars/car-BMW-i7-grey.jpeg'
            },
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/New cars/car-BMW-i7-Red.jpeg'
            }
        ],
        fuelCapacity: 101.7,
        fuelCapacityUnit: 'kWh',
        fuelCapacityLabel: 'Battery capacity',
        power: 536,
        powerUnit: 'hp',
        price: 105000,
        imgSrc: '../New cars/car-BMW-i7-blue.jpeg',
        imgAlt: 'BMW i7',
        featured: false
    },
    {
        id: 18,
        name: 'Suzuki Mehran',
        make: 'Suzuki',
        yearMade: 2019,
        transmission: 'Manual',
        fuel: 'petrol',
        color: [
            {
                code: '#06f',
                name: 'Blue',
                img: 'assets/New cars/car-Suzuki-Mehran-Blue.jpeg'
            },
            {
                code: '#fff',
                name: 'White',
                img: 'assets/New cars/car-Suzuki-Mehran-White.jpeg'
            }
        ],
        fuelCapacity: 0.8,
        power: 796,
        price: 6500,
        imgSrc: '../New cars/car-Suzuki-Mehran-Blue.jpeg',
        imgAlt: 'Suzuki Mehran',
        featured: false
    },
    {
        id: 19,
        name: 'Toyota Mark X',
        make: 'Toyota',
        yearMade: 2019,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#111',
                name: 'Black',
                img: 'assets/New cars/car-Toyota-Mark X-Black.jpeg'
            },
            {
                code: '#808080',
                name: 'Grey',
                img: 'assets/New cars/car-Toyota-Mark X-Grey.jpeg'
            },
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/New cars/car-Toyota-Mark X-Red.jpeg'
            },
            {
                code: '#fff',
                name: 'White',
                img: 'assets/New cars/car-Toyota-Mark X-White.jpeg'
            }
        ],
        fuelCapacity: 2.5,
        power: 2499,
        price: 25000,
        imgSrc: '../New cars/car-Toyota-Mark X-Black.jpeg',
        imgAlt: 'Toyota Mark X',
        featured: false
    },{
      id: 20,
        name: 'Super Asia Rickshaw',
        make: 'Superasia',
        yearMade: 2030,
        transmission: 'Automatic',
        fuel: 'diesel',
        color: [
            {
                code: '#fbf7f7',
                name: 'White',
                img: 'assets/New cars/car-SuperAsia-Rickhaw-White.jpeg'
            },
            {
                code: '#0ead08',
                name: 'Green',
                img: 'assets/New cars/car-SuperAsia-Rickhaw-Green.jpeg'
            },
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/New cars/car-SuperAsia-Rickhaw-red.jpeg'
            },
            {
                code: '#d7ea0b',
                name: 'Yellow',
                img: 'assets/New cars/car-SuperAsia-Rickhaw-Yellow.jpeg'
            }
        ],
        fuelCapacity: 2.5,
        power: 5000,
        price: 535,
        imgSrc: '../New cars/car-SuperAsia-Rickhaw-White.jpeg',
        imgAlt: 'Super Aisa Rickshaw',
        featured: false
    },
    {
      id: 21,
        name: 'Toyata Lexus',
        make: 'Toyata',
        yearMade: 2026,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: [
            {
                code: '#fbf7f7',
                name: 'White',
                img: 'assets/New cars/car-SuperAsia-Rickhaw-White.jpeg'
            },
            {
                code: '#0ead08',
                name: 'Green',
                img: 'assets/New cars/car-SuperAsia-Rickhaw-Green.jpeg'
            },
            {
                code: '#f00',
                name: 'Red',
                img: 'assets/New cars/car-SuperAsia-Rickhaw-red.jpeg'
            },
            {
                code: '#d7ea0b',
                name: 'Yellow',
                img: 'assets/New cars/car-SuperAsia-Rickhaw-Yellow.jpeg'
            }
        ],
        fuelCapacity: 2.5,
        power: 5000,
        price: 535,
        imgSrc: '../New cars/car-SuperAsia-Rickhaw-White.jpeg',
        imgAlt: 'Super Aisa Rickshaw',
        featured: false
    },
];