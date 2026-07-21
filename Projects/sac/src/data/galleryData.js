// Gallery data with proper image imports.
// NOTE: Local images MUST be imported like below so Vite bundles them.
// Relative string paths ("../images/x.jpg") inside JSON do NOT work in production.
// When you replace the remote placeholder URLs with your own photos,
// put the photo in src/images/, import it here, and use the variable.

import perumal from '../images/perumal.jpg';
import krishna from '../images/krishna.jpg';
import banner from '../images/banner.jpeg';
import thirumal from '../images/thirumal.jpeg';

const galleryItems = [
  {
    image: "https://wallpapers.com/images/hd/nataraja-dark-metallic-figurine-18h8g44xaidpp9vh.jpg",
    title: "Lord Nataraja — Cosmic Dancer",
    material: "Panchaloha (Five Sacred Metals)",
    category: "panchaloha",
    description: "36-inch utsava vigraha, 18 kg, Chola-inspired iconography with consecration performed at Chidambaram."
  },
  {
    image: "https://tse4.mm.bing.net/th/id/OIP.Rucsj7VUNJi9Kb2fCa_4OQHaG2?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    title: "Lord Ganesha — Vighnaharta",
    material: "Brass with 24K Gold Polish",
    category: "brass",
    description: "24-inch brass vigraha with hand-chased ornaments and natural antique patina finish."
  },
  {
    image: perumal,
    title: "Sri Venkateswara Perumal",
    material: "Brass with Gold Kavasam",
    category: "brass",
    description: "30-inch standing Perumal with intricately embossed kavacham and sacred conch-disc attributes."
  },
  {
    image: "https://viha.online/cdn/shop/products/vishnusivalingam1_1080x.jpg?v=1610863996",
    title: "Panchaloha Shivalingam",
    material: "Panchaloha with Silver Inlay",
    category: "panchaloha",
    description: "Hand-cast Panchaloha lingam with yoni peetham, suitable for abhishekam and daily puja."
  },
  {
    image: krishna,
    title: "Lord Krishna — Vennaithazhi",
    material: "Bronze with Traditional Patina",
    category: "bronze",
    description: "Butter-thief Krishna in classic Chola bronze style with museum-grade green patina."
  },
  {
    image: banner,
    title: "Temple Rajagopuram Finial",
    material: "Copper Sheet Repoussé",
    category: "copper",
    description: "Hand-hammered copper kalasam and finial elements for temple gopuram restoration."
  },
  {
    image: "https://wallpaperaccess.com/full/1398314.jpg",
    title: "Goddess Lakshmi — Kamalasanam",
    material: "Panchaloha with Kemp Stones",
    category: "panchaloha",
    description: "Seated Lakshmi on lotus pedestal with hand-set kemp ruby and emerald ornamentation."
  },
  {
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=870&q=80",
    title: "Lord Murugan — Shanmukha",
    material: "Brass with Silver Kavacham",
    category: "brass",
    description: "Six-faced Murugan with vel and peacock vahana, crafted for Palani temple tradition."
  },
  {
    image: "https://images.unsplash.com/photo-1631549916768-4119c0ce8d12?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
    title: "Brass Temple Deepam Set",
    material: "Brass Sheet Embossing",
    category: "brass",
    description: "Twelve-piece embossed deepam set with traditional kolam patterns for temple alankaram."
  },
  {
    image: "https://images.unsplash.com/photo-1621370273685-5b3f2d6b729d?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
    title: "Lord Shiva — Nataraja Base Panel",
    material: "Copper Repoussé Panel",
    category: "copper",
    description: "Apasmara suppression panel in hand-hammered copper for Nataraja sanctum backdrop."
  },
  {
    image: "https://images.unsplash.com/photo-1598838071050-6efde0a57a6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=870&q=80",
    title: "Lord Vishnu — Anantha Shayanam",
    material: "Panchaloha, 4-Foot Installation",
    category: "panchaloha",
    description: "Reclining Vishnu on Adisesha, commissioned for a new temple in Tamil Nadu."
  },
  {
    image: thirumal,
    title: "Thirumal Vigraha — Alankaram Ready",
    material: "Brass with Gold Leaf Finish",
    category: "brass",
    description: "Standing Thirumal with detachable alankaram pieces for daily temple decoration."
  }
];

export default galleryItems;
