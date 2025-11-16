import img1 from './assets/facecream.jpg';
import img2 from './assets/lipstick.jpg';
import img3 from './assets/shampo.jpg';
import img4 from './assets/lotion.jpg';

export const products = [
    {
        id: 1,
        name: "Radiance Face Cream",
        price: "$25",
        image: img1,
        description: "Lightweight cream enriched with vitamins to nourish and brighten your skin.",
        isNew: true,
    },
    {
        id: 2,
        name: "Natural Lipstick",
        price: "$15",
        image: img2,
        description: "Smooth and long-lasting lipstick made from natural pigments for vibrant lips.",
        isNew: false,
    },
    {
        id: 3,
        name: "Herbal Shampoo",
        price: "$18",
        image: img3,
        description: "Gentle herbal shampoo to strengthen hair and promote natural shine.",
        isNew: true,
    },
    {
        id: 4,
        name: "Moisturizing Lotion",
        price: "$20",
        image: img4,
        description: "Hydrating body lotion to keep your skin soft, smooth, and radiant.",
        isNew: false,
    },
];
