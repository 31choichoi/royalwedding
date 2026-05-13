import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Phone, 
  MapPin, 
  Calendar, 
  Instagram, 
  ChevronRight, 
  Clock,
  ExternalLink,
  PhoneCall,
  ArrowUp,
  Search,
  CheckCircle2,
  ChevronDown,
  Quote
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'ROYAL STORY', href: '#' },
    { name: 'WEDDING', href: '#halls' },
    { name: 'BANQUET', href: '#dining' },
    { name: 'RESERVATION', href: '#reservation' },
    { name: 'GALLERY', href: '#gallery' },
    { name: 'LOCATION', href: '#location' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-4 md:py-8'}`}>
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 flex justify-between items-center">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex flex-col items-start group text-left"
        >
          <div className={`text-xl md:text-3xl tracking-[0.25em] font-serif font-bold transition-colors duration-500 ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
            ROYAL GRAND
          </div>
          <div className={`text-[9px] md:text-[10px] tracking-[0.3em] font-medium transition-colors duration-500 mt-1 ${isScrolled ? 'text-amber-800' : 'text-white/80'}`}>
            로열 그랜드 웨딩 & 컨벤션
          </div>
        </button>

        {/* Desktop Links */}
        <div className="hidden lg:flex gap-16">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-[15px] font-bold tracking-widest transition-all duration-300 hover:text-amber-600 ${isScrolled ? 'text-gray-800' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Menu Toggle */}
        <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden">
          <Menu className={`w-7 h-7 ${isScrolled ? 'text-gray-900' : 'text-white'}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-0 bg-white z-[110] p-10 flex flex-col"
          >
            <div className="flex justify-between items-center mb-20">
              <div className="text-xl font-serif font-bold tracking-widest text-gray-900">ROYAL GRAND</div>
              <X className="w-8 h-8 text-gray-900 cursor-pointer" onClick={() => setMobileMenuOpen(false)} />
            </div>
            <div className="flex flex-col gap-8 text-center pt-10">
              {navLinks.map((link, i) => (
                <motion.a 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={link.name} 
                  href={link.href} 
                  className="text-3xl font-serif text-gray-900 hover:text-amber-600 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
            <div className="mt-auto text-center border-t border-gray-100 pt-10">
              <p className="text-sm text-gray-400 mb-4">예약 및 문의</p>
              <p className="text-2xl font-serif text-gray-800">031.1234.5678</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover brightness-[1.15] contrast-[1.1] saturate-[1.1]"
          alt="Main Background"
        />
        {/* Removed black overlay for maximum clarity */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/10" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 text-center text-white pt-32 md:pt-20 drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <span className="block text-xs uppercase tracking-[0.6em] mb-4 md:mb-6 opacity-90 font-bold">Your Eternal Promise, Our Masterpiece</span>
          <h1 className="text-5xl md:text-9xl font-serif mb-12 md:mb-16 tracking-tight italic leading-tight flex flex-col md:block">
            <span className="inline-block">
              {"Dream Venue,".split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 1, 0] }}
                  transition={{ 
                    duration: 8,
                    repeat: Infinity,
                    times: [0, 0.05, 0.8, 1],
                    delay: 0.5 + (i * 0.08),
                    ease: "easeInOut"
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
            <br className="md:hidden" />
            <span className="inline-block md:ml-4">
              {"Royal Grand".split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 1, 0] }}
                  transition={{ 
                    duration: 8,
                    repeat: Infinity,
                    times: [0, 0.05, 0.8, 1],
                    delay: 0.5 + (("Dream Venue,".length + i) * 0.08),
                    ease: "easeInOut"
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h1>
        </motion.div>

        {/* Quick Booking Form - Reference Layout */}
        <motion.div 
           initial={{ opacity: 0, y: 50 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
           className="bg-black/30 backdrop-blur-2xl p-8 md:p-12 rounded-2xl border border-white/15 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 text-left">
            <div className="space-y-3">
              <label className="text-[11px] uppercase tracking-[0.2em] font-bold text-white/50">성함</label>
              <input type="text" placeholder="예약자명" className="w-full bg-white/5 border-b border-white/20 py-3 outline-none text-sm placeholder:text-white/30 focus:border-amber-500 transition-colors" />
            </div>
            <div className="space-y-3">
              <label className="text-[11px] uppercase tracking-[0.2em] font-bold text-white/50">연락처</label>
              <input type="text" placeholder="핸드폰 번호" className="w-full bg-white/5 border-b border-white/20 py-3 outline-none text-sm placeholder:text-white/30 focus:border-amber-500 transition-colors" />
            </div>
            <div className="space-y-3">
              <label className="text-[11px] uppercase tracking-[0.2em] font-bold text-white/50">예정일</label>
              <input type="text" placeholder="2026-12-31" className="w-full bg-white/5 border-b border-white/20 py-3 outline-none text-sm placeholder:text-white/30 focus:border-amber-500 transition-colors" />
            </div>
            <div className="space-y-3">
              <label className="text-[11px] uppercase tracking-[0.2em] font-bold text-white/50">예상 인원</label>
              <div className="relative">
                <select className="w-full bg-transparent border-b border-white/20 py-3 outline-none text-sm appearance-none cursor-pointer focus:border-amber-500 transition-colors text-white/80">
                  <option className="text-gray-900">선택하세요</option>
                  <option className="text-gray-900">100~200명</option>
                  <option className="text-gray-900">200~300명</option>
                  <option className="text-gray-900">300명 이상</option>
                </select>
                <ChevronDown className="absolute right-0 bottom-3 w-4 h-4 text-white/40 pointer-events-none" />
              </div>
            </div>
            <div className="flex items-end">
              <button className="w-full bg-amber-600 hover:bg-amber-500 text-white py-4 text-xs font-bold uppercase tracking-widest transition-all rounded shadow-xl">
                 상담신청
              </button>
            </div>
          </div>
          <div className="mt-8 flex items-center justify-center gap-3 text-[11px] opacity-60">
            <input type="checkbox" id="privacy-agreement" className="rounded-sm accent-amber-600 cursor-pointer" />
            <label htmlFor="privacy-agreement" className="cursor-pointer">개인정보 수집 및 이용에 동의합니다.</label>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
         <motion.div 
           animate={{ y: [0, 20], opacity: [1, 0] }} 
           transition={{ repeat: Infinity, duration: 1.5 }} 
           className="w-px h-16 bg-gradient-to-b from-white/0 to-white/60" 
         />
      </div>
    </section>
  );
};

const PromotionBanner = () => (
  <div className="bg-[#FAF9F6] py-20 text-center border-b border-stone-100">
    <div className="max-w-4xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-6xl font-serif text-amber-700 mb-6 font-bold tracking-tight">
          2026년 하반기 <span className="text-gray-900">OPEN!</span> PROMOTION!
        </h2>
        <p className="text-gray-400 mb-10 font-light uppercase tracking-[0.4em] text-sm">로열 그랜드 판교 오픈 기념, 첫 번째 시즌을 위한 특별한 혜택</p>
        <div className="inline-flex items-center gap-6 px-10 py-3 bg-gray-900 text-white rounded-full">
           <span className="text-[11px] uppercase tracking-widest font-bold">Event Period</span>
           <div className="w-px h-4 bg-white/20" />
           <span className="text-[11px] font-medium">2026.06.01 — 2026.12.31</span>
        </div>
      </motion.div>
    </div>
  </div>
);

const FeatureShowcase = () => (
  <section id="halls" className="py-40 bg-white">
    <div className="max-w-[1600px] mx-auto px-10 space-y-48">
      {/* Feature 1 - Image Left, Text Right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative group"
        >
          <div className="aspect-[16/10] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)]">
            <img src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1500" alt="Ballroom" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
          </div>
          <div className="absolute -bottom-10 -right-10 w-72 h-72 border-[10px] border-amber-600/5 rounded-full -z-10 group-hover:scale-110 transition-transform duration-1000" />
        </motion.div>
        
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
           className="lg:pl-10"
        >
          <span className="text-amber-800 text-[11px] uppercase tracking-[0.6em] font-bold block mb-8">Premium Wedding Venue</span>
          <h2 className="text-5xl md:text-7xl font-serif text-gray-900 mb-10 leading-[1.1] tracking-tight hover:italic transition-all duration-700">
             차원이 다른 <br /> <span className="text-amber-700 italic">Royalty</span>의 완성
          </h2>
          <p className="text-gray-500 font-light text-xl leading-relaxed mb-12 max-w-xl">
             웅장한 층고와 수천 개의 크리스탈 샹들리에가 선사하는 빛의 향연. <br/>
             전문 플라워 디렉팅이 완성하는 꿈꾸던 결혼식을 실현하세요.
          </p>
          <button className="group flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] text-gray-900 border-b border-stone-200 pb-2 hover:text-amber-700 hover:border-amber-700 transition-all">
             Explore Grand Ballroom <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>

      {/* Feature 2 - Text Left, Image Right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
           className="order-2 lg:order-1"
        >
          <span className="text-amber-800 text-[11px] uppercase tracking-[0.6em] font-bold block mb-8">Romantic Garden Concept</span>
          <h2 className="text-5xl md:text-7xl font-serif text-gray-900 mb-10 leading-[1.1] tracking-tight">
             도심 속 <span className="text-stone-300 italic">Secret</span> Garden
          </h2>
          <p className="text-gray-500 font-light text-xl leading-relaxed mb-12 max-w-xl">
             야외 예식의 낭만과 실내 예식의 편안함을 동시에. <br/>
             화려한 조명과 생화 향기가 가득한 프라이빗한 순간을 약속합니다.
          </p>
          <button className="group flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] text-gray-900 border-b border-stone-200 pb-2 hover:text-amber-700 hover:border-amber-700 transition-all">
             View Lounge Details <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="order-1 lg:order-2 relative group"
        >
          <div className="aspect-[16/10] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)]">
            <img src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1500" alt="Lounge" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const SpecialOffers = () => (
  <section className="relative py-48 bg-[#DED0C1] overflow-hidden">
    {/* Shadow Pattern Overlay - Same as BanquetGallery */}
    <div 
      className="absolute inset-0 opacity-25 pointer-events-none bg-fixed bg-cover bg-center"
      style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1541675154750-0444c7d51e8e?auto=format&fit=crop&q=80&w=2000")' }}
    />

    <div className="relative max-w-[1400px] mx-auto px-10 z-10">
      <div className="text-center mb-32">
        <span className="text-stone-800 text-[12px] uppercase tracking-[0.5em] font-serif block mb-6">Royal Grand Promotion</span>
        <h2 className="text-6xl md:text-8xl font-serif text-white mb-4 tracking-tight italic">Special Offers</h2>
        <div className="w-16 h-px bg-stone-800/20 mx-auto mt-10" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {[
          { title: '2026 하반기 상담 OPEN!', desc: '선착순 50커플 한정 대관료 할인 혜택', img: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=1000' },
          { title: 'Early Bird Promotion', desc: '6개월 전 계약 시 식대 파격 할인', img: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1000' },
          { title: 'Visit & Thank You', desc: '당일 계약 시 시그니처 와인 선물', img: 'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&q=80&w=1000' }
        ].map((offer, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 1 }}
            className="group cursor-pointer"
          >
            <div className="relative aspect-[3/4.2] overflow-hidden mb-8 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] transition-transform duration-700 group-hover:-translate-y-4">
              <img src={offer.img} alt={offer.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
              <div className="absolute inset-x-0 bottom-0 p-10 text-left">
                 <h3 className="text-3xl font-serif mb-4 leading-tight text-white">{offer.title}</h3>
                 <p className="text-white/80 font-light text-sm">{offer.desc}</p>
                 <div className="mt-8 inline-flex items-center gap-3 border border-white/50 px-5 py-2 text-[10px] uppercase font-bold tracking-widest hover:bg-white hover:text-gray-900 transition-all text-white">
                    MORE <ChevronRight size={12} />
                 </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const BannerMiddle = () => (
    <section 
      className="relative h-[650px] flex items-center justify-center overflow-hidden bg-black"
    >
      <div 
        className="absolute inset-0 bg-fixed bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=2000")' }}
      />
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px]" />
      
      <div className="relative text-center text-white px-10">
        <Quote className="w-12 h-12 text-white/50 mx-auto mb-10" />
        <h2 className="text-4xl md:text-7xl font-serif mb-12 italic leading-tight drop-shadow-xl">
          "The most beautiful love stories <br /> end with a Royal Wedding"
        </h2>
        <button className="bg-white text-gray-900 px-16 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:scale-110 transition-transform">
           Apply for Counseling
        </button>
      </div>
    </section>
);

const BanquetGallery = () => (
  <section id="dining" className="relative py-48 bg-[#DED0C1] overflow-hidden">
    {/* Shadow Pattern Overlay - Fixed as requested */}
    <div 
      className="absolute inset-0 opacity-25 pointer-events-none bg-fixed bg-cover bg-center"
      style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1541675154750-0444c7d51e8e?auto=format&fit=crop&q=80&w=2000")' }}
    />

    <div className="relative max-w-[1500px] mx-auto px-10 z-10">
      <div className="text-center mb-32">
        <span className="text-stone-800 text-[12px] uppercase tracking-[0.5em] font-serif block mb-6">ARTEBELLA 파티 · 연회</span>
        <h2 className="text-6xl md:text-8xl font-serif text-white mb-4 tracking-tight">Plan your Party</h2>
        <h3 className="text-2xl md:text-3xl font-serif text-white/90 mb-10 italic">Meeting & Banquet</h3>
        <p className="text-stone-700 font-light text-sm max-w-2xl mx-auto leading-relaxed tracking-wider">
          품격있고 여유로운 연회공간과 전문 플래너의 <br />
          세심한 서비스를 통해 성공적인 연회를 만들어 드립니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          { name: '시그니처 뷔페', titleEn: 'Signature Menu', img: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800' },
          { name: '연회 안내', titleEn: 'Banquet Hall', img: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800' },
          { name: '돌잔치', titleEn: 'Birthday Party', img: 'https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&q=80&w=800' },
          { name: '기업 연회 · 대관', titleEn: 'Business Events', img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800' }
        ].map((item, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.2 }}
            className={`group cursor-pointer ${i % 2 === 1 ? 'md:mt-24' : ''}`}
          >
            <div className="relative aspect-[3/4.8] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] transition-transform duration-700 group-hover:-translate-y-4">
               <div className="w-full h-full overflow-hidden relative">
                 <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                 <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500" />
                 <div className="absolute inset-x-0 bottom-0 p-8 text-white z-10">
                    <p className="text-[11px] font-bold tracking-[0.2em] mb-1">{item.name}</p>
                    <h4 className="text-2xl font-serif mb-6 leading-tight">{item.titleEn}</h4>
                    <div className="inline-flex items-center gap-3 border border-white/50 px-5 py-2 text-[10px] uppercase font-bold tracking-widest hover:bg-white hover:text-gray-900 transition-all">
                       MORE <ChevronRight size={12} />
                    </div>
                 </div>
               </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const InfoSection = () => (
  <section id="reservation" className="py-32 bg-white">
    <div className="max-w-[1400px] mx-auto px-10 grid grid-cols-1 md:grid-cols-3 gap-16">
      <div className="flex flex-col items-center group cursor-pointer text-center">
        <div className="w-28 h-28 rounded-full bg-stone-50 flex items-center justify-center mb-10 transition-all group-hover:bg-amber-600 group-hover:text-white shadow-inner">
           <Calendar className="w-10 h-10" />
        </div>
        <h4 className="text-2xl font-serif mb-4 italic">Reservation</h4>
        <p className="text-sm text-gray-400 font-light py-2 px-10 border-t border-stone-100">맞춤 웨딩 설계 및 프로모션 안내</p>
      </div>
      <div className="flex flex-col items-center group cursor-pointer text-center">
        <div className="w-28 h-28 rounded-full bg-stone-50 flex items-center justify-center mb-10 transition-all group-hover:bg-amber-600 group-hover:text-white shadow-inner">
           <MapPin className="w-10 h-10" />
        </div>
        <h4 className="text-2xl font-serif mb-4 italic">Location</h4>
        <p className="text-sm text-gray-400 font-light py-2 px-10 border-t border-stone-100">판교역 1번 출구 도보 5분 거리</p>
      </div>
      <div className="flex flex-col items-center group cursor-pointer text-center">
        <div className="w-28 h-28 rounded-full bg-stone-50 flex items-center justify-center mb-10 transition-all group-hover:bg-amber-600 group-hover:text-white shadow-inner">
           <Search className="w-10 h-10" />
        </div>
        <h4 className="text-2xl font-serif mb-4 italic">Programs</h4>
        <p className="text-sm text-gray-400 font-light py-2 px-10 border-t border-stone-100">로열 그랜드만의 고품격 진행 가이드</p>
      </div>
    </div>
  </section>
);

const GalleryInstagram = () => (
  <section id="gallery" className="py-40 border-t border-gray-100">
    <div className="max-w-[1400px] mx-auto px-10">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div className="text-left flex items-start gap-6">
           <div className="w-16 h-16 bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
              <Instagram size={32} />
           </div>
           <div>
              <span className="text-[11px] uppercase tracking-[0.4em] font-bold text-amber-800 mb-3 block">Real Wedding Moments</span>
              <h2 className="text-4xl md:text-5xl font-serif">Follow @royalgrand_official</h2>
           </div>
        </div>
        <button className="px-10 py-3 border border-stone-200 rounded-full text-[11px] uppercase tracking-widest font-bold hover:bg-stone-50 transition-all flex items-center gap-2">
           Visit Instagram <ChevronRight size={14} />
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
        {[
          'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=600',
          'https://images.unsplash.com/photo-1517263904808-5dc91e3e7044?auto=format&fit=crop&q=80&w=600',
        ].map((img, i) => (
          <motion.div 
            key={i} 
            whileHover={{ scale: 0.98 }}
            className="aspect-square relative group overflow-hidden cursor-pointer"
          >
             <img src={img} alt="Mood" className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                <Instagram className="text-white" size={32} />
             </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const MapSection = () => (
    <section id="location" className="py-32 bg-stone-50">
      <div className="max-w-[1400px] mx-auto px-10">
        <div className="text-center mb-20">
          <span className="text-xs tracking-[0.6em] uppercase font-bold text-amber-800 mb-6 block">Location</span>
          <h2 className="text-4xl md:text-5xl font-serif italic">Find Your Way</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-8 bg-white p-4 shadow-2xl shadow-stone-200">
             <div className="h-[500px] overflow-hidden grayscale bg-stone-100 flex items-center justify-center relative">
                 <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1500" className="w-full h-full object-cover opacity-30" alt="Map Placeholder" />
                 <div className="absolute inset-x-0 bottom-10 flex justify-center gap-6">
                    <button className="bg-[#FAE100] text-gray-900 px-8 py-3 rounded-full font-bold text-sm flex items-center gap-2 shadow-xl">Kakao Map <ExternalLink size={14}/></button>
                    <button className="bg-[#03C75A] text-white px-8 py-3 rounded-full font-bold text-sm flex items-center gap-2 shadow-xl">Naver Map <ExternalLink size={14}/></button>
                 </div>
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center text-white animate-bounce shadow-2xl">
                       <MapPin size={32} />
                    </div>
                 </div>
             </div>
          </div>
          <div className="lg:col-span-4 flex flex-col justify-between py-10 space-y-12 pl-4">
             <div>
                <h4 className="text-amber-800 text-xs font-bold uppercase tracking-widest mb-6 border-l-4 border-amber-600 pl-4">Address Information</h4>
                <p className="text-2xl font-serif text-gray-800 mb-4 leading-snug">경기도 성남시 분당구 판교역로 123 <br/> 로열 그랜드 판교</p>
                <p className="text-gray-400 font-light text-sm">판교역 1번 출구에서 현대백화점 방면 도보 5분</p>
             </div>
             <div>
                <h4 className="text-amber-800 text-xs font-bold uppercase tracking-widest mb-6 border-l-4 border-amber-600 pl-4">Contact & Reservation</h4>
                <div className="flex items-center gap-3 mb-4">
                   <Phone size={20} className="text-stone-300" />
                   <span className="text-3xl font-serif text-gray-900">031.1234.5678</span>
                </div>
                <p className="text-gray-400 font-light text-sm italic">Open Daily 10:00 — 20:00</p>
             </div>
             <button className="w-full py-5 bg-gray-900 text-white rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-stone-800 transition-all shadow-xl flex items-center justify-center gap-3 group">
                Download Brochure <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
             </button>
          </div>
        </div>
      </div>
    </section>
);

const Footer = () => (
  <footer className="bg-[#0c0c0c] text-stone-500 pt-40 pb-20">
    <div className="max-w-[1400px] mx-auto px-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32">
        <div className="lg:col-span-5">
           <div className="mb-12">
              <div className="text-5xl font-serif font-bold tracking-[0.15em] text-white mb-4">ROYAL GRAND</div>
              <div className="text-[12px] tracking-[0.5em] font-medium text-stone-600">WEDDING & CONVENTION</div>
           </div>
           <p className="text-xl font-light text-stone-400 leading-relaxed mb-16 max-w-lg">
             로열 그랜드 웨딩 & 컨벤션은 최고급 시설과 세심한 서비스로 <br /> 당신의 단 한 번뿐인 순간을 영원한 축복으로 완성합니다.
           </p>
           <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-gray-900 transition-all cursor-pointer">
                 <Instagram size={20} />
              </div>
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-gray-900 transition-all cursor-pointer">
                 <Phone size={20} />
              </div>
           </div>
        </div>

        <div className="lg:col-span-3">
           <h5 className="text-white font-bold mb-12 uppercase tracking-[0.2em] text-xs">Explore</h5>
           <ul className="space-y-8 text-[15px] font-light">
             <li><a href="#" className="hover:text-amber-500 transition-all">ABOUT ROYAL GRAND</a></li>
             <li><a href="#halls" className="hover:text-amber-500 transition-all">WEDDING HALLS</a></li>
             <li><a href="#dining" className="hover:text-amber-500 transition-all">BANQUET & DINING</a></li>
             <li><a href="#reservation" className="hover:text-amber-500 transition-all">RESERVATION GUIDE</a></li>
             <li><a href="#gallery" className="hover:text-amber-500 transition-all">INSTAGRAM MOMENTS</a></li>
           </ul>
        </div>

        <div className="lg:col-span-4">
           <h5 className="text-white font-bold mb-12 uppercase tracking-[0.2em] text-xs">Customer Support</h5>
           <div className="space-y-12 text-[15px] font-light">
              <div>
                 <p className="text-white/40 mb-3">Address</p>
                 <p className="leading-relaxed">경기도 성남시 분당구 판교역로 123 <br /> 코트야드 메리어트 판교 1F-3F</p>
              </div>
              <div>
                 <p className="text-white/40 mb-3">Registration & Owner</p>
                 <p>사업자번호 123-45-67890 <br/> 대표이사 홍길동</p>
              </div>
              <p className="text-stone-700 italic">"Luxury is in each detail."</p>
           </div>
        </div>
      </div>
      
      <div className="pt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10 text-[10px] uppercase tracking-[0.3em] font-medium">
         <p>© ROYAL GRAND Wedding & Convention. ALL RIGHTS RESERVED.</p>
         <div className="flex gap-16">
            <a href="#" className="hover:text-white transition-all">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-all">Terms of Use</a>
         </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-amber-100 selection:text-amber-900 scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <PromotionBanner />
        <FeatureShowcase />
        <SpecialOffers />
        <BannerMiddle />
        <BanquetGallery />
        <InfoSection />
        <GalleryInstagram />
        <MapSection />
      </main>
      <Footer />

      {/* Action Buttons */}
      <div className="fixed bottom-12 right-12 z-[200] flex flex-col gap-6">
        <AnimatePresence>
          {isScrolled && (
            <motion.button 
              initial={{ opacity: 0, scale: 0.5, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 10 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-16 h-16 bg-white shadow-2xl rounded-full flex items-center justify-center text-gray-800 hover:bg-stone-50 transition-all border border-stone-100 group"
            >
              <ArrowUp size={28} className="group-hover:-translate-y-1 transition-transform" />
            </motion.button>
          )}
        </AnimatePresence>
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-20 h-20 bg-[#FAE100] text-[#3e1b1b] shadow-[0_20px_50px_rgba(250,225,0,0.3)] rounded-full flex items-center justify-center relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          <PhoneCall size={34} className="relative z-10" />
        </motion.button>
      </div>
    </div>
  );
}
