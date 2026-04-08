'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ChefHat, Pizza, Soup, ShoppingBag, MessageSquare } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import DishCard from '@/components/DishCard';
import { Dish } from '@/types';
import { supabase } from '@/lib/supabase';

// Detailed mock data for premium brand experience
const MOCK_DISHES: Dish[] = [
  // Italian (Category 1)
  { id: 'it-1', name: 'Veggie Supreme Pizza', description: 'Wood-fired thin crust loaded with bell peppers, olives, mushrooms, and premium mozzarella.', price: 449, category_id: '1', image_url: '/images/veggie_pizza.png', is_available: true },
  { id: 'it-2', name: 'Truffle Mushroom Pasta', description: 'Creamy fettuccine infused with black truffle oil and wild forest mushrooms.', price: 599, category_id: '1', image_url: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=1000', is_available: true },
  { id: 'it-3', name: 'Pesto Gnocchi', description: 'Hand-rolled potato gnocchi in a vibrant basil pesto sauce with pine nuts.', price: 499, category_id: '1', image_url: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=1000', is_available: true },
  { id: 'it-4', name: 'Spinach & Ricotta Lasagna', description: 'Layers of fresh pasta, creamy ricotta, and leaf spinach in marinara sauce.', price: 549, category_id: '1', image_url: 'https://images.unsplash.com/photo-1619895092538-128341789043?auto=format&fit=crop&q=80&w=1000', is_available: true },

  // North Indian (Category 2)
  { id: 'ni-1', name: 'Paneer Tikka Masala', description: 'Gourmet cottage cheese cubes in a rich, velvety tomato gravy with silk-smooth texture.', price: 349, category_id: '2', image_url: '/images/paneer_tikka.png', is_available: true },
  { id: 'ni-2', name: 'Dal Makhani Royale', description: 'Slow-cooked black lentils simmered for 24 hours with cream and butter.', price: 299, category_id: '2', image_url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=1000', is_available: true },
  { id: 'ni-3', name: 'Malai Kofta Deluxe', description: 'Cheese and vegetable dumplings in a rich, creamy saffron-cashew gravy.', price: 379, category_id: '2', image_url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=1000', is_available: true },
  { id: 'ni-4', name: 'Chole Bhature Delhi', description: 'Classic fluffy bhature served with spiced chickpeas, pickled onions, and green chili.', price: 249, category_id: '3', image_url: '/images/chole_bhature.png', is_available: true },

  // South Indian (Category 3)
  { id: 'si-1', name: 'Ghee Podi Dosa', description: 'Crispy rice crêpe smeared with aromatic ghee and spiced gunpowder lentil mix.', price: 189, category_id: '3', image_url: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&q=80&w=800', is_available: true },
  { id: 'si-2', name: 'Rava Onion Masala Dosa', description: 'Thin semolina crêpe with roasted onions and spiced potato filling.', price: 219, category_id: '3', image_url: '/images/rava_dosa.jpg', is_available: true },
  { id: 'si-3', name: 'Hyderabadi Veg Biryani', description: 'Fragrant basmati rice layered with garden vegetables and saffron-infused spices.', price: 329, category_id: '3', image_url: '/images/biryani.jpg', is_available: true },

  // Desserts & Beverages (Category 4)
  { id: 'db-1', name: 'Royal Gulab Jamun', description: 'Warm milk dumplings in saffron-infused syrup, topped with silver leaf.', price: 129, category_id: '4', image_url: 'https://images.unsplash.com/photo-1589119908995-c6837fa14848?auto=format&fit=crop&q=80&w=800', is_available: true },
  { id: 'db-4', name: 'Royal Rasmalai Silk', description: 'Soft cheese patties in saffron cream milk, garnished with premium pistachios.', price: 179, category_id: '4', image_url: '/images/rasmalai.png', is_available: true },
  { id: 'db-2', name: 'Kesar Mango Lassi', description: 'Pureed Alphonso mangoes blended with thick yogurt and Greek honey.', price: 149, category_id: '4', image_url: '/images/mango_lassi.jpg', is_available: true },
  { id: 'db-5', name: 'Royal Kesariya Thandai', description: 'Traditional spiced milk with almonds, saffron, and cooling rose petals.', price: 159, category_id: '4', image_url: '/images/thandai.png', is_available: true },
  { id: 'db-3', name: 'Eggless Tiramisu', description: 'Classic Italian dessert with espresso-soaked sponge and mascarpone cream.', price: 299, category_id: '4', image_url: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=1000', is_available: true },

  // Rajasthani (Category 5)
  { id: 'rj-1', name: 'Dal Baati Churma', description: 'Traditional Rajasthani feast: 4 baatis with spicy panchmel dal and pure ghee churma.', price: 449, category_id: '5', image_url: '/images/dal_baati.png', is_available: true },
  { id: 'rj-2', name: 'Royal Kesariya Ghewar', description: 'Traditional honeycomb sweet soaked in saffron syrup and topped with malai.', price: 349, category_id: '5', image_url: '/images/ghewar.jpg', is_available: true },
  { id: 'rj-3', name: 'Jodhpur Mirchi Bada', description: 'Spice-crusted large green chilies stuffed with potato and fried till golden (4 pcs).', price: 199, category_id: '5', image_url: '/images/mirchi_bada.png', is_available: true },
  { id: 'rj-4', name: 'Royal Mawa Kachori', description: 'Crispy Jodhpuri pastry stuffed with rich mawa, nuts, and cardamom syrup.', price: 249, category_id: '5', image_url: '/images/mawa_kachori.png', is_available: true },
];

const CATEGORIES = [
  { id: 'all', name: 'All Dishes', icon: ChefHat },
  { id: 'italian', name: 'Italian', icon: Pizza },
  { id: 'north indian', name: 'North Indian', icon: Soup },
  { id: 'south indian', name: 'South Indian', icon: Soup },
  { id: 'desserts', name: 'Drinks & Sweets', icon: Soup },
  { id: 'rajasthani', name: 'Rajasthani', icon: Soup },
];

const MenuContent = () => {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [dishes, setDishes] = useState<Dish[]>(MOCK_DISHES);
  const { items, getTotalPrice, clearCart, setLastOrderId, getTotalItems } = useCartStore();
  const totalPrice = getTotalPrice();
  const itemCount = getTotalItems();
  const [searchQuery, setSearchQuery] = useState('');

  // Enhanced Filtering Logic
  const filteredDishes = dishes.filter(dish => {
    const matchesCategory = activeCategory === 'all' || 
                           (activeCategory === 'italian' && dish.category_id === '1') ||
                           (activeCategory === 'north indian' && dish.category_id === '2') ||
                           (activeCategory === 'south indian' && dish.category_id === '3') ||
                           (activeCategory === 'desserts' && dish.category_id === '4') ||
                           (activeCategory === 'rajasthani' && dish.category_id === '5');
    const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dish.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div className="space-y-4">
          <h1 className="text-5xl font-black font-outfit text-charcoal">Our <span className="text-primary">Menu</span></h1>
          <p className="text-charcoal/60 font-medium text-lg max-w-xl">Curated flavors for the modern palate. Every dish is a masterpiece of cloud-kitchen efficiency.</p>
        </div>

        {/* Search & Shortcuts */}
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative group w-full sm:w-80">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-charcoal/30 group-focus-within:text-primary transition-colors">
              <Search size={18} />
            </div>
            <input
              type="text"
              placeholder="Search for dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white border border-gray-100 shadow-sm focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-medium"
            />
          </div>
          <button className="flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-4 rounded-2xl font-black text-sm shadow-xl shadow-[#25D366]/20 active:scale-95 transition-all">
             <MessageSquare size={18} />
             <span>Order on WhatsApp</span>
          </button>
        </div>
      </div>

      {/* Floating Cart Button (Mobile) */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: itemCount > 0 ? 0 : 100 }}
        className="fixed bottom-8 left-4 right-4 z-50 md:hidden"
      >
        <Link href="/checkout" className="flex items-center justify-between bg-charcoal text-white p-6 rounded-3xl shadow-2xl shadow-charcoal/40">
           <div className="flex items-center gap-4">
              <div className="bg-primary p-2 rounded-xl">
                 <ShoppingBag size={20} />
              </div>
              <div>
                 <p className="text-xs font-bold text-white/40 uppercase tracking-widest leading-none mb-1">{itemCount} Items</p>
                 <p className="font-black text-lg leading-none">View Basket</p>
              </div>
           </div>
           <p className="text-xl font-black font-outfit">₹{totalPrice.toFixed(2)}</p>
        </Link>
      </motion.div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-4 mb-12">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-bold transition-all ${
                isActive 
                  ? 'bg-charcoal text-white shadow-xl shadow-charcoal/20 scale-105' 
                  : 'bg-white text-charcoal/60 hover:bg-gray-50 border border-gray-100'
              }`}
            >
              <Icon size={18} />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Dishes Grid */}
      <AnimatePresence mode="popLayout">
        {filteredDishes.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
          >
            {filteredDishes.map((dish) => (
              <motion.div
                key={dish.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <DishCard dish={dish} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200"
          >
            <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Filter className="text-gray-300" size={32} />
            </div>
            <h3 className="text-xl font-bold text-charcoal mb-2">No dishes found</h3>
            <p className="text-charcoal/40">Try adjusting your filters or search terms.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MenuPage = () => {
  return (
    <Suspense fallback={<div className="text-center py-20">Loading menu...</div>}>
      <MenuContent />
    </Suspense>
  );
};

export default MenuPage;
