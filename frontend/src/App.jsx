import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import CompanyOverview from './sections/CompanyOverview';
import ProductsEcosystem from './sections/ProductsEcosystem';
import FormGeniusShowcase from './sections/FormGeniusShowcase';
import FormGeniusGrid from './sections/FormGeniusGrid';
import HowToUse from './sections/HowToUse';
import Pricing from './sections/Pricing';
import WhyUs from './sections/WhyUs';
import ContactForm from './sections/ContactForm';
import CTA from './sections/CTA';

export default function App() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <Hero />
      <CompanyOverview />
      <ProductsEcosystem />
      <FormGeniusShowcase />
      <FormGeniusGrid />
      <HowToUse />
      <Pricing />
      <WhyUs />
      <ContactForm />
      <CTA />
      <Footer />
    </div>
  );
}
