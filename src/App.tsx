import React, { useState } from 'react';
import { 
  Flame, 
  Phone, 
  Mail, 
  MessageSquare, 
  CheckCircle, 
  ChevronRight, 
  Menu, 
  X, 
  FileText, 
  Cpu, 
  ShieldCheck, 
  Send
} from 'lucide-react';

// Product data interface
interface Product {
  id: string;
  name: string;
  models: string;
  capacity?: string;
  temperature?: string;
  fuel: string;
  application: string;
  features?: string;
  details?: string[];
  image: string;
  badge?: string;
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    capacity: '',
    message: ''
  });
  const [showModal, setShowModal] = useState(false);

  // 6 products list with specifications
  const products: Product[] = [
    {
      id: 'oil-gas',
      name: 'Oil & Gas Steam/Hot Water Boilers',
      models: 'WNS, LHS, SZS',
      capacity: '0.1 – 50 T/H or 0.35 – 35 MW',
      fuel: 'Natural Gas, Diesel, LPG, Biogas, Dual-Fuel',
      application: 'Food processing, textile, chemical, laundry, hotels, hospitals',
      image: '/assets/products/oil-gas.jpg',
      badge: 'Most Popular in BD',
      details: [
        'High thermal efficiency up to 98% with condenser integration',
        'Fully automated operation via smart PLC control panel',
        'Dual-fuel burner compatibility for uninterrupted operation during gas shortages',
        'Low NOx emissions, fully compliant with environmental standards'
      ]
    },
    {
      id: 'biomass-coal',
      name: 'Coal & Biomass Steam Boilers',
      models: 'DZL, DZH, LHG, SZL',
      capacity: '0.1 – 45 T/H',
      fuel: 'Coal, wood chips, biomass pellets, palm shell, jute sticks, rice husk, sawdust',
      application: 'Agro-industry, rice mills, heating, food processing, textile, wood processing',
      image: '/assets/products/coal-biomass.png',
      badge: 'Most Popular in BD',
      details: [
        'Perfect energy solution for Bangladesh agro-industrial sector using local biomass waste',
        'Large combustion chamber ensures complete burning and high output',
        'Equipped with multi-cyclone dust collector for emission compliance',
        'Robust chain grate mechanism reduces manual feeding effort'
      ]
    },
    {
      id: 'electric',
      name: 'Electric Steam Boilers',
      models: 'WDR, LDR',
      capacity: '50 – 2000 kg/h',
      fuel: 'Electricity (Zero emission)',
      application: 'Hospitals, laboratories, food processing, sterilization, high-purity environments',
      image: '/assets/products/electric.png',
      details: [
        '100% clean steam production with no combustion or exhaust stack required',
        'Extremely compact footprint, easy to install in confined urban areas',
        'Quick steam generation within 5-10 minutes from cold start',
        'High-quality alloy heating elements with modular power control'
      ]
    },
    {
      id: 'thermal-oil',
      name: 'Thermal Oil Boilers',
      models: 'YY(Q)W, YLW, YDW',
      temperature: 'Up to 320°C',
      fuel: 'Gas, oil, coal, biomass, electricity',
      application: 'Chemical plants, asphalt heating, wood processing, textile drying, packaging',
      image: '/assets/products/thermal-oil.png',
      details: [
        'Delivers high temperatures (up to 320°C) at low, near-atmospheric system pressure',
        'Uniform heating control with high safety margin (no explosion risks)',
        'Closed-loop thermal oil circulation maximizes system heat retention',
        'Long service life with high-temperature grade steel coils'
      ]
    },
    {
      id: 'condensing',
      name: 'Condensing Hot Water Boilers',
      models: 'Full Premixed Condensing Series',
      fuel: 'Natural Gas, LPG',
      application: 'Hotels, schools, hospitals, residential buildings, commercial district heating',
      features: 'High efficiency, ultra-low NOx, compact wall-mounted or modular configurations',
      image: '/assets/products/condensing.png',
      details: [
        'Pre-mixed combustion technology achieves ultra-low NOx emission (<30mg/Nm³)',
        'Extracts latent heat from flue gas condensation for superior fuel efficiency',
        'Modulating burner scales fuel intake dynamically to match load demands',
        'Extremely low noise levels and minimal floor footprint'
      ]
    },
    {
      id: 'incinerators-auxiliary',
      name: 'Incinerators & Auxiliary Systems',
      models: 'Medical/Animal Waste Incinerators & Boiler Auxiliaries',
      fuel: 'Gas, Oil, or Dual-fuel (for incinerators)',
      application: 'Hospital waste management, municipal sanitation, complete boiler plant auxiliary systems',
      image: '/assets/products/incinerator.png',
      details: [
        'Includes burners, economizers, water softeners, control cabinets, dust collectors',
        'Multi-stage filtration systems to clean incinerator exhaust gases',
        'Boiler water pre-heaters (economizers) that save up to 10% on fuel bills',
        'Fully integrated PLC control cabinets custom-built for Bangladesh plant operators'
      ]
    }
  ];

  // Industries list for Bangladesh
  const bdIndustries = [
    { name: 'Garments & Textiles (RMG)', icon: '👕', desc: 'Providing consistent dry steam for fabric dyeing, washing, finishing, and pressing.' },
    { name: 'Rice Mills & Agro', icon: '🌾', desc: 'Utilizing rice husk & bagasse boilers to generate cheap, carbon-neutral steam for processing.' },
    { name: 'Pharmaceuticals', icon: '🧪', desc: 'Delivering sanitary, high-purity steam for sterile manufacturing lines and cleanrooms.' },
    { name: 'Food & Beverage', icon: '🥤', desc: 'Providing safe heating, pasteurization, and sterilization steam for food packaging lines.' },
    { name: 'Construction Materials', icon: '🏗️', desc: 'Supplying heavy-duty autoclaves and steam systems for high-pressure curing of AAC blocks.' },
    { name: 'Hospitals & Healthcare', icon: '🏥', desc: 'Powering laundry, cooking, heating, and sterilization equipment with electric or compact steam boilers.' }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleEnquireClick = (productName: string) => {
    setSelectedProduct(productName);
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp message
    const waPhone = '8801941646278';
    const text = `Hello Anton Boiler Bangladesh, 
I am interested in your boilers.
*Name:* ${formData.name}
*Company:* ${formData.company || 'N/A'}
*Phone:* ${formData.phone}
*Email:* ${formData.email || 'N/A'}
*Product of Interest:* ${selectedProduct || 'General Enquiry'}
*Capacity Required:* ${formData.capacity || 'Not Specified'}
*Message:* ${formData.message}

Please send me the specifications and a quote.`;

    const encodedText = encodeURIComponent(text);
    const waUrl = `https://wa.me/${waPhone}?text=${encodedText}`;
    
    // Open in new window
    window.open(waUrl, '_blank');
    
    // Show modal
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-brand-dark text-slate-100 font-sans antialiased selection:bg-brand-red-600 selection:text-white">
      
      {/* ==========================================
           HEADER / NAVBAR
         ========================================== */}
      <header className="sticky top-0 z-50 glass-panel border-b border-brand-border/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo area */}
            <a href="#home" className="flex items-center space-x-3 group">
              <img 
                src="/assets/logo.png" 
                alt="Anton Boiler Logo" 
                className="h-12 w-12 object-contain filter drop-shadow-[0_0_8px_rgba(217,73,72,0.4)] transition-transform duration-300 group-hover:scale-105" 
              />
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-bold tracking-tight text-white font-outfit">
                  ANTON <span className="text-brand-red-600">BOILER</span>
                </span>
                <span className="text-xs text-brand-red-500 font-semibold tracking-widest flex items-center">
                  🇧🇩 BANGLADESH REPRESENTATIVE
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
              <a href="#home" className="text-slate-300 hover:text-brand-red-600 transition-colors duration-200">Home</a>
              <a href="#about" className="text-slate-300 hover:text-brand-red-600 transition-colors duration-200">About</a>
              <a href="#products" className="text-slate-300 hover:text-brand-red-600 transition-colors duration-200">Products</a>
              <a href="#localization" className="text-slate-300 hover:text-brand-red-600 transition-colors duration-200">Local Focus</a>
              <a href="#team" className="text-slate-300 hover:text-brand-red-600 transition-colors duration-200">Team</a>
              <a href="#contact" className="px-5 py-2.5 rounded-lg bg-brand-red-600 hover:bg-brand-red-700 text-white font-semibold shadow-md shadow-brand-red-600/20 transition-all duration-300 hover:-translate-y-0.5">
                Get a Quote
              </a>
            </nav>

            {/* Mobile menu toggle */}
            <div className="flex md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-300 hover:text-white p-2"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden glass-panel border-t border-brand-border/60 px-4 pt-4 pb-6 space-y-3 absolute w-full left-0 transition-all duration-300">
            <a 
              href="#home" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-md hover:bg-brand-border/50 text-slate-200 font-medium"
            >
              Home
            </a>
            <a 
              href="#about" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-md hover:bg-brand-border/50 text-slate-200 font-medium"
            >
              About
            </a>
            <a 
              href="#products" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-md hover:bg-brand-border/50 text-slate-200 font-medium"
            >
              Products
            </a>
            <a 
              href="#localization" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-md hover:bg-brand-border/50 text-slate-200 font-medium"
            >
              Local Focus
            </a>
            <a 
              href="#team" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-md hover:bg-brand-border/50 text-slate-200 font-medium"
            >
              Team
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center w-full py-3 rounded-lg bg-brand-red-600 text-white font-bold"
            >
              Get a Quote
            </a>
          </div>
        )}
      </header>

      {/* ==========================================
           HERO SECTION
         ========================================== */}
      <section id="home" className="relative overflow-hidden pt-12 pb-24 md:py-32 flex items-center min-h-[90vh]">
        {/* Background Image with Dark Gradient overlays */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/hero-bg.png" 
            alt="Anton Boiler Installation" 
            className="w-full h-full object-cover opacity-25 filter grayscale brightness-75 scale-105" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/95 to-brand-dark/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark/50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left: Text & Pitch */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-brand-red-600/10 border border-brand-red-600/30 text-brand-red-500 font-bold text-xs uppercase tracking-wider">
                <Flame size={14} className="animate-pulse" />
                <span>China Top 10 Boiler Supplier</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-outfit leading-[1.1]">
                World-Class <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red-500 to-red-600 drop-shadow-[0_2px_10px_rgba(217,73,72,0.3)]">Industrial Boilers</span> <br />
                Delivered to Bangladesh
              </h1>
              <p className="text-lg text-slate-300 max-w-xl leading-relaxed">
                Henan Anton Boiler Co., Ltd. brings over 20 years of industrial excellence directly to Dhaka. Offering direct factory pricing, full Boiler Inspectorate compliance, and localized after-sales engineering support.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a href="#contact" className="px-8 py-4 rounded-lg bg-brand-red-600 hover:bg-brand-red-700 text-white font-bold text-center shadow-lg shadow-brand-red-600/30 transition-all duration-300 hover:-translate-y-1 flex items-center justify-center space-x-2">
                  <span>Enquire Now</span>
                  <ChevronRight size={18} />
                </a>
                <a href="#products" className="px-8 py-4 rounded-lg glass-panel hover:bg-brand-border/40 text-slate-200 font-bold text-center transition-all duration-300 hover:-translate-y-1">
                  View Product Catalog
                </a>
              </div>
            </div>

            {/* Hero Right: Premium Info Badge Box */}
            <div className="lg:col-span-5">
              <div className="glass-panel p-8 rounded-2xl border border-brand-border/60 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-red-600/10 rounded-bl-full blur-xl" />
                
                <h3 className="text-xl font-bold font-outfit text-white mb-6 border-b border-brand-border/40 pb-4">
                  🇧🇩 Bangladesh Representative Advantage
                </h3>

                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="text-brand-red-500 mt-1 flex-shrink-0" size={18} />
                    <div>
                      <h4 className="text-sm font-semibold text-white">Direct Factory Pricing</h4>
                      <p className="text-xs text-slate-400">Zero middleman markup directly from Henan workshop.</p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="text-brand-red-500 mt-1 flex-shrink-0" size={18} />
                    <div>
                      <h4 className="text-sm font-semibold text-white">Boiler Inspectorate Compliance</h4>
                      <p className="text-xs text-slate-400">Pristine documentation for seamless local approvals.</p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="text-brand-red-500 mt-1 flex-shrink-0" size={18} />
                    <div>
                      <h4 className="text-sm font-semibold text-white">Local Dhaka Engineering Office</h4>
                      <p className="text-xs text-slate-400">On-site commissioning, operator training & parts stock.</p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="text-brand-red-500 mt-1 flex-shrink-0" size={18} />
                    <div>
                      <h4 className="text-sm font-semibold text-white">Agro-Biomass Tailored Fuels</h4>
                      <p className="text-xs text-slate-400">Engineered to burn rice husks, jute sticks, and bagasse.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==========================================
           STATS SECTION
         ========================================== */}
      <section className="bg-brand-card/30 border-y border-brand-border/40 py-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            
            <div className="space-y-2">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-outfit text-white flex items-center justify-center">
                <span>26,000</span>
                <span className="text-brand-red-500 ml-1">m²</span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-400 uppercase tracking-wider">
                Modern Workshop
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-outfit text-white">
                36<span className="text-brand-red-500">+</span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-400 uppercase tracking-wider">
                Professional Engineers
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-outfit text-white">
                50<span className="text-brand-red-500">+</span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-400 uppercase tracking-wider">
                Countries Exported
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-outfit text-white flex items-center justify-center space-x-1">
                <ShieldCheck className="text-brand-red-500 h-8 w-8 sm:h-10 sm:w-10 inline" />
                <span className="text-base sm:text-lg">CE/ISO/EAC</span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-400 uppercase tracking-wider">
                Certified Quality
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ==========================================
           ABOUT SECTION (COMPANY OVERVIEW)
         ========================================== */}
      <section id="about" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* About Left: Gallery Box */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-brand-border">
              <img 
                src="/assets/factory-egypt.png" 
                alt="Anton Boiler manufacturing facility" 
                className="w-full h-80 lg:h-96 object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 glass-panel rounded-xl border border-brand-border/60">
                <p className="text-xs text-brand-red-400 font-bold uppercase tracking-widest">Manufacturing Center</p>
                <h4 className="text-lg font-bold text-white mt-1">26,000 m² Modern Workshop</h4>
                <p className="text-xs text-slate-300 mt-1">Stated-of-the-art cutting, bending, welding, and quality testing labs in Henan, China.</p>
              </div>
            </div>
          </div>

          {/* About Right: Pitch */}
          <div className="lg:col-span-7 space-y-6">
            <div className="text-brand-red-500 font-bold text-sm uppercase tracking-wider">Company Background</div>
            <h2 className="text-3xl sm:text-4xl font-bold font-outfit text-white leading-tight">
              Over 20 Years of Industrial Excellence <br />
              in Thermal Engineering
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Henan Anton Boiler Co., Ltd. is a recognized market leader in the research, design, and manufacturing of energy-efficient industrial boilers. With a workforce containing 36 dedicated thermal engineers (including 8 senior researchers), we design custom heating solutions that optimize fuel consumption and minimize carbon footprints.
            </p>
            <p className="text-slate-300 leading-relaxed font-semibold text-brand-red-500">
              Through our dedicated representative channel in Bangladesh, local plants and mills can acquire industrial boilers directly from our factory with full trade, technical, and regulatory backing.
            </p>

            {/* Certifications row */}
            <div className="pt-4 border-t border-brand-border/40 grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center p-3 glass-panel rounded-lg text-center">
                <span className="text-lg font-bold text-white">CE</span>
                <span className="text-2xs text-slate-400">European Standard</span>
              </div>
              <div className="flex flex-col items-center p-3 glass-panel rounded-lg text-center">
                <span className="text-lg font-bold text-white">ISO 9001</span>
                <span className="text-2xs text-slate-400">Quality Management</span>
              </div>
              <div className="flex flex-col items-center p-3 glass-panel rounded-lg text-center">
                <span className="text-lg font-bold text-white">EAC</span>
                <span className="text-2xs text-slate-400">Eurasian Conformity</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
           PRODUCT CATALOG SECTION
         ========================================== */}
      <section id="products" className="py-24 bg-brand-card/15 border-t border-brand-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-brand-red-500 font-bold text-sm uppercase tracking-wider">Product Catalog</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-outfit text-white">
              Industrial Boiler Lineup
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Explore Anton Boiler's highly efficient thermal systems. Designed in accordance with international safety norms and customized for Bangladesh's specific fuel constraints.
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div 
                key={product.id}
                className="glass-panel rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-xl hover:shadow-brand-red-600/5 transition-all duration-300 border border-brand-border/50 group"
              >
                {/* Image Section */}
                <div className="h-56 relative overflow-hidden bg-slate-900 border-b border-brand-border/30">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  {product.badge && (
                    <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-brand-red-600 text-white shadow-md animate-pulse">
                      🇧🇩 {product.badge}
                    </span>
                  )}
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold font-outfit text-white group-hover:text-brand-red-500 transition-colors duration-200">
                      {product.name}
                    </h3>
                    
                    {/* Key specs list */}
                    <div className="space-y-1.5 text-xs text-slate-300">
                      <div className="flex justify-between">
                        <span className="text-slate-400 font-medium">Models:</span>
                        <span className="font-semibold text-white">{product.models}</span>
                      </div>
                      
                      {product.capacity && (
                        <div className="flex justify-between">
                          <span className="text-slate-400 font-medium">Capacity:</span>
                          <span className="font-semibold text-white">{product.capacity}</span>
                        </div>
                      )}

                      {product.temperature && (
                        <div className="flex justify-between">
                          <span className="text-slate-400 font-medium">Temperature:</span>
                          <span className="font-semibold text-white">{product.temperature}</span>
                        </div>
                      )}

                      <div className="flex justify-between">
                        <span className="text-slate-400 font-medium">Fuels:</span>
                        <span className="font-semibold text-brand-red-400 text-right">{product.fuel}</span>
                      </div>

                      <div className="pt-2 border-t border-brand-border/30">
                        <span className="text-slate-400 block font-medium mb-1">Target Industries:</span>
                        <span className="text-slate-200 leading-normal text-2xs block">{product.application}</span>
                      </div>
                    </div>

                    {/* Features list */}
                    <div className="pt-3 border-t border-brand-border/30">
                      <h4 className="text-2xs font-bold text-white uppercase tracking-wider mb-2">Technical Highlights:</h4>
                      <ul className="space-y-1">
                        {product.details?.slice(0, 3).map((detail, idx) => (
                          <li key={idx} className="flex items-start text-3xs text-slate-400 space-x-1.5">
                            <span className="text-brand-red-500 mt-0.5">•</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-brand-border/30">
                    <button 
                      onClick={() => handleEnquireClick(product.name)}
                      className="w-full py-2.5 rounded-lg bg-brand-border hover:bg-brand-red-600 text-slate-200 hover:text-white font-bold text-sm transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <MessageSquare size={16} />
                      <span>Enquire Specifications</span>
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ==========================================
           BANGLADESH LOCALIZATION SECTION
         ========================================== */}
      <section id="localization" className="py-24 bg-brand-dark relative overflow-hidden">
        
        {/* Decorative elements */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-brand-red-600/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section title */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-brand-red-500 font-bold text-sm uppercase tracking-wider">Bangladesh Localization</span>
            <h2 className="text-3xl sm:text-4xl font-bold font-outfit text-white">
              Powering Bangladesh's Agro-Industrial Sector
            </h2>
            <p className="text-slate-300 text-sm">
              We design specialized boiler features tailored to solve Bangladesh's primary energy challenges: gas shortages, fuel prices, and strict regulatory inspections.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left: Fuel Angle & Compliance */}
            <div className="space-y-8">
              
              {/* Biomass Boiler angle */}
              <div className="glass-panel p-6 rounded-xl border border-brand-border/60 space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-lg bg-brand-red-600/10 text-brand-red-500">
                    <Flame size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-white">Agro-Biomass Fuel Optimization</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  With natural gas pipelines facing recurring shortages, our boilers are optimized to burn cost-effective agricultural waste like **rice husks, jute sticks, sawdust, and bagasse**—saving up to 40% in operation costs compared to diesel.
                </p>
              </div>

              {/* Dual-fuel Reliability */}
              <div className="glass-panel p-6 rounded-xl border border-brand-border/60 space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-lg bg-brand-red-600/10 text-brand-red-500">
                    <Cpu size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-white">Dual-Fuel Reliability</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  For gas-supplied zones, we offer gas/diesel dual-fuel burner options. If gas pressure drops, the system seamlessly transitions to liquid fuel, keeping your RMG looms and production running with zero down-time.
                </p>
              </div>

              {/* Inspectorate compliance */}
              <div className="glass-panel p-6 rounded-xl border border-brand-border/60 space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-lg bg-brand-red-600/10 text-brand-red-500">
                    <FileText size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-white">Boiler Inspectorate Compliance</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Every boiler comes with ASME design credentials, materials certificates, and hydrostatic test reports. Our Dhaka representative handles documentation assembly to guarantee smooth approval by the Office of the Chief Inspector of Boilers.
                </p>
              </div>

            </div>

            {/* Right: Industries Grid */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold font-outfit text-white mb-4 border-b border-brand-border/40 pb-2">
                Boiler Applications in Key Industries
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {bdIndustries.map((ind, idx) => (
                  <div key={idx} className="p-5 rounded-xl bg-brand-card/40 border border-brand-border/40 space-y-2">
                    <div className="text-2xl">{ind.icon}</div>
                    <h4 className="text-sm font-bold text-white">{ind.name}</h4>
                    <p className="text-2xs text-slate-400 leading-relaxed">{ind.desc}</p>
                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ==========================================
           TEAM SECTION
         ========================================== */}
      <section id="team" className="py-24 bg-brand-card/10 border-t border-brand-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section header */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-brand-red-500 font-bold text-sm uppercase tracking-wider">Local Representatives</span>
            <h2 className="text-3xl sm:text-4xl font-bold font-outfit text-white">
              Meet our Leadership Team
            </h2>
            <p className="text-slate-300 text-sm">
              Anton Boiler's designated engineers and project trade consultants located permanently in Bangladesh.
            </p>
          </div>

          {/* Team Grid: 2 people only */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Person 1: Hasibul Munim */}
            <div className="glass-panel rounded-2xl overflow-hidden border border-brand-border/70 flex flex-col md:flex-row hover:border-brand-red-600/40 transition-colors duration-300">
              <div className="md:w-2/5 h-64 md:h-auto relative bg-slate-900">
                <img 
                  src="/assets/team/hasibul-munim.jpg" 
                  alt="Hasibul Munim" 
                  className="w-full h-full object-cover object-top" 
                />
              </div>
              <div className="md:w-3/5 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold font-outfit text-white">Hasibul Munim</h3>
                  <span className="text-xs font-semibold text-brand-red-500 block uppercase">
                    Managing Director, Bangladesh Operations
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Leading Anton's Bangladesh operations with extensive experience in industrial machinery import and B2B trade between China and Bangladesh.
                  </p>
                </div>

                {/* Contacts list */}
                <div className="space-y-1.5 pt-4 border-t border-brand-border/40 text-2xs text-slate-400">
                  <div className="flex items-center space-x-2">
                    <Phone size={12} className="text-brand-red-500" />
                    <span className="text-slate-200">+8801941646278</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail size={12} className="text-brand-red-500" />
                    <span className="text-slate-200">anowarhossainahp38@gmail.com</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MessageSquare size={12} className="text-brand-red-500" />
                    <span className="text-slate-200">WeChat: hasibul_munim</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Person 2: Nafis Fahim */}
            <div className="glass-panel rounded-2xl overflow-hidden border border-brand-border/70 flex flex-col md:flex-row hover:border-brand-red-600/40 transition-colors duration-300">
              <div className="md:w-2/5 h-64 md:h-auto relative bg-slate-900">
                <img 
                  src="/assets/team/nafis-fahim.png" 
                  alt="Nafis Fahim" 
                  className="w-full h-full object-cover object-top" 
                />
              </div>
              <div className="md:w-3/5 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold font-outfit text-white">Nafis Fahim</h3>
                  <span className="text-xs font-semibold text-brand-red-500 block uppercase">
                    Boiler Specialist & Technical Consultant
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Expert in industrial boiler installation, commissioning, and after-sales technical support. Ensures every Anton boiler performs at peak efficiency in Bangladesh.
                  </p>
                </div>

                {/* Contacts list */}
                <div className="space-y-1.5 pt-4 border-t border-brand-border/40 text-2xs text-slate-400">
                  <div className="flex items-center space-x-2">
                    <Phone size={12} className="text-brand-red-500" />
                    <span className="text-slate-200">+8801941646278</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail size={12} className="text-brand-red-500" />
                    <span className="text-slate-200">anowarhossainahp38@gmail.com</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MessageSquare size={12} className="text-brand-red-500" />
                    <span className="text-slate-200">WeChat: hasibul_munim</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ==========================================
           CONTACT & ENQUIRY SECTION
         ========================================== */}
      <section id="contact" className="py-24 bg-brand-dark border-t border-brand-border/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Contact Info (Left) */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-brand-red-500 font-bold text-sm uppercase tracking-wider">Contact Operations</span>
              <h2 className="text-3xl sm:text-4xl font-bold font-outfit text-white">
                Request Specifications & Direct Quotes
              </h2>
              <p className="text-slate-300 leading-relaxed">
                Connect directly with our engineering team to outline your plant's steam or heating requirements. We typically prepare comprehensive layout proposals, pricing lists, and delivery timelines within 2 business hours.
              </p>

              <div className="space-y-4 pt-6">
                
                {/* WeChat link */}
                <div className="flex items-center space-x-4 p-4 glass-panel rounded-xl border border-brand-border/60">
                  <div className="p-3 rounded-lg bg-green-600/10 text-green-500">
                    <MessageSquare size={22} />
                  </div>
                  <div>
                    <h4 className="text-2xs font-semibold text-slate-400 uppercase tracking-wider">WeChat ID</h4>
                    <p className="text-sm font-bold text-white">hasibul_munim</p>
                  </div>
                </div>

                {/* WhatsApp */}
                <a 
                  href="https://wa.me/8801941646278" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 glass-panel rounded-xl border border-brand-border/60 hover:border-brand-red-600/40 transition-colors duration-200 block"
                >
                  <div className="p-3 rounded-lg bg-brand-red-600/10 text-brand-red-500">
                    <Phone size={22} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xs font-semibold text-slate-400 uppercase tracking-wider">WhatsApp Hotline</h4>
                    <p className="text-sm font-bold text-white">+880 1941-646278</p>
                  </div>
                  <ChevronRight size={18} className="text-slate-400" />
                </a>

                {/* Email */}
                <a 
                  href="mailto:anowarhossainahp38@gmail.com"
                  className="flex items-center space-x-4 p-4 glass-panel rounded-xl border border-brand-border/60 hover:border-brand-red-600/40 transition-colors duration-200 block"
                >
                  <div className="p-3 rounded-lg bg-blue-600/10 text-blue-500">
                    <Mail size={22} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-2xs font-semibold text-slate-400 uppercase tracking-wider">Primary Email Address</h4>
                    <p className="text-sm font-bold text-white">anowarhossainahp38@gmail.com</p>
                  </div>
                  <ChevronRight size={18} className="text-slate-400" />
                </a>

              </div>
            </div>

            {/* Contact Form (Right) */}
            <div className="lg:col-span-7">
              <div className="glass-panel p-8 rounded-2xl border border-brand-border shadow-xl">
                <h3 className="text-xl font-bold font-outfit text-white mb-6">
                  Anton Boiler Technical Enquiry Form
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-semibold text-slate-300">Your Full Name *</label>
                      <input 
                        type="text" 
                        id="name"
                        name="name" 
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Anisur Rahman" 
                        className="w-full px-4 py-3 rounded-lg bg-brand-dark/80 border border-brand-border text-white text-sm focus:outline-none focus:border-brand-red-600 focus:ring-1 focus:ring-brand-red-600"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="company" className="text-xs font-semibold text-slate-300">Company Name</label>
                      <input 
                        type="text" 
                        id="company"
                        name="company" 
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="e.g. Apex Textiles Ltd" 
                        className="w-full px-4 py-3 rounded-lg bg-brand-dark/80 border border-brand-border text-white text-sm focus:outline-none focus:border-brand-red-600 focus:ring-1 focus:ring-brand-red-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-xs font-semibold text-slate-300">Phone / WhatsApp Number *</label>
                      <input 
                        type="tel" 
                        id="phone"
                        name="phone" 
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. +880 1712 XXXXXX" 
                        className="w-full px-4 py-3 rounded-lg bg-brand-dark/80 border border-brand-border text-white text-sm focus:outline-none focus:border-brand-red-600 focus:ring-1 focus:ring-brand-red-600"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-semibold text-slate-300">Email Address</label>
                      <input 
                        type="email" 
                        id="email"
                        name="email" 
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. name@company.com" 
                        className="w-full px-4 py-3 rounded-lg bg-brand-dark/80 border border-brand-border text-white text-sm focus:outline-none focus:border-brand-red-600 focus:ring-1 focus:ring-brand-red-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="productSelect" className="text-xs font-semibold text-slate-300">Product of Interest *</label>
                      <select 
                        id="productSelect"
                        name="productSelect"
                        required
                        value={selectedProduct}
                        onChange={(e) => setSelectedProduct(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-brand-dark/80 border border-brand-border text-white text-sm focus:outline-none focus:border-brand-red-600 focus:ring-1 focus:ring-brand-red-600"
                      >
                        <option value="">-- Choose System --</option>
                        {products.map(p => (
                          <option key={p.id} value={p.name}>{p.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="capacity" className="text-xs font-semibold text-slate-300">Required Capacity (T/H or MW)</label>
                      <input 
                        type="text" 
                        id="capacity"
                        name="capacity" 
                        value={formData.capacity}
                        onChange={handleInputChange}
                        placeholder="e.g. 4 T/H or 3 MW" 
                        className="w-full px-4 py-3 rounded-lg bg-brand-dark/80 border border-brand-border text-white text-sm focus:outline-none focus:border-brand-red-600 focus:ring-1 focus:ring-brand-red-600"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-semibold text-slate-300">Specific Requirements *</label>
                    <textarea 
                      id="message"
                      name="message" 
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Please details fuel choice, target pressure, steam temperature, and timeline..." 
                      className="w-full px-4 py-3 rounded-lg bg-brand-dark/80 border border-brand-border text-white text-sm focus:outline-none focus:border-brand-red-600 focus:ring-1 focus:ring-brand-red-600"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full py-4 rounded-lg bg-brand-red-600 hover:bg-brand-red-700 text-white font-bold transition-all duration-300 shadow-md shadow-brand-red-600/25 flex items-center justify-center space-x-2"
                  >
                    <Send size={16} />
                    <span>Send Inquiry to WhatsApp</span>
                  </button>

                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==========================================
           FOOTER
         ========================================== */}
      <footer className="bg-brand-dark border-t border-brand-border/60 py-12 text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center pb-8 border-b border-brand-border/30">
            {/* Col 1: Logo */}
            <div className="flex items-center space-x-3">
              <img src="/assets/logo.png" alt="Anton Logo" className="h-10 w-10 object-contain" />
              <div>
                <span className="font-bold text-white text-lg font-outfit">ANTON BOILER</span>
                <span className="text-3xs block text-brand-red-500 font-semibold tracking-wider">BANGLADESH OPERATIONS</span>
              </div>
            </div>

            {/* Col 2: Tagline */}
            <div className="text-center md:text-left text-xs text-slate-300 max-w-sm">
              "Industrial Boiler Manufacturer | China Top 10 Boiler Supplier" — delivering reliable, energy-efficient thermal systems worldwide.
            </div>

            {/* Col 3: Links */}
            <div className="flex justify-center md:justify-end space-x-6 text-xs">
              <a href="#home" className="hover:text-white transition-colors">Home</a>
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#products" className="hover:text-white transition-colors">Products</a>
              <a href="#localization" className="hover:text-white transition-colors">Local Focus</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs space-y-4 sm:space-y-0">
            <div>
              Anton Boiler © 2026 | Bangladesh Operations
            </div>
            <div>
              China Factory: Henan Anton Boiler Co., Ltd.
            </div>
          </div>

        </div>
      </footer>

      {/* ==========================================
           FLOATING WHATSAPP BUTTON
         ========================================== */}
      <a 
        href="https://wa.me/8801941646278?text=Hello%20Anton%20Boiler%20Bangladesh%2C%20I%20am%20interested%20in%20your%20industrial%20boilers." 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 p-4 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 group cursor-pointer"
        aria-label="Contact via WhatsApp"
      >
        <span className="absolute right-full mr-3 py-1.5 px-3 rounded bg-brand-dark/95 border border-brand-border/60 text-slate-200 text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          Hotline: +8801941646278
        </span>
        {/* Pulsing ring */}
        <span className="absolute inset-0 rounded-full border-4 border-[#25D366] opacity-75 animate-ping pointer-events-none" />
        
        {/* WhatsApp Icon */}
        <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>

      {/* ==========================================
           CONFIRMATION MODAL
         ========================================== */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/85 backdrop-blur-sm">
          <div className="glass-panel p-8 rounded-2xl border border-brand-border max-w-md w-full text-center space-y-6 shadow-2xl relative">
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto border border-green-500/30">
              <CheckCircle size={36} />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold font-outfit text-white">Enquiry Submitted!</h3>
              <p className="text-sm text-slate-300">
                Your technical specifications have been formatted and sent to our WhatsApp sales line.
              </p>
            </div>

            <p className="text-xs text-slate-400">
              If the redirect did not open, you can message our hotlines directly: <br />
              <strong>WhatsApp:</strong> +8801941646278 <br />
              <strong>WeChat:</strong> hasibul_munim <br />
              <strong>Email:</strong> anowarhossainahp38@gmail.com
            </p>

            <button 
              onClick={() => setShowModal(false)}
              className="w-full py-3 rounded-lg bg-brand-red-600 hover:bg-brand-red-700 text-white font-bold transition-all duration-300"
            >
              Back to Website
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
