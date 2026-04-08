'use client';

import React from 'react';
import Image from 'next/image';
import { Plus, Check, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Dish } from '@/types';
import { useCartStore } from '@/store/useCartStore';

interface DishCardProps {
  dish: Dish;
}

const DishCard: React.FC<DishCardProps> = ({ dish }) => {
  const addItem = useCartStore((state) => state.addItem);
  const items = useCartStore((state) => state.items);
  const isInCart = items.some((item) => item.id === dish.id);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="card overflow-hidden group flex flex-col h-full bg-white border-0 shadow-sm border-gray-100/50"
    >
      {/* Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={dish.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1000'}
          alt={dish.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm flex items-center space-x-1">
          <Star size={14} className="text-secondary fill-secondary" />
          <span className="text-xs font-bold text-charcoal">4.8</span>
        </div>
        {!dish.is_available && (
          <div className="absolute inset-0 bg-charcoal/60 backdrop-blur-[2px] flex items-center justify-center">
            <span className="text-white font-bold px-4 py-2 border-2 border-white rounded-lg">Sold Out</span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-black font-outfit text-charcoal line-clamp-1 group-hover:text-primary transition-colors">
            {dish.name}
          </h3>
          <span className="text-lg font-bold text-primary font-outfit">
            ₹{dish.price.toFixed(2)}
          </span>
        </div>
        <p className="text-charcoal/60 text-sm leading-relaxed mb-6 line-clamp-2 flex-grow">
          {dish.description}
        </p>

        {/* Action button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            if (dish.is_available) addItem(dish);
          }}
          disabled={!dish.is_available}
          className={`w-full flex items-center justify-center space-x-2 py-3 rounded-xl font-bold transition-all duration-300 ${
            isInCart
              ? 'bg-secondary/20 text-charcoal'
              : 'bg-primary text-white hover:shadow-lg hover:shadow-primary/30 active:scale-95'
          } ${!dish.is_available ? 'opacity-50 cursor-not-allowed grayscale' : ''}`}
        >
          {isInCart ? (
            <>
              <Check size={18} />
              <span>Added to Cart</span>
            </>
          ) : (
            <>
              <Plus size={18} />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
};

export default DishCard;
