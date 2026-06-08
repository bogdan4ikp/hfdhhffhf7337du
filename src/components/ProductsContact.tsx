import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, PackageSearch, ShoppingBag } from 'lucide-react';

export function ProductsContact() {
  const products = [
    {
      name: "Океаническая рыбная феерия",
      description: "Дикая белая рыба в сочетании с богатым маслом лосося для шелковистой и блестящей шерсти.",
      image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=500&q=80",
      tag: "Бестселлер",
      price: "$24"
    },
    {
      name: "Фермерская птица",
      description: "Курица и индейка свободного выгула, богатая незаменимыми аминокислотами для крепких мышц.",
      image: "https://images.unsplash.com/photo-1524511751214-b0a384dd9afe?auto=format&fit=crop&w=500&q=80",
      price: "$21"
    },
    {
      name: "Формула здорового роста",
      description: "Повышенная калорийность и наличие DHA способствуют здоровому развитию мозга и зрения котят.",
      image: "https://images.unsplash.com/photo-1574516335198-5c4db61922fa?auto=format&fit=crop&w=500&q=80",
      price: "$26"
    }
  ];

  return (
    <section id="products" className="flex flex-col bg-brand-50 text-brand-900 border-b border-brand-200">
      
      {/* Products Segment */}
      <div className="relative border-b border-brand-200 bg-brand-900 text-white flex flex-col items-center text-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&w=2000&q=80" 
          alt="Cats playing" 
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay"
        />
        <div className="relative z-10 p-16 md:p-24 flex flex-col items-center w-full max-w-4xl mx-auto">
          <span className="text-[10px] font-bold uppercase tracking-widest text-brand-300 mb-4 inline-block">Идеальный рацион</span>
          <h2 className="font-serif text-3xl md:text-5xl text-white mb-6">Наши рецепты</h2>
          <p className="text-brand-100 text-sm max-w-lg leading-relaxed">Изысканные вкусовые сочетания, созданные, чтобы удовлетворить вкус даже самых требовательных кошачьих гурманов.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-brand-200 bg-brand-50 relative z-10">
        {products.map((product, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className={`p-8 group flex flex-col justify-between border-brand-200 ${idx !== products.length - 1 ? 'md:border-r border-b md:border-b-0' : ''}`}
          >
            <div>
              <div className="w-full aspect-square bg-brand-200 mb-6 flex items-center justify-center relative overflow-hidden group">
                {product.tag && (
                  <div className="absolute top-4 right-4 bg-brand-500 text-white text-[10px] font-bold uppercase tracking-wider py-1 px-3 z-10">
                    {product.tag}
                  </div>
                )}
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-90"
                />
              </div>
              <div className="flex items-center space-x-2 mb-3 text-brand-500">
                <PackageSearch size={16} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Формула</span>
              </div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-2 text-brand-800">{product.name}</h4>
              <p className="text-xs text-[#6B6B6B] leading-relaxed line-clamp-2">{product.description}</p>
            </div>
            <div className="mt-6 flex items-center justify-between pt-4 border-t border-brand-200 bg-brand-100/50 -mx-8 -mb-8 px-8 py-4">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#6B6B6B] mb-1">Premium Quality</span>
                <span className="text-lg font-serif italic text-brand-800">{product.price} <span className="text-xs non-italic text-[#6B6B6B]">/ кг</span></span>
              </div>
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-brand-800 text-white transition-colors cursor-pointer shadow-lg hover:scale-105 hover:bg-brand-600">
                <ShoppingBag size={16} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Contact & Footer Segment */}
      <div id="contact" className="grid grid-cols-1 md:grid-cols-2 bg-white">
        
        <div className="p-12 md:border-r border-b md:border-b-0 border-brand-200 flex flex-col justify-center">
          <h5 className="text-[10px] font-bold uppercase tracking-widest text-brand-500 mb-8">Главный офис</h5>
          <h2 className="font-serif text-3xl text-brand-800 mb-4">Связаться с нами</h2>
          <p className="text-sm text-[#6B6B6B] max-w-sm mb-8 leading-relaxed">У вас есть вопросы о наших ингредиентах, доставке или выборе правильного рецепта? Мы здесь, чтобы помочь.</p>
          
          <div className="flex items-start space-x-4 mb-4">
            <div className="w-8 h-8 flex items-center justify-center mt-1">
              <MapPin size={18} className="text-brand-800" />
            </div>
            <p className="text-xs leading-relaxed text-[#6B6B6B]">
              124 Feline Blvd<br/>
              Portland, OR 97204
            </p>
          </div>
        </div>

        <div className="p-12 flex flex-col justify-center text-sm bg-white">
          <h5 className="text-[10px] font-bold uppercase tracking-widest text-brand-500 mb-6">Связь</h5>
          
          <div className="space-y-4 mb-8">
            <a href="mailto:hello@velvetpaws.example.com" className="flex items-center space-x-4 text-[#6B6B6B] hover:text-brand-800 transition-colors w-fit">
              <Mail size={16} />
              <span>hello@velvetpaws.example.com</span>
            </a>
            <a href="tel:+18005557297" className="flex items-center space-x-4 text-[#6B6B6B] hover:text-brand-800 transition-colors w-fit">
              <Phone size={16} />
              <span>1-800-555-PAWS (7297)</span>
            </a>
          </div>

          <h5 className="text-[10px] font-bold uppercase tracking-widest text-brand-500 mb-4">Соцсети</h5>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 border border-brand-200 text-brand-800 hover:bg-brand-50 flex items-center justify-center transition-colors">
              <Instagram size={16} />
            </a>
            <a href="#" className="w-10 h-10 border border-brand-200 text-brand-800 hover:bg-brand-50 flex items-center justify-center transition-colors">
              <Facebook size={16} />
            </a>
            <a href="#" className="w-10 h-10 border border-brand-200 text-brand-800 hover:bg-brand-50 flex items-center justify-center transition-colors">
              <Twitter size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Legal Footer */}
      <div className="border-t border-brand-200 px-12 py-6 bg-white flex flex-col md:flex-row items-center justify-between text-[10px] text-[#888] uppercase tracking-widest">
        <p>&copy; {new Date().getFullYear()} Velvet Paws Nutrition. Все права защищены.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-brand-800 transition-colors">Политика конфиденциальности</a>
          <a href="#" className="hover:text-brand-800 transition-colors">Условия обслуживания</a>
        </div>
      </div>
      
    </section>
  );
}
