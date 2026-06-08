import { Hero } from './components/Hero';
import { About } from './components/About';
import { ProductsContact } from './components/ProductsContact';

export default function App() {
  return (
    <main className="min-h-screen bg-brand-50 font-sans selection:bg-brand-200 selection:text-brand-900 scroll-smooth">
      {/* 
        Block 1: Hero Video / Image 
      */}
      <Hero />
      
      {/* 
        Block 2: About Us 
      */}
      <About />
      
      {/* 
        Block 3: Products and Contact (Footer) 
      */}
      <ProductsContact />
    </main>
  );
}
