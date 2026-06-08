import { motion } from 'motion/react';
import { Heart, CheckCircle, Shield } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: <Heart size={20} className="text-brand-800" />,
      title: "100% Натуральные ингредиенты",
      description: "Мы используем только высококачественное мясо и морскую рыбу. Никаких сомнительных субпродуктов."
    },
    {
      icon: <Shield size={20} className="text-brand-800" />,
      title: "Одобрено ветеринарами",
      description: "Разработано ведущими специалистами по питанию кошек для поддержания здоровья и энергии."
    },
    {
      icon: <CheckCircle size={20} className="text-brand-800" />,
      title: "Никаких добавок",
      description: "Без злаков, без глютена и абсолютно без искусственных консервантов и красителей."
    }
  ];

  return (
    <section id="about" className="py-24 bg-brand-100 border-b border-brand-200 text-brand-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-brand-500 transform translate-x-4 translate-y-4"></div>
            <img 
              src="https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=80" 
              alt="Healthy cat enjoying a meal" 
              className="relative object-cover w-full h-[600px] border border-brand-200 shadow-2xl"
            />
            
            {/* Secondary image for "scientific" flair */}
            <div className="absolute -bottom-10 -right-10 border-8 border-brand-100 shadow-2xl hidden md:block w-64 h-64 z-10">
              <img 
                src="https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=500&q=80" 
                alt="Cat details closeup" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Badge */}
            <div className="absolute top-10 -left-12 bg-white p-6 border border-brand-200 shadow-xl max-w-[220px] md:block hidden z-20">
              <div className="flex select-none text-brand-500 mb-3 space-x-1">
                {'★★★★★'.split('').map((star, i) => <span key={i}>{star}</span>)}
              </div>
              <p className="text-sm font-serif italic text-[#555] leading-relaxed">
                "Абсолютно лучший корм из всех, что я давала своему коту."
              </p>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div className="border-l border-brand-200 pl-8">
              <h2 className="font-serif text-3xl md:text-4xl text-brand-800 mb-6 leading-tight">
                Создано с <span className="italic text-brand-500">любовью</span>,<br/> подтверждено наукой.
              </h2>
              <p className="text-sm text-[#555] leading-relaxed">
                В Velvet Paws мы верим, что кошки — это не просто питомцы, это семья. 
                Именно поэтому мы потратили более десяти лет на создание идеального рецепта, который удовлетворяет их природные инстинкты, 
                обеспечивая при этом сбалансированное питание, необходимое им каждый день.
              </p>
            </div>

            <div className="space-y-6">
              {features.map((feature, idx) => (
                <div key={idx} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-white border border-brand-200 flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-brand-800 mb-2">{feature.title}</h3>
                    <p className="text-[#555] text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
