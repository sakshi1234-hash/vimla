import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star, Clock, ShieldCheck, Utensils } from 'lucide-react';

const HomePage = () => {
  const categories = [
    { name: 'Italian', image: '/images/veggie_pizza.png', count: 12 },
    { name: 'North Indian', image: '/images/paneer_tikka.png', count: 18 },
    { name: 'South Indian', image: '/images/rava_dosa.jpg', count: 15 },
    { name: 'Rajasthani', image: '/images/dal_baati.png', count: 4 },
  ];

  return (
    <div className="flex flex-col gap-24 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white-pure pt-16 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20">
                <Star size={16} className="text-secondary fill-secondary" />
                <span className="text-sm font-black text-charcoal tracking-wide uppercase">Pure Vegetarian Cloud Kitchen</span>
              </div>
              <h1 className="text-6xl lg:text-8xl font-outfit font-black text-charcoal leading-[1.1]">
                Pure <span className="text-primary">Veg</span>. <br/>
                Pure <span className="text-primary">Delight</span>.
              </h1>
              <p className="text-xl text-charcoal/60 font-medium max-w-lg leading-relaxed">
                VIMLA Cloud Kitchen presents a curated 100% vegetarian experience. Taste the future of gourmet meat-free dining delivered daily.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/menu" className="btn-primary text-center flex items-center justify-center space-x-2">
                  <span>Explore Menu</span>
                  <ArrowRight size={20} />
                </Link>
                <Link href="/inquiries" className="btn-secondary text-center">
                  Franchise Inquiry
                </Link>
              </div>
              <div className="flex items-center space-x-8 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-black font-outfit text-charcoal">50+</div>
                  <div className="text-xs font-bold text-charcoal/40 uppercase tracking-widest">Veg Dishes</div>
                </div>
                <div className="h-10 w-px bg-gray-100"></div>
                <div className="text-center">
                  <div className="text-3xl font-black font-outfit text-charcoal">20m</div>
                  <div className="text-xs font-bold text-charcoal/40 uppercase tracking-widest">Avg. Time</div>
                </div>
                <div className="h-10 w-px bg-gray-100"></div>
                <div className="text-center">
                  <div className="text-3xl font-black font-outfit text-charcoal">4.9/5</div>
                  <div className="text-xs font-bold text-charcoal/40 uppercase tracking-widest">Rating</div>
                </div>
              </div>
            </div>
            {/* Hero Image */}
            <div className="relative aspect-square lg:aspect-[4/5]">
              <div className="absolute inset-0 bg-primary/5 rounded-[40px] transform rotate-3"></div>
              <Image
                src="/images/hero_veg.png"
                alt="Delicious Vegetarian Feast"
                fill
                priority
                className="object-cover rounded-[40px] shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl z-20 animate-bounce duration-[3000ms]">
                <div className="flex items-center gap-4">
                  <div className="bg-secondary p-3 rounded-2xl">
                    <Utensils className="text-charcoal" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-charcoal/40 uppercase tracking-tighter">100% VEG</p>
                    <p className="font-black text-charcoal">Gourmet Selection</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-black font-outfit text-charcoal mb-2">Explore <span className="text-primary">Categories</span></h2>
            <p className="text-charcoal/60 font-medium">Curated menus for every craving.</p>
          </div>
          <Link href="/menu" className="text-primary font-black flex items-center gap-1 hover:gap-2 transition-all">
            See All Menu <ArrowRight size={18} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <Link key={cat.name} href={`/menu?category=${cat.name.toLowerCase()}`} className="group relative overflow-hidden rounded-3xl aspect-[4/3]">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8">
                <p className="text-white/60 text-sm font-bold uppercase tracking-widest mb-1">{cat.count} Dishes</p>
                <h3 className="text-2xl font-black font-outfit text-white">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Signature Section */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-xs font-black tracking-widest uppercase mb-2">
            Chef's Special
          </div>
          <h2 className="text-5xl font-black font-outfit text-charcoal">Signature <span className="text-primary">Collection</span></h2>
          <p className="text-charcoal/60 font-medium max-w-2xl mx-auto">Our most celebrated vegetarian masterpieces, crafted with exclusive spices and artisanal techniques.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="relative group overflow-hidden rounded-[40px] bg-charcoal aspect-[16/9] flex items-center p-12">
             <div className="relative z-10 space-y-6 max-w-xs">
                <h3 className="text-3xl font-black font-outfit text-white">Truffle Luxe Pasta</h3>
                <p className="text-white/60 font-medium">Infused with black winter truffles and gold-pressed olive oil.</p>
                <Link href="/menu" className="inline-flex items-center space-x-2 text-secondary font-black group-hover:gap-3 transition-all">
                   <span>Order Signature</span>
                   <ArrowRight size={20} />
                </Link>
             </div>
              <div className="absolute right-0 top-0 bottom-0 w-1/2 overflow-hidden">
                <Image 
                  src="https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=1000" 
                  alt="Signature Pasta" 
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
          </div>
          <div className="relative group overflow-hidden rounded-[40px] bg-secondary aspect-[16/9] flex items-center p-12">
             <div className="relative z-10 space-y-6 max-w-xs">
                <h3 className="text-3xl font-black font-outfit text-charcoal">Royal Paneer</h3>
                <p className="text-charcoal/60 font-medium">Smoked cottage cheese in a 24-hour slow-cooked velvet gravy.</p>
                <Link href="/menu" className="inline-flex items-center space-x-2 text-charcoal font-black group-hover:gap-3 transition-all">
                   <span>Order Signature</span>
                   <ArrowRight size={20} />
                </Link>
             </div>
             <div className="absolute right-0 top-0 bottom-0 w-1/2 overflow-hidden">
                <Image 
                  src="/images/paneer_tikka.png" 
                  alt="Royal Paneer" 
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
             </div>
          </div>
        </div>
      </section>

      {/* Offers Section */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="bg-primary rounded-[50px] p-10 md:p-20 relative overflow-hidden text-center lg:text-left">
           <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-white space-y-6">
                 <div className="inline-block bg-white/20 text-white px-6 py-2 rounded-full text-xs font-black tracking-widest uppercase mb-4">
                    Special Promotions
                 </div>
                 <h2 className="text-5xl md:text-7xl font-black font-outfit leading-tight text-white mb-6">
                    Sunday Special <br/>
                    <span className="text-secondary">Flat 20% Off</span>
                 </h2>
                 <p className="text-white/80 font-medium text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
                    Celebrate your weekends with VIMLA's Royal Feast. Use code <span className="font-black border-b-2 border-secondary text-secondary">SUNDAYROYAL</span> every Sunday.
                 </p>
                 <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <div className="bg-charcoal p-6 rounded-3xl border border-white/10 text-left">
                       <p className="text-xs font-black text-white/40 uppercase tracking-widest mb-1">Festival Offer</p>
                       <p className="text-xl font-black text-white font-outfit">Code: VIMLAFEST</p>
                       <p className="text-sm font-bold text-secondary">Extra 15% Savings</p>
                    </div>
                    <Link href="/menu" className="btn-secondary h-auto py-6 px-10 flex items-center justify-center">
                       Claim Offer Now
                    </Link>
                 </div>
              </div>
              <div className="relative hidden lg:block h-[500px]">
                 <Image 
                   src="/images/rasmalai.png" 
                   alt="Special Dessert Deal" 
                   fill
                   className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700"
                 />
              </div>
           </div>
           {/* Abstract shapes */}
           <div className="absolute -top-24 -right-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
           <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-charcoal/10 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-xs font-black tracking-widest uppercase mb-2">
            The VIMLA Experience
          </div>
          <h2 className="text-5xl font-black font-outfit text-charcoal">Our Royal <span className="text-primary">Standard</span></h2>
          <p className="text-charcoal/60 font-medium max-w-2xl mx-auto">Beyond just a cloud kitchen, we operate with the precision and elegance of a five-star dining legend.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-[600px]">
           <div className="md:col-span-8 relative rounded-[40px] overflow-hidden group">
              <Image 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200" 
                alt="Luxury Dining Ambiance" 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent flex flex-col justify-end p-10 opacity-0 group-hover:opacity-100 transition-opacity">
                 <h4 className="text-2xl font-black text-white font-outfit">The Grand Hall</h4>
                 <p className="text-white/60 font-medium">Inspired by royal Indian heritage and modern architecture.</p>
              </div>
           </div>
           <div className="md:col-span-4 grid grid-rows-2 gap-6">
              <div className="relative rounded-[40px] overflow-hidden group">
                 <Image 
                   src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800" 
                   alt="Master Chef Plating" 
                   fill 
                   className="object-cover transition-transform duration-1000 group-hover:scale-105"
                 />
                 <div className="absolute inset-x-0 bottom-0 bg-charcoal/40 backdrop-blur-md p-6 translate-y-full group-hover:translate-y-0 transition-transform">
                    <p className="text-white font-black text-sm uppercase tracking-widest">Gourmet Precision</p>
                 </div>
              </div>
              <div className="relative rounded-[40px] overflow-hidden group">
                 <Image 
                   src="https://images.unsplash.com/photo-1550966842-2849bcd9e927?auto=format&fit=crop&q=80&w=800" 
                   alt="Table Setup" 
                   fill 
                   className="object-cover transition-transform duration-1000 group-hover:scale-105"
                 />
                 <div className="absolute inset-x-0 bottom-0 bg-secondary/80 backdrop-blur-md p-6 translate-y-full group-hover:translate-y-0 transition-transform">
                    <p className="text-charcoal font-black text-sm uppercase tracking-widest">Heritage Table</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-charcoal py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
            <div className="space-y-4">
              <div className="bg-primary/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck className="text-primary" size={28} />
              </div>
              <h3 className="text-xl font-black font-outfit text-white">Hygiene First</h3>
              <p className="text-white/60 font-medium leading-relaxed">Our kitchens follow strict ISO standards for safety and cleanliness. Quality you can trust.</p>
            </div>
            <div className="space-y-4">
              <div className="bg-secondary/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                <Utensils className="text-secondary" size={28} />
              </div>
              <h3 className="text-xl font-black font-outfit text-white">Chef Curated</h3>
              <p className="text-white/60 font-medium leading-relaxed">Every dish is crafted by top-tier chefs using locally sourced fresh ingredients daily.</p>
            </div>
            <div className="space-y-4">
              <div className="bg-primary/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                <Clock className="text-primary" size={28} />
              </div>
              <h3 className="text-xl font-black font-outfit text-white">Live Tracking</h3>
              <p className="text-white/60 font-medium leading-relaxed">Track your hunger in real-time from our kitchen to your dining table with precise GPS.</p>
            </div>
          </div>

          <div className="h-px bg-white/5 w-full mb-20"></div>

          {/* Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
             {[
               { name: "Rahul S.", text: "Best veg food in the city! The Paneer Tikka is legendary." },
               { name: "Ananya M.", text: "Authentic flavors and super fast delivery. Highly recommended." },
               { name: "Vikram K.", text: "The quality of ingredients is clearly premium. Worth every penny." },
               { name: "Sonia P.", text: "Minimalist ordering, maximalist taste. VIMLA is my daily go-to." }
             ].map((item, idx) => (
               <div key={idx} className="bg-white/5 p-8 rounded-3xl backdrop-blur-sm border border-white/5">
                 <div className="flex gap-1 mb-4">
                   {[...Array(5)].map((_, i) => <Star key={i} size={14} className="text-secondary fill-secondary" />)}
                 </div>
                 <p className="text-white/80 font-medium text-sm leading-relaxed mb-6 italic">"{item.text}"</p>
                 <p className="text-white font-black font-outfit text-sm">{item.name}</p>
               </div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
