// AJ FROZEN FOOD PRODUCT DATABASE

const PRODUCTS = [

       {
    id: 1,
    name: "Broiler Soft",
    category: "Chicken & Turkey",
    price: 42,
    unit: "kg",
    description: "Quality frozen broiler chicken.",
    image: "images/broiler-soft.jpg",
    featured: true,
    hue: 210
},
    {
        id: 2,
        name: "Chicken Back",
        category: "Chicken & Turkey",
        price: 26,
        unit: "kg",
        description: "Frozen chicken back.",
        image: "images/chicken-back.jpg",
        featured: true,
        hue: 200
    },
    {
        id: 3,
        name: "Sausage Nana",
        category: "Sausages",
        price: 15,
        unit: "kg",
        description: "Nana sausages.",
        image: "images/sausage-nana.jpg",
        featured: true,
        hue: 30
    },
    {
        id: 4,
        name: "Sausage Seara",
        category: "Sausages",
        price: 17,
        unit: "kg",
        description: "Seara sausages.",
        image: "images/sausage-seara.jpg",
        featured: true,
        hue: 25
    },
    {
        id: 5,
        name: "Sausage Sadia",
        category: "Sausages",
        price: 20,
        unit: "kg",
        description: "Sadia sausages.",
        image: "images/sausage-sadia.jpg",
        featured: false,
        hue: 35
    },
    {
        id: 6,
        name: "Gizzard",
        category: "Chicken & Turkey",
        price: 45,
        unit: "kg",
        description: "Frozen chicken gizzard.",
        image: "images/gizzard.jpg",
        featured: false,
        hue: 15
    },
    {
        id: 7,
        name: "Hen Wings",
        category: "Chicken & Turkey",
        price: 56,
        unit: "kg",
        description: "Frozen hen wings.",
        image: "images/hen-wings.jpg",
        featured: false,
        hue: 210
    },

   
    {
        id: 10,
        name: "Cow Leg",
        category: "Beef & Meat",
        price: 40,
        unit: "kg",
        description: "Frozen cow leg.",
        image: "images/cow-leg.jpg",
        featured: false,
        hue: 20
    },
    {
        id: 11,
        name: "Drumstick",
        category: "Chicken & Turkey",
        price: 42,
        unit: "kg",
        description: "Frozen chicken drumsticks.",
        image: "images/drumstick.jpg",
        featured: false,
        hue: 210
    },
    {
        id: 12,
        name: "Kpala",
        category: "Fish & Seafood",
        price: 48,
        unit: "kg",
        description: "Kpala fish.",
        image: "images/kpala.jpg",
        featured: false,
        hue: 190
    },
    {
        id: 13,
        name: "Salmon",
        category: "Fish & Seafood",
        price: 42,
        unit: "kg",
        description: "Frozen salmon.",
        image: "images/salmon.jpg",
        featured: false,
        hue: 350
    },
    {
        id: 14,
        name: "Chicken Feet",
        category: "Chicken & Turkey",
        price: 30,
        unit: "kg",
        description: "Frozen chicken feet.",
        image: "images/chicken-feet.jpg",
        featured: false,
        hue: 200
    },
    {
        id: 15,
        name: "Turkey Tips",
        category: "Chicken & Turkey",
        price: 54,
        unit: "kg",
        description: "Frozen turkey tips.",
        image: "images/turkey-tips.jpg",
        featured: false,
        hue: 25
    },
    {
        id: 16,
        name: "Layer Thigh Hard",
        category: "Chicken & Turkey",
        price: 48,
        unit: "kg",
        description: "Frozen layer chicken thighs.",
        image: "images/layer-thigh-hard.jpg",
        featured: false,
        hue: 210
    },
    {
        id: 17,
        name: "Full Chicken",
        category: "Chicken & Turkey",
        price: 60,
        unit: "kg",
        description: "Whole frozen chicken.",
        image: "images/full-chicken.jpg",
        featured: false,
        hue: 205
    },
    {
        id: 18,
        name: "Red Fish Big",
        category: "Fish & Seafood",
        price: 70,
        unit: "kg",
        description: "Large red fish.",
        image: "images/red-fish-big.jpg",
        featured: false,
        hue: 350
    },
    {
        id: 19,
        name: "Red Fish Small",
        category: "Fish & Seafood",
        price: 65,
        unit: "kg",
        description: "Small red fish.",
        image: "images/red-fish-small.jpg",
        featured: false,
        hue: 350
    },
    {
        id: 20,
        name: "Boiboi",
        category: "Fish & Seafood",
        price: 36,
        unit: "kg",
        description: "Boiboi fish.",
        image: "images/boiboi.jpg",
        featured: false,
        hue: 190
    },
    
    {
        id: 22,
        name: "Beef",
        category: "Beef & Meat",
        price: 78,
        unit: "kg",
        description: "Quality frozen beef.",
        image: "images/beef.jpg",
        featured: false,
        hue: 10
    },
    {
        id: 23,
        name: "Turkey Wings",
        category: "Chicken & Turkey",
        price: 72,
        unit: "kg",
        description: "Frozen turkey wings.",
        image: "images/turkey-wings.jpg",
        featured: false,
        hue: 25
    },
    {
        id: 24,
        name: "Tilapia Big",
        category: "Fish & Seafood",
        price: 40,
        unit: "kg",
        description: "Large frozen tilapia.",
        image: "images/tilapia-big.jpg",
        featured: false,
        hue: 190
    },
    {
        id: 25,
        name: "Tilapia Small",
        category: "Fish & Seafood",
        price: 20,
        unit: "kg",
        description: "Small frozen tilapia.",
        image: "images/tilapia-small.jpg",
        featured: false,
        hue: 185
    }
];

// PRODUCT CATEGORIES
const CATEGORIES = [
    ...new Set(PRODUCTS.map(product => product.category))
];

// FORMAT GHANA CURRENCY
function formatPrice(price) {
    return "GH₵" + price.toFixed(2);
}