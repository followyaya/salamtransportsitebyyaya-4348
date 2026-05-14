import { useState, useEffect, useRef, useCallback } from "react";
import { useLanguage, t } from "../hooks/use-language";
import { useScrollReveal } from "../hooks/use-scroll-reveal";
import {
  Phone, MessageCircle, Mail, Shield, Armchair, Wifi, Luggage, Wind, Clock,
  MapPin, ChevronDown, ChevronRight, Star, Menu, X, Globe, ArrowRight, Bus, Calendar,
} from "lucide-react";

function useSlideVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number>(0);
  const [progress, setProgress] = useState(0);

  const handleScroll = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const video = videoRef.current;
      const section = sectionRef.current;
      if (!video || !section || !video.duration || isNaN(video.duration)) return;
      const vh = window.innerHeight;
      const range = Math.max(1, section.offsetHeight - vh);
      const rect = section.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (-rect.top) / range));
      setProgress(p);
      if (video.readyState >= 2) video.currentTime = Math.min(video.duration - 0.04, p * video.duration);
    });
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [handleScroll]);

  return { videoRef, sectionRef, progress };
}

function AnimatedCounter({ end, suffix = "", duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const start = Date.now();
        const step = () => {
          const p = Math.min((Date.now() - start) / duration, 1);
          setCount(Math.floor(p * end));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);
  return <span ref={ref}>{count}{suffix}</span>;
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#c8e526]/20">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-6 text-left group cursor-pointer">
        <span className="font-display text-lg md:text-xl text-[#f5f2ec] group-hover:text-[#c8e526] transition-colors pr-4">{question}</span>
        <ChevronDown className={`w-5 h-5 text-[#c8e526] shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-500 ${open ? "max-h-96 pb-6" : "max-h-0"}`}>
        <p className="text-[#8a8a7a] leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

const heroMsgFr = [
  { s: 0, e: 0.2, text: "VOYAGER N'A JAMAIS", accent: "ÉTÉ AUSSI AGRÉABLE", showCta: true },
  { s: 0.2, e: 0.4, text: "CONFORT.", accent: "SÉCURITÉ. PONCTUALITÉ.", showCta: false },
  { s: 0.4, e: 0.6, text: "DES BUS MODERNES", accent: "POUR TOUT LE SÉNÉGAL", showCta: false },
  { s: 0.6, e: 0.8, text: "+10 DESTINATIONS", accent: "À TRAVERS LE PAYS", showCta: false },
  { s: 0.8, e: 1, text: "SALAM", accent: "THI KAO THI KANAM", showCta: false },
];
const heroMsgEn = [
  { s: 0, e: 0.2, text: "TRAVEL HAS NEVER", accent: "BEEN THIS COMFORTABLE", showCta: true },
  { s: 0.2, e: 0.4, text: "COMFORT.", accent: "SAFETY. PUNCTUALITY.", showCta: false },
  { s: 0.4, e: 0.6, text: "MODERN BUSES", accent: "FOR ALL OF SENEGAL", showCta: false },
  { s: 0.6, e: 0.8, text: "+10 DESTINATIONS", accent: "ACROSS THE COUNTRY", showCta: false },
  { s: 0.8, e: 1, text: "SALAM", accent: "THI KAO THI KANAM", showCta: false },
];
const founderMsgFr = [
  { s: 0, e: 0.3, title: "NOTRE HISTOIRE", text: "Fondée en 2016 à Tambacounda, Salam Transport est née d'une vision : offrir un transport digne, sûr et ponctuel.", showStats: false },
  { s: 0.3, e: 0.6, title: "NOTRE MISSION", text: "Connecter les villes du Sénégal avec des bus modernes, climatisés et un service de qualité supérieure.", showStats: false },
  { s: 0.6, e: 0.85, title: "NOTRE PROMESSE", text: "Plus de 10 destinations, des milliers de passagers satisfaits chaque jour.", showStats: true },
  { s: 0.85, e: 1, title: "SALAM TRANSPORT", text: "Votre compagnon de voyage de confiance. Partout au Sénégal.", showStats: false },
];
const founderMsgEn = [
  { s: 0, e: 0.3, title: "OUR STORY", text: "Founded in 2016 in Tambacounda, Salam Transport was born from a vision: dignified, safe, punctual transport.", showStats: false },
  { s: 0.3, e: 0.6, title: "OUR MISSION", text: "Connecting Senegal's cities with modern, air-conditioned buses and superior service.", showStats: false },
  { s: 0.6, e: 0.85, title: "OUR PROMISE", text: "Over 10 destinations, thousands of satisfied passengers every day.", showStats: true },
  { s: 0.85, e: 1, title: "SALAM TRANSPORT", text: "Your trusted travel companion. Everywhere in Senegal.", showStats: false },
];
function msgOpacity(progress: number, start: number, end: number) {
  if (progress < start || progress >= end) return 0;
  const mid = (start + end) / 2;
  if (progress < mid) return (progress - start) / Math.max(0.001, mid - start);
  return (end - progress) / Math.max(0.001, end - mid);
}

export default function Index() {
  const { lang, setLang } = useLanguage();
  const pageRef = useScrollReveal();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const hero = useSlideVideo();
  const founder = useSlideVideo();
  useEffect(() => { const h = () => setScrolled(window.scrollY > 50); window.addEventListener("scroll", h, { passive: true }); return () => window.removeEventListener("scroll", h); }, []);
  const heroMsgs = lang === "fr" ? heroMsgFr : heroMsgEn;
  const founderMsgs = lang === "fr" ? founderMsgFr : founderMsgEn;
  const navLinks = [{ href: "#home", label: t("nav.home", lang) }, { href: "#about", label: t("nav.about", lang) }, { href: "#services", label: t("nav.services", lang) }, { href: "#fleet", label: t("nav.fleet", lang) }, { href: "#routes", label: t("nav.routes", lang) }, { href: "#contact", label: t("nav.contact", lang) }];
  const routes = [{ from: "Tambacounda", to: "Dakar", time: "6:00 / 14:00 / 22:00", price: "7 500 FCFA" }, { from: "Dakar", to: "Tambacounda", time: "7:00 / 15:00 / 23:00", price: "7 500 FCFA" }, { from: "Dakar", to: "Kédougou", time: "8:00 / 20:00", price: "10 000 FCFA" }, { from: "Dakar", to: "Saint-Louis", time: "7:00 / 12:00 / 17:00", price: "5 000 FCFA" }, { from: "Dakar", to: "Ziguinchor", time: "7:30 / 21:00", price: "8 500 FCFA" }, { from: "Dakar", to: "Kaolack", time: "6:30 / 10:00 / 16:00", price: "4 000 FCFA" }];
  const testimonials = [{ name: "Aminata Diallo", text: lang === "fr" ? "Un service exceptionnel !" : "Exceptional service!", city: "Dakar" }, { name: "Moussa Ndiaye", text: lang === "fr" ? "Meilleur rapport qualité-prix." : "Best value for money.", city: "Tambacounda" }, { name: "Fatou Sow", text: lang === "fr" ? "Enfin une compagnie qui respecte ses clients !" : "Finally a company that respects customers!", city: "Saint-Louis" }];
  const faqs = lang === "fr" ? [{ q: "Comment puis-je réserver un billet ?", a: "Appelez le +221 33 920 22 21 ou rendez-vous à nos agences. Réservation WhatsApp au +221 78 691 18 18." }, { q: "Quels sont les bagages autorisés ?", a: "Un bagage en soute et un bagage à main par passager." }, { q: "Les bus sont-ils climatisés ?", a: "Oui, tous nos bus sont climatisés pour votre confort." }] : [{ q: "How can I book a ticket?", a: "Call +221 33 920 22 21 or visit our agencies." }, { q: "What luggage is allowed?", a: "One checked bag and one carry-on per passenger." }, { q: "Are the buses air-conditioned?", a: "Yes, all our buses have full AC." }];

  return <div ref={pageRef} className="overflow-x-hidden bg-[#1a1f16]">
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? "nav-glass bg-[#1a1f16]/90 shadow-2xl" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3"><img src="/logo.png" alt="SALAM TRANSPORT" className="h-10 w-auto" /><div className="hidden sm:block"><span className="font-display text-xl font-bold text-[#c8e526] tracking-wider">SALAM</span><span className="font-display text-xl font-bold text-[#f5f2ec] tracking-wider ml-1">TRANSPORT</span></div></a>
        <div className="hidden lg:flex items-center gap-8">{navLinks.map((link) => <a key={link.href} href={link.href} className="text-sm font-medium text-[#f5f2ec]/70 hover:text-[#c8e526] transition-colors tracking-wide uppercase">{link.label}</a>)}</div>
        <div className="flex items-center gap-3"><button onClick={() => setLang(lang === "fr" ? "en" : "fr")} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#c8e526]/30 text-xs font-semibold text-[#c8e526] hover:bg-[#c8e526]/10 transition-all cursor-pointer"><Globe className="w-3.5 h-3.5" />{lang === "fr" ? "EN" : "FR"}</button><a href="tel:+221339202221" className="hidden sm:flex items-center gap-2 bg-[#c8e526] text-[#1a1f16] px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-[#d4f02a] transition-all hover:scale-105 active:scale-95"><Phone className="w-4 h-4" />{t("hero.cta", lang)}</a><button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden text-[#f5f2ec] p-2 cursor-pointer">{menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}</button></div>
      </div>
    </nav>
    <section id="home" ref={hero.sectionRef} className="relative h-[170vh] overflow-hidden">
      <video ref={hero.videoRef} src="/hero-video-opt.mp4" className="absolute inset-0 w-full h-full object-cover" muted playsInline preload="auto" />
      <div className="absolute inset-0 bg-[#1a1f16]/25" /><div className="absolute inset-0 bg-gradient-to-t from-[#1a1f16]/70 via-transparent to-[#1a1f16]/40" />
      <div className="absolute inset-0 z-20 flex items-center"><div className="max-w-7xl mx-auto w-full px-6 md:px-12"><div className="max-w-2xl relative min-h-[340px]"><div className="inline-flex items-center gap-2 bg-[#1a1f16]/60 nav-glass border border-[#c8e526]/20 rounded-full px-4 py-2 mb-8"><Bus className="w-4 h-4 text-[#c8e526]" /><span className="text-[#c8e526] text-xs md:text-sm font-medium tracking-wider uppercase">Salam Transport — {lang === "fr" ? "Depuis 2016" : "Since 2016"}</span></div>{heroMsgs.map((msg, i) => { const o = msgOpacity(hero.progress, msg.s, msg.e); return <div key={i} className="absolute left-6 md:left-12 right-6 md:right-12 transition-all duration-300" style={{ opacity: o, transform: `translateY(${o > 0.1 ? 0 : 24}px)` }}><h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.9] tracking-tight"><span className="text-[#f5f2ec] drop-shadow-[0_2px_20px_rgba(0,0,0,0.6)]">{msg.text}</span><br /><span className="text-[#c8e526] italic drop-shadow-[0_2px_20px_rgba(0,0,0,0.6)]">{msg.accent}</span></h1>{msg.showCta && <div className="mt-8 flex flex-col sm:flex-row items-start gap-4 pointer-events-auto"><a href="tel:+221339202221" className="group flex items-center gap-3 bg-[#c8e526] text-[#1a1f16] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#d4f02a] transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(200,229,38,0.4)]"><Phone className="w-5 h-5" />{t("hero.cta", lang)}<ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></a></div>}</div>})}</div></div></div>
    </section>
    <section className="relative bg-[#c8e526] py-6 overflow-hidden z-30 shadow-[0_-20px_40px_rgba(0,0,0,0.25)]"><div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">{[{ icon: <Bus className="w-7 h-7" />, text: t("stats.transport", lang) },{ icon: <Calendar className="w-7 h-7" />, text: t("stats.days", lang) },{ icon: <Clock className="w-7 h-7" />, text: t("stats.hours", lang) },{ icon: <Star className="w-7 h-7" />, text: t("stats.rates", lang) }].map((item, i) => <div key={i} className="flex items-center gap-4 justify-center"><div className="text-[#1a1f16]">{item.icon}</div><span className="font-display text-[#1a1f16] font-bold text-sm md:text-base whitespace-pre-line leading-tight">{item.text}</span></div>)}</div></section>
    <section id="about" ref={founder.sectionRef} className="relative h-[170vh] overflow-hidden">
      <video ref={founder.videoRef} src="/founder-video-opt.mp4" className="absolute inset-0 w-full h-full object-cover" muted playsInline preload="auto" />
      <div className="absolute inset-0 bg-[#1a1f16]/35" /><div className="absolute inset-0 bg-gradient-to-r from-[#1a1f16]/75 via-[#1a1f16]/25 to-transparent" /><div className="absolute inset-0 bg-gradient-to-t from-[#1a1f16]/60 via-transparent to-[#1a1f16]/30" />
      <div className="absolute inset-0 z-20 flex items-center"><div className="max-w-7xl mx-auto w-full px-6 md:px-12"><div className="max-w-2xl relative min-h-[340px]">{founderMsgs.map((msg, i) => { const o = msgOpacity(founder.progress, msg.s, msg.e); return <div key={i} className="absolute left-6 md:left-12 right-6 md:right-12 max-w-2xl transition-all duration-300" style={{ opacity: o, transform: `translateY(${o > 0.1 ? 0 : 24}px)` }}><h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-[#f5f2ec] leading-[1] mb-6 drop-shadow-[0_2px_20px_rgba(0,0,0,0.6)]">{msg.title}</h2><p className="text-[#f5f2ec]/85 text-base md:text-lg lg:text-xl leading-relaxed mb-8 drop-shadow-[0_1px_10px_rgba(0,0,0,0.5)]">{msg.text}</p>{msg.showStats && <div className="flex gap-8 mb-8"><div><span className="font-display text-4xl md:text-5xl font-black text-[#c8e526]"><AnimatedCounter end={2016} /></span><p className="text-[#f5f2ec]/50 text-sm mt-1">{lang === "fr" ? "Année de création" : "Year founded"}</p></div><div><span className="font-display text-4xl md:text-5xl font-black text-[#c8e526]"><AnimatedCounter end={10} suffix="+" /></span><p className="text-[#f5f2ec]/50 text-sm mt-1">Destinations</p></div><div><span className="font-display text-4xl md:text-5xl font-black text-[#c8e526]"><AnimatedCounter end={50} suffix="K+" /></span><p className="text-[#f5f2ec]/50 text-sm mt-1">{lang === "fr" ? "Voyageurs" : "Travelers"}</p></div></div>}<div className="inline-block bg-[#c8e526] text-[#1a1f16] px-6 py-3 rounded-full font-display font-bold italic text-lg shadow-lg pointer-events-auto">{t("about.motto", lang)}</div></div>})}</div></div></div>
    </section>
    <section id="services" className="relative -mt-28 md:-mt-36 z-20 bg-[#1a1f16]/96 backdrop-blur-sm py-24 md:py-32"><div className="max-w-7xl mx-auto px-6 relative z-10"><div className="text-center mb-20 reveal"><span className="inline-block text-[#c8e526] font-semibold text-sm tracking-[0.2em] uppercase mb-4">{t("services.label", lang)}</span><h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-[#f5f2ec] leading-tight mb-6">{t("services.title", lang)}</h2><p className="max-w-2xl mx-auto text-[#8a8a7a] text-lg">{t("services.subtitle", lang)}</p></div><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{[{ icon: <Shield className="w-7 h-7" />, title: t("services.safety", lang), desc: t("services.safetyDesc", lang) },{ icon: <Armchair className="w-7 h-7" />, title: t("services.comfort", lang), desc: t("services.comfortDesc", lang) },{ icon: <Wifi className="w-7 h-7" />, title: t("services.wifi", lang), desc: t("services.wifiDesc", lang) },{ icon: <Luggage className="w-7 h-7" />, title: t("services.luggage", lang), desc: t("services.luggageDesc", lang) },{ icon: <Wind className="w-7 h-7" />, title: t("services.ac", lang), desc: t("services.acDesc", lang) },{ icon: <Clock className="w-7 h-7" />, title: t("services.schedule", lang), desc: t("services.scheduleDesc", lang) }].map((s, i) => <div key={i} className="reveal group bg-[#222820] border border-[#c8e526]/10 rounded-2xl p-8 hover:border-[#c8e526]/40 transition-all duration-500 hover:bg-[#2a3224]" style={{ transitionDelay: `${i * 80}ms` }}><div className="w-14 h-14 bg-[#c8e526]/10 rounded-xl flex items-center justify-center text-[#c8e526] mb-6 group-hover:bg-[#c8e526] group-hover:text-[#1a1f16] transition-all duration-500">{s.icon}</div><h3 className="font-display text-xl font-bold text-[#f5f2ec] mb-3">{s.title}</h3><p className="text-[#8a8a7a] leading-relaxed text-sm">{s.desc}</p></div>)}</div></div></section>
    <section id="fleet" className="relative -mt-28 md:-mt-36 z-20 bg-[#f5f2ec]/96 backdrop-blur-sm py-24 md:py-32 overflow-hidden"><div className="max-w-7xl mx-auto px-6 mb-16 reveal"><span className="inline-block text-[#2d6a2e] font-semibold text-sm tracking-[0.2em] uppercase mb-4">{t("fleet.label", lang)}</span><h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-[#1a1f16] leading-tight mb-4">{t("fleet.title", lang)}</h2><p className="text-[#1a1f16]/60 text-lg max-w-xl">{t("fleet.subtitle", lang)}</p></div><div className="fleet-scroll overflow-x-auto pb-8"><div className="flex gap-6 px-6 min-w-max">{[{ img: "/hero-bus.jpg", label: lang === "fr" ? "Bus Longue Distance" : "Long Distance Bus" },{ img: "/bus-fleet.jpg", label: lang === "fr" ? "Flotte Moderne" : "Modern Fleet" },{ img: "/bus-interior.jpg", label: lang === "fr" ? "Intérieur Premium" : "Premium Interior" },{ img: "/bus-new.jpg", label: lang === "fr" ? "Confort de Voyage" : "Travel Comfort" },{ img: "/bus-interior2.png", label: lang === "fr" ? "Sièges Luxueux" : "Luxury Seating" },{ img: "/bus-route.jpg", label: lang === "fr" ? "En Route" : "On the Road" }].map((item, i) => <div key={i} className="reveal group relative w-[350px] md:w-[420px] shrink-0 rounded-2xl overflow-hidden shadow-xl" style={{ transitionDelay: `${i * 100}ms` }}><img src={item.img} alt={item.label} className="w-full h-[280px] md:h-[340px] object-cover group-hover:scale-105 transition-transform duration-700" /><div className="absolute inset-0 bg-gradient-to-t from-[#1a1f16]/80 to-transparent" /><div className="absolute bottom-0 left-0 right-0 p-6"><span className="font-display text-lg font-bold text-[#f5f2ec]">{item.label}</span></div></div>)}</div></div></section>
    <section id="routes" className="relative -mt-28 md:-mt-36 z-20 bg-[#1a1f16]/96 backdrop-blur-sm py-24 md:py-32"><div className="max-w-7xl mx-auto px-6 relative z-10"><div className="text-center mb-16 reveal"><span className="inline-block text-[#c8e526] font-semibold text-sm tracking-[0.2em] uppercase mb-4">{t("routes.label", lang)}</span><h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-[#f5f2ec] leading-tight mb-4">{t("routes.title", lang)}</h2><p className="text-[#8a8a7a] text-lg">{t("routes.subtitle", lang)}</p></div><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{routes.map((route, i) => <div key={i} className="reveal group bg-[#222820] border border-[#c8e526]/10 rounded-2xl p-6 hover:border-[#c8e526]/30 transition-all duration-300" style={{ transitionDelay: `${i * 60}ms` }}><div className="flex items-center gap-3 mb-4"><MapPin className="w-5 h-5 text-[#c8e526]" /><div><span className="font-display text-lg font-bold text-[#f5f2ec]">{route.from}</span><ChevronRight className="inline w-4 h-4 text-[#c8e526] mx-1" /><span className="font-display text-lg font-bold text-[#c8e526]">{route.to}</span></div></div><div className="flex items-center justify-between text-sm"><div className="flex items-center gap-2 text-[#8a8a7a]"><Clock className="w-4 h-4" /><span>{route.time}</span></div><span className="font-bold text-[#c8e526] text-base">{route.price}</span></div><div className="mt-3"><span className="inline-block bg-[#c8e526]/10 text-[#c8e526] text-xs font-semibold px-3 py-1 rounded-full">{t("routes.daily", lang)}</span></div></div>)}</div></div></section>
    <div className="bg-[#c8e526] py-4 overflow-hidden"><div className="animate-marquee flex whitespace-nowrap">{Array.from({ length: 8 }).map((_, i) => <span key={i} className="inline-flex items-center gap-6 mx-8"><span className="font-display text-xl font-black text-[#1a1f16] uppercase tracking-wider">SALAM TRANSPORT</span><span className="w-2 h-2 bg-[#1a1f16] rounded-full" /><span className="font-display text-xl font-black text-[#1a1f16]/60 uppercase tracking-wider italic">Salam Thi kao Thi kanam</span><span className="w-2 h-2 bg-[#1a1f16] rounded-full" /></span>)}</div></div>
    <section className="relative -mt-28 md:-mt-36 z-20 bg-[#f5f2ec]/96 backdrop-blur-sm py-24 md:py-32"><div className="max-w-7xl mx-auto px-6"><div className="text-center mb-16 reveal"><span className="inline-block text-[#2d6a2e] font-semibold text-sm tracking-[0.2em] uppercase mb-4">{t("testimonials.label", lang)}</span><h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-[#1a1f16] leading-tight">{t("testimonials.title", lang)}</h2></div><div className="grid md:grid-cols-3 gap-8">{testimonials.map((item, i) => <div key={i} className="reveal bg-white rounded-2xl p-8 shadow-lg border border-[#1a1f16]/5 hover:shadow-xl transition-shadow" style={{ transitionDelay: `${i * 100}ms` }}><div className="flex gap-1 mb-6">{Array.from({ length: 5 }).map((_, j) => <Star key={j} className="w-5 h-5 fill-[#c8e526] text-[#c8e526]" />)}</div><p className="text-[#1a1f16]/70 leading-relaxed mb-6 italic">"{item.text}"</p><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-[#2d6a2e] flex items-center justify-center text-white font-bold text-sm">{item.name.charAt(0)}</div><div><p className="font-bold text-[#1a1f16] text-sm">{item.name}</p><p className="text-[#1a1f16]/50 text-xs">{item.city}</p></div></div></div>)}</div></div></section>
    <section id="faq" className="relative bg-[#1a1f16] py-24 md:py-32"><div className="max-w-4xl mx-auto px-6"><div className="text-center mb-16 reveal"><span className="inline-block text-[#c8e526] font-semibold text-sm tracking-[0.2em] uppercase mb-4">FAQ</span><h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-[#f5f2ec] leading-tight">{lang === "fr" ? "Questions fréquentes" : "Frequently asked questions"}</h2></div><div className="bg-[#222820] rounded-3xl p-8 md:p-12 border border-[#c8e526]/10">{faqs.map((f, i) => <FAQItem key={i} question={f.q} answer={f.a} />)}</div></div></section>
    <section id="contact" className="relative bg-[#f5f2ec] py-24 md:py-32"><div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-start"><div className="reveal"><span className="inline-block text-[#2d6a2e] font-semibold text-sm tracking-[0.2em] uppercase mb-4">{t("contact.label", lang)}</span><h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-[#1a1f16] leading-tight mb-6">{t("contact.title", lang)}</h2><p className="text-[#1a1f16]/60 text-lg mb-8 max-w-xl">{t("contact.subtitle", lang)}</p><div className="space-y-4">{[{ icon: <Phone className="w-5 h-5" />, label: "+221 33 920 22 21", href: "tel:+221339202221" },{ icon: <MessageCircle className="w-5 h-5" />, label: "+221 78 691 18 18", href: "https://wa.me/221786911818" },{ icon: <Mail className="w-5 h-5" />, label: "contact@salamtransport.com", href: "mailto:contact@salamtransport.com" }].map((c, i) => <a key={i} href={c.href} className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-shadow"><div className="w-12 h-12 rounded-xl bg-[#c8e526]/10 text-[#2d6a2e] flex items-center justify-center">{c.icon}</div><span className="font-semibold text-[#1a1f16]">{c.label}</span></a>)} </div></div><div className="reveal bg-[#1a1f16] rounded-3xl p-8 md:p-10 text-[#f5f2ec]"><h3 className="font-display text-2xl font-bold mb-6">{lang === "fr" ? "Nos heures d'ouverture" : "Opening hours"}</h3><div className="space-y-4"><div className="flex justify-between border-b border-white/10 pb-3"><span>Lundi - Dimanche</span><span className="text-[#c8e526]">24/7</span></div><div className="flex justify-between border-b border-white/10 pb-3"><span>{lang === "fr" ? "Réservation" : "Booking"}</span><span className="text-[#c8e526]">06:00 - 22:00</span></div><div className="flex justify-between border-b border-white/10 pb-3"><span>WhatsApp</span><span className="text-[#c8e526]">24/7</span></div></div></div></div></section>
  </div>;
}
