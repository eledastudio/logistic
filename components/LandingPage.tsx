
import React, { useState, useEffect } from 'react';
import { Search, Truck, Globe, Package, Phone, ChevronRight, ArrowRight, MapPin, Clock, Mail, Shield, Anchor, Plane, Menu, X, Facebook, Instagram, Linkedin } from 'lucide-react';
import { getShipmentByTracking } from '../services/mockService';
import { Shipment } from '../types';

const SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    title: "Reliable & Efficient Transportation",
    subtitle: "Direct Logistics from Nigeria to Freetown, Sierra Leone"
  },
  {
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    title: "Advanced Tracking System",
    subtitle: "Real-time visibility for your peace of mind"
  },
  {
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    title: "Secure Warehousing",
    subtitle: "State-of-the-art storage facilities in Lagos"
  }
];

type ViewState = 'HOME' | 'SERVICES' | 'ABOUT' | 'CONTACT' | 'TRACK';

const LandingPage: React.FC<{ onLoginClick: () => void }> = ({ onLoginClick }) => {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Slideshow State
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Tracking State
  const [trackingInput, setTrackingInput] = useState('');
  const [trackingResult, setTrackingResult] = useState<Shipment | null | undefined>(undefined);

  useEffect(() => {
    if (currentView === 'HOME') {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
      }, 6000);
      return () => clearInterval(timer);
    }
  }, [currentView]);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingInput) return;
    const result = getShipmentByTracking(trackingInput);
    setTrackingResult(result || null);
    setCurrentView('TRACK');
    window.scrollTo(0, 0);
  };

  const navigate = (view: ViewState) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  // --- Sub-Components for different Pages ---

  const ServicesPage = () => (
    <div className="animate-slide-in">
      <div className="bg-gray-900 text-white py-20 relative overflow-hidden">
        <img src="https://images.unsplash.com/photo-1494412651409-ae1599749927?auto=format&fit=crop&w=1920&q=80" className="absolute inset-0 w-full h-full object-cover opacity-20" alt="Services Header" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Comprehensive logistics solutions tailored to your business needs.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: <Truck className="w-10 h-10" />, title: 'Road Freight', desc: 'Regular consolidated trucks departing from Lagos to Freetown. We handle customs clearing at all borders (Benin, Togo, Ghana, Ivory Coast, Liberia).', img: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80' },
            { icon: <Anchor className="w-10 h-10" />, title: 'Sea Freight', desc: 'FCL (Full Container Load) and LCL (Less than Container Load) shipping options. Best for heavy bulk items and vehicles.', img: 'https://images.unsplash.com/photo-1577149004697-d6fdb460cb38?auto=format&fit=crop&w=800&q=80' },
            { icon: <Plane className="w-10 h-10" />, title: 'Air Cargo', desc: 'Express delivery for urgent documents and light parcels. 48-72 hour delivery window from Nigeria to Sierra Leone.', img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80' },
            { icon: <Package className="w-10 h-10" />, title: 'Warehousing', desc: 'Secure storage in our Lagos facility. We collect, pack, and crate your goods to ensure safety during transit.', img: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=80' },
            { icon: <Shield className="w-10 h-10" />, title: 'Customs Brokerage', desc: 'We handle all documentation, duties, and clearing processes so you don\'t have to worry about border delays.', img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80' },
            { icon: <Globe className="w-10 h-10" />, title: 'Door to Door', desc: 'From our warehouse in Lagos directly to your shop or home in Freetown. Hassle-free delivery service.', img: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=800&q=80' },
          ].map((service, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition group">
              <div className="h-48 overflow-hidden">
                <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              </div>
              <div className="p-6">
                <div className="bg-brand-orange w-16 h-16 rounded-full flex items-center justify-center -mt-14 relative z-10 text-white border-4 border-white shadow mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const AboutPage = () => (
    <div className="animate-slide-in">
      <div className="bg-gray-900 text-white py-20 relative">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">About Babtee</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Connecting West Africa through excellence in logistics.</p>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
          <div className="md:w-1/2">
             <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80" className="rounded-lg shadow-xl" alt="Team meeting" />
          </div>
          <div className="md:w-1/2">
            <h3 className="text-brand-orange font-bold uppercase tracking-wide mb-2">Who We Are</h3>
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">Your Trusted Logistics Partner</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Babtee Transportation was founded with a singular vision: to bridge the logistical gap between Nigeria and Sierra Leone. We understand the unique challenges of West African terrain and borders.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our team consists of experienced drivers, logistics managers, and customs experts who ensure that your goods—whether personal effects or commercial merchandise—arrive safely and on time.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="border-l-4 border-brand-orange pl-4">
                <span className="block text-3xl font-bold text-gray-800">10+</span>
                <span className="text-sm text-gray-500">Years Experience</span>
              </div>
              <div className="border-l-4 border-brand-orange pl-4">
                <span className="block text-3xl font-bold text-gray-800">5k+</span>
                <span className="text-sm text-gray-500">Successful Deliveries</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ContactPage = () => (
    <div className="animate-slide-in">
      <div className="bg-gray-900 text-white py-20 relative">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Have a question or need a quote? Get in touch today.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Our Offices</h2>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="bg-brand-orange/10 p-3 rounded-lg h-fit">
                  <MapPin className="text-brand-orange w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Lagos Warehouse (HQ)</h3>
                  <p className="text-gray-600">76 Adejiyan Street, Mosafejo Bus Stop</p>
                  <p className="text-gray-600">Off Suru Alaba, Lagos State, Nigeria</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-brand-orange/10 p-3 rounded-lg h-fit">
                  <MapPin className="text-brand-orange w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Freetown Office</h3>
                  <p className="text-gray-600">Kissy Road, Freetown</p>
                  <p className="text-gray-600">Sierra Leone</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-brand-orange/10 p-3 rounded-lg h-fit">
                  <Phone className="text-brand-orange w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Phone Support</h3>
                  <p className="text-gray-600">+234-802-3961502</p>
                  <p className="text-gray-600">+234-907-1841201</p>
                  <p className="text-gray-600">+234-703-4952827</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h2>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Thank you! We have received your message and will contact you shortly.'); }}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input type="text" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input type="text" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input type="email" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea rows={4} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none"></textarea>
              </div>
              <button className="w-full bg-brand-orange text-white font-bold py-3 rounded-lg hover:bg-orange-700 transition">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );

  const TrackingResultView = () => (
    <div className="bg-gray-50 min-h-[60vh] py-16">
      <div className="container mx-auto px-4">
        <button onClick={() => navigate('HOME')} className="mb-8 text-brand-orange font-bold flex items-center hover:underline">
          &larr; Back to Home
        </button>

        <h2 className="text-3xl font-display font-bold text-gray-900 mb-8 text-center">Shipment Tracking</h2>

        {trackingResult ? (
          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl p-8 animate-slide-in">
             <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 border-b border-gray-100">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Tracking Number</div>
                    <div className="text-3xl font-display font-bold text-brand-orange flex items-center gap-3">
                      {trackingResult.trackingNumber}
                      <span className="text-xs font-sans px-3 py-1 bg-green-100 text-green-700 rounded-full border border-green-200">Active</span>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 text-right">
                    <div className="text-sm text-gray-500 mb-1">Current Status</div>
                    <div className="text-xl font-bold text-gray-800">{trackingResult.status}</div>
                  </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 py-8">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <span className="text-xs text-gray-500 uppercase">Origin</span>
                    <p className="font-bold text-gray-800">Lagos, Nigeria</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <span className="text-xs text-gray-500 uppercase">Destination</span>
                    <p className="font-bold text-gray-800">Freetown, Sierra Leone</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <span className="text-xs text-gray-500 uppercase">Current Location</span>
                    <p className="font-bold text-brand-orange flex items-center gap-1"><MapPin className="w-4 h-4" /> {trackingResult.currentLocation}</p>
                  </div>
              </div>

              <div className="relative mt-8">
                  <h3 className="font-bold text-lg mb-6">Shipment History</h3>
                  <div className="absolute left-4 top-10 h-full w-0.5 bg-gray-200"></div>
                  <div className="space-y-8">
                    {trackingResult.history.map((event, idx) => (
                      <div key={idx} className="relative flex gap-6">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 shrink-0 ${idx === 0 ? 'bg-brand-orange ring-4 ring-orange-100' : 'bg-gray-300'}`}>
                          <div className={`w-3 h-3 rounded-full ${idx === 0 ? 'bg-white' : 'bg-gray-500'}`}></div>
                        </div>
                        <div className="bg-white border border-gray-100 p-4 rounded-lg w-full shadow-sm">
                          <div className="flex flex-col md:flex-row justify-between md:items-center mb-1">
                            <h4 className="font-bold text-gray-900">{event.status}</h4>
                            <span className="text-xs text-gray-500 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {new Date(event.timestamp).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 font-medium">{event.location}</p>
                          {event.note && <p className="text-xs text-gray-500 mt-2 italic bg-gray-50 p-2 rounded">"{event.note}"</p>}
                        </div>
                      </div>
                    ))}
                  </div>
              </div>
          </div>
        ) : (
           <div className="max-w-2xl mx-auto bg-white p-12 rounded-xl shadow-lg text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <X className="text-red-500 w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Shipment Not Found</h3>
              <p className="text-gray-500 mb-6">We couldn't find a shipment with tracking ID "{trackingInput}". Please check your receipt or WhatsApp message for the correct ID.</p>
              <button onClick={() => navigate('HOME')} className="bg-brand-orange text-white px-6 py-2 rounded-lg font-bold hover:bg-orange-700 transition">Try Again</button>
           </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50 relative">
      
      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/2348023961502"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition duration-300 flex items-center justify-center animate-bounce-subtle"
        aria-label="Chat on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        {/* WhatsApp SVG Icon */}
        <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm text-gray-800 shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6 py-3">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('HOME')}>
              <div className="bg-brand-orange p-2 rounded">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-display font-bold text-2xl uppercase tracking-tight text-gray-900 leading-none">Babtee</h1>
                <span className="text-[10px] text-brand-orange font-bold uppercase tracking-widest block">Logistics</span>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 text-sm font-bold uppercase tracking-wide">
              <button onClick={() => navigate('HOME')} className={`hover:text-brand-orange transition ${currentView === 'HOME' ? 'text-brand-orange' : ''}`}>Home</button>
              <button onClick={() => navigate('SERVICES')} className={`hover:text-brand-orange transition ${currentView === 'SERVICES' ? 'text-brand-orange' : ''}`}>Services</button>
              <button onClick={() => navigate('ABOUT')} className={`hover:text-brand-orange transition ${currentView === 'ABOUT' ? 'text-brand-orange' : ''}`}>About Us</button>
              <button onClick={() => navigate('CONTACT')} className={`hover:text-brand-orange transition ${currentView === 'CONTACT' ? 'text-brand-orange' : ''}`}>Contact</button>
            </div>

            {/* Actions */}
            <div className="hidden md:flex items-center gap-4">
               <button 
                 onClick={onLoginClick}
                 className="text-gray-500 hover:text-brand-orange font-bold text-sm transition"
               >
                 Staff Login
               </button>
               <button 
                  onClick={() => navigate('CONTACT')}
                  className="bg-brand-dark text-white px-5 py-2.5 rounded text-sm font-bold hover:bg-brand-orange transition"
                >
                  Get Quote
               </button>
            </div>

            {/* Mobile Toggle */}
            <button className="md:hidden text-gray-800" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full animate-slide-in pb-4 shadow-xl">
             <div className="flex flex-col p-4 space-y-4 font-bold text-gray-700">
                <button onClick={() => navigate('HOME')} className="text-left p-2 hover:bg-gray-50 rounded">Home</button>
                <button onClick={() => navigate('SERVICES')} className="text-left p-2 hover:bg-gray-50 rounded">Services</button>
                <button onClick={() => navigate('ABOUT')} className="text-left p-2 hover:bg-gray-50 rounded">About Us</button>
                <button onClick={() => navigate('CONTACT')} className="text-left p-2 hover:bg-gray-50 rounded">Contact</button>
                <div className="h-px bg-gray-100 my-2"></div>
                <button onClick={onLoginClick} className="text-left p-2 text-brand-orange">Staff Login</button>
             </div>
          </div>
        )}
      </nav>

      {/* Render Main Content based on View */}
      <main className="flex-1">
        {currentView === 'HOME' && (
          <>
            {/* Hero Slideshow */}
            <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-gray-900">
              {SLIDES.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    index === currentSlide ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40 z-10"></div>
                  <img 
                    src={slide.image} 
                    alt={slide.title} 
                    className={`w-full h-full object-cover transition-transform duration-[10000ms] ease-linear ${index === currentSlide ? 'scale-110' : 'scale-100'}`}
                  />
                  <div className="absolute inset-0 z-20 flex items-center justify-center px-4">
                    <div className="container mx-auto">
                      <div className={`max-w-3xl transition-all duration-1000 transform ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <h2 className="text-brand-orange font-bold tracking-wider uppercase mb-4 text-lg md:text-xl flex items-center gap-3">
                           <span className="w-12 h-0.5 bg-brand-orange inline-block"></span>
                           Babtee Transportation
                        </h2>
                        <h1 className="font-display text-5xl md:text-7xl text-white font-bold mb-6 leading-tight">
                          {slide.title}
                        </h1>
                        <p className="text-gray-200 text-lg md:text-2xl mb-10 leading-relaxed font-light">
                          {slide.subtitle}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                          <button onClick={() => { 
                             const el = document.getElementById('tracking-area');
                             el?.scrollIntoView({ behavior: 'smooth' });
                          }} className="inline-flex items-center justify-center bg-brand-orange text-white px-8 py-4 rounded font-bold uppercase tracking-wide hover:bg-orange-600 transition duration-300 group">
                            Track Shipment
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                          </button>
                          <button onClick={() => navigate('SERVICES')} className="inline-flex items-center justify-center bg-transparent border-2 border-white text-white px-8 py-4 rounded font-bold uppercase tracking-wide hover:bg-white hover:text-gray-900 transition duration-300">
                            Our Services
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Slide Indicators */}
              <div className="absolute bottom-10 left-0 right-0 z-30 flex justify-center gap-3">
                 {SLIDES.map((_, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => setCurrentSlide(idx)}
                      className={`w-3 h-3 rounded-full transition-all ${idx === currentSlide ? 'bg-brand-orange w-8' : 'bg-white/50 hover:bg-white'}`}
                    />
                 ))}
              </div>
            </section>

            {/* Tracking Box - Negative Margin overlap */}
            <div id="tracking-area" className="relative z-30 -mt-24 pb-20 container mx-auto px-4">
              <div className="bg-white rounded-xl shadow-xl p-8 md:p-10 border-t-4 border-brand-orange max-w-5xl mx-auto">
                 <h2 className="text-2xl font-display font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <Search className="text-brand-orange" />
                    Track Your Cargo
                 </h2>
                 <form onSubmit={handleTrack} className="flex flex-col md:flex-row gap-4">
                    <input 
                      type="text" 
                      placeholder="Enter Tracking ID (e.g., BAB-284910)" 
                      value={trackingInput}
                      onChange={(e) => setTrackingInput(e.target.value)}
                      className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-6 py-4 text-lg outline-none focus:ring-2 focus:ring-brand-orange uppercase placeholder:capitalize"
                    />
                    <button type="submit" className="bg-gray-900 text-white px-10 py-4 rounded-lg font-bold hover:bg-gray-800 transition text-lg whitespace-nowrap">
                       Track Now
                    </button>
                 </form>
                 <p className="text-sm text-gray-400 mt-3">
                    * Tracking ID is sent to your WhatsApp upon registration at our Lagos warehouse.
                 </p>
              </div>
            </div>

            {/* Intro Features */}
            <section className="py-20 bg-white">
               <div className="container mx-auto px-4">
                  <div className="text-center max-w-3xl mx-auto mb-16">
                     <h3 className="text-brand-orange font-bold uppercase tracking-widest mb-2">Why Choose Us</h3>
                     <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">Logistics Made Simple</h2>
                     <p className="text-gray-500">We take the stress out of shipping to West Africa. With dedicated routes and experienced teams, your goods are in safe hands.</p>
                  </div>

                  <div className="grid md:grid-cols-3 gap-8">
                     <div className="p-8 border border-gray-100 rounded-xl hover:shadow-xl transition duration-300 hover:-translate-y-1">
                        <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center mb-6">
                           <Globe className="w-7 h-7 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Wide Network</h3>
                        <p className="text-gray-500 leading-relaxed">Covering key routes from Nigeria through Benin, Togo, Ghana, Ivory Coast, Liberia to Sierra Leone.</p>
                     </div>
                     <div className="p-8 border border-gray-100 rounded-xl hover:shadow-xl transition duration-300 hover:-translate-y-1">
                        <div className="w-14 h-14 bg-orange-50 rounded-lg flex items-center justify-center mb-6">
                           <Clock className="w-7 h-7 text-brand-orange" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Timely Delivery</h3>
                        <p className="text-gray-500 leading-relaxed">Optimized routing and border clearance processes to ensure your goods arrive on schedule.</p>
                     </div>
                     <div className="p-8 border border-gray-100 rounded-xl hover:shadow-xl transition duration-300 hover:-translate-y-1">
                        <div className="w-14 h-14 bg-green-50 rounded-lg flex items-center justify-center mb-6">
                           <Shield className="w-7 h-7 text-green-600" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Secure Handling</h3>
                        <p className="text-gray-500 leading-relaxed">Professional packaging and careful handling of fragile items, electronics, and general cargo.</p>
                     </div>
                  </div>
               </div>
            </section>
          </>
        )}

        {currentView === 'SERVICES' && <ServicesPage />}
        {currentView === 'ABOUT' && <AboutPage />}
        {currentView === 'CONTACT' && <ContactPage />}
        {currentView === 'TRACK' && <TrackingResultView />}

      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-20 pb-10 border-t border-gray-800">
        <div className="container mx-auto px-4">
           <div className="grid md:grid-cols-4 gap-12 mb-16">
              <div className="col-span-1 md:col-span-2">
                 <div className="flex items-center gap-2 mb-6">
                    <div className="bg-brand-orange p-1.5 rounded">
                       <Truck className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-display font-bold text-2xl uppercase">Babtee</span>
                 </div>
                 <p className="text-gray-400 leading-relaxed max-w-sm mb-8">
                    Providing reliable logistics solutions connecting Nigeria to the rest of West Africa. We prioritize safety, speed, and customer satisfaction in every shipment.
                 </p>
                 <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 rounded bg-gray-800 flex items-center justify-center hover:bg-brand-orange transition"><Facebook className="w-5 h-5" /></a>
                    <a href="#" className="w-10 h-10 rounded bg-gray-800 flex items-center justify-center hover:bg-brand-orange transition"><Instagram className="w-5 h-5" /></a>
                    <a href="#" className="w-10 h-10 rounded bg-gray-800 flex items-center justify-center hover:bg-brand-orange transition"><Linkedin className="w-5 h-5" /></a>
                 </div>
              </div>
              
              <div>
                 <h4 className="font-bold text-lg mb-6 text-white">Quick Links</h4>
                 <ul className="space-y-3 text-gray-400">
                    <li><button onClick={() => navigate('HOME')} className="hover:text-brand-orange transition">Home</button></li>
                    <li><button onClick={() => navigate('SERVICES')} className="hover:text-brand-orange transition">Services</button></li>
                    <li><button onClick={() => navigate('TRACK')} className="hover:text-brand-orange transition">Track Shipment</button></li>
                    <li><button onClick={() => navigate('CONTACT')} className="hover:text-brand-orange transition">Contact Us</button></li>
                 </ul>
              </div>

              <div>
                 <h4 className="font-bold text-lg mb-6 text-white">Contact Info</h4>
                 <ul className="space-y-4 text-gray-400">
                    <li className="flex items-start gap-3">
                       <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-1" />
                       <span>76 Adejiyan Street, Mosafejo Bus Stop, Off Suru Alaba, Lagos</span>
                    </li>
                    <li className="flex items-center gap-3">
                       <Phone className="w-5 h-5 text-brand-orange shrink-0" />
                       <span>+234-802-3961502</span>
                    </li>
                    <li className="flex items-center gap-3">
                       <Mail className="w-5 h-5 text-brand-orange shrink-0" />
                       <span>info@babteelogistics.com</span>
                    </li>
                 </ul>
              </div>
           </div>
           
           <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
              <p>&copy; {new Date().getFullYear()} Babtee Transportation. All Rights Reserved.</p>
              <div className="flex gap-6 mt-4 md:mt-0">
                 <a href="#" className="hover:text-white">Privacy Policy</a>
                 <a href="#" className="hover:text-white">Terms of Service</a>
              </div>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
