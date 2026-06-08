import { motion } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export function Hero() {
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
      // In case autoplay was blocked, we can try to play
      videoRef.current.play().catch(() => {
        // Autoplay blocked handling can go here
      });
    }
  }, [isMuted]);

  return (
    <section className="relative h-screen min-h-[600px] w-full bg-black flex flex-col overflow-hidden">
      
      {/* Navigation Layer */}
      <nav className="h-16 px-6 md:px-12 flex shrink-0 items-center justify-between z-20 text-white">
        <div className="flex items-center w-full justify-between max-w-7xl mx-auto">
          <div className="flex items-center">
            <span className="font-serif text-xl font-bold tracking-tight text-white drop-shadow-md">VELVET PAWS</span>
          </div>
          <div className="hidden md:flex items-center space-x-8 text-xs font-semibold uppercase tracking-widest text-white/90 drop-shadow-md">
            <a href="#about" className="hover:text-white transition-colors">О нас</a>
            <a href="#products" className="hover:text-white transition-colors">Продукция</a>
            <a href="#contact" className="hover:text-white transition-colors">Контакты</a>
          </div>
        </div>
      </nav>

      {/* Video Background Layer */}
      <div className="absolute inset-0 z-0 bg-black">
        <video 
          ref={videoRef}
          className={`w-full h-full object-cover transition-opacity duration-1000 ${isVideoReady ? 'opacity-100' : 'opacity-0'}`}
          src="/2_5273961054823555594.mp4"
          autoPlay
          loop
          playsInline
          muted={isMuted}
          onCanPlay={() => setIsVideoReady(true)}
        />
        {/* Очень легкое затемнение только для читабельности текста */}
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/60 to-transparent"></div>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-end pb-24 lg:items-start px-6 md:px-12 w-full max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
           className="w-full text-center lg:text-left drop-shadow-xl"
        >
          <h1 className="font-serif text-5xl md:text-7xl text-white leading-tight mb-6">
            Питание, достойное <br className="hidden md:block" />
            королей.
          </h1>
        </motion.div>
      </div>

      {/* Audio Controls */}
      <button
        onClick={() => setIsMuted(!isMuted)}
        className="absolute bottom-8 right-8 z-20 w-12 h-12 bg-black/30 hover:bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors border border-white/20"
        title={isMuted ? "Включить звук" : "Выключить звук"}
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>

    </section>
  );
}
