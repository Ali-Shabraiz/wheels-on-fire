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
                img: 'car-red.jpg'
            },
            {
                code: '#0000ff',
                name: 'Blue',
                img: 'car-blue.jpg'
            },
            {
                code: '#0f0',
                name: 'Green',
                img: 'car-green.jpg'
            },
             {
                code: '#ff8000',
                name: 'Orange',
                img: 'car-orange.jpg'
            }
        ],
        fuelCapacity: 8.0,
        power: 7993,
        price: 8500000,
        imgSrc: 'car_6tkwb56tkwb56tkw.webp',
        imgAlt: 'Bugatti Divo',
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
                code: '#f00',
                name: 'Red',
                img: 'car-red'
            },
            {
                code: '#00f',
                name: 'Blue',
                img: 'car-blue'
            },
            {
                code: '#0f0',
                name: 'Green',
                img: 'car-green'
            },
             {
                code: '#ff8000',
                name: 'Orange',
                img: 'car-orange'
            }
        ],
        fuelCapacity: 8.0,
        power: 7993,
        price: 8500000,
        imgSrc: 'car_6tkwb56tkwb56tkw.webp',
        imgAlt: 'Bugatti Divo',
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
                img: 'car-red'
            },
            {
                code: '#00f',
                name: 'Blue',
                img: 'car-blue'
            },
            {
                code: '#0f0',
                name: 'Green',
                img: 'car-green'
            },
             {
                code: '#ff8000',
                name: 'Orange',
                img: 'car-orange'
            }
        ],
        fuelCapacity: 8.0,
        power: 7993,
        price: 3900000,
        imgSrc: 'car_dul45hdul45hdul4.webp',
        imgAlt: 'Bugatti Chiron Super Sport',
        featured: true
    },
    {
        id: 4,
        name: 'La Ferrari',
        make: 'Ferrari',
        yearMade: 2023,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: 'Red',
        fuelCapacity: 6.3,
        power: 6262,
        price: 4500000,
        imgSrc: 'car_hh37iqhh37iqhh37.webp',
        imgAlt: 'La Ferrari',
        featured: false
    },
    {
        id: 5,
        name: 'Mercedes-AMG G 63',
        make: 'Mercedes-Benz',
        yearMade: 2024,
        transmission: 'Automatic',
        fuel: 'petrol',
        color: 'Black',
        fuelCapacity: 4.0,
        power: 3982,
        price: 185000,
        imgSrc: 'mercedes.webp',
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
        imgSrc: 'car_y3dzd6y3dzd6y3dz.webp',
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
        color: 'Blue',
        fuelCapacity: 6.75,
        power: 6749,
        price: 380000,
        imgSrc: 'car_y7qbpuy7qbpuy7qb.webp',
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
                code: '#f00',
                name: 'Red',
                img: 'car-red'
            },
            {
                code: '#00f',
                name: 'Blue',
                img: 'car-blue'
            },
            {
                code: '#0f0',
                name: 'Green',
                img: 'car-green'
            },
             {
                code: '#ff8000',
                name: 'Orange',
                img: 'car-orange'
            }
        ],
        fuelCapacity: 3.0,
        power: 2993,
        price: 85000,
        imgSrc: 'car_hvhesahvhesahvhe.webp',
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
                code: '#f00',
                name: 'Red',
                img: 'car-red'
            },
            {
                code: '#00f',
                name: 'Blue',
                img: 'car-blue'
            },
            {
                code: '#0f0',
                name: 'Green',
                img: 'car-green'
            },
             {
                code: '#ff8000',
                name: 'Orange',
                img: 'car-orange'
            }
        ],
        fuelCapacity: 4.0,
        power: 3996,
        price: 450000,
        imgSrc: 'car_gdr434gdr434gdr4.webp',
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
        color: [{
            code: 'silver',
            name: 'Silver',
            img: 'car-Audi-RS6-Avant-Silver.jpg'
        }],
        fuelCapacity: 4.0,
        power: 3996,
        price: 130000,
        imgSrc: 'car_6f41t46f41t46f41.webp',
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
        imgSrc: 'car_v1dxfiv1dxfiv1dx.webp',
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
        imgSrc: 'car_8h7l3h8h7l3h8h7l.webp',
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
        imgSrc: 'car_y7qbpuy7qbpuy7qb.webp',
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
            code: 'white',
            name: 'White',
            img: 'car-BMW-M4-White.jpg'
        }],
        fuelCapacity: 3.0,
        power: 2993,
        price: 82000,
        imgSrc: 'car_qxv0smqxv0smqxv0.webp',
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
        imgSrc: 'car_6sf6x76sf6x76sf6.webp',
        imgAlt: 'Lamborghini Revuelto',
        featured: false
    }
];