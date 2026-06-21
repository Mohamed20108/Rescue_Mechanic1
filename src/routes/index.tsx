import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone, MapPin, Wrench, Truck, Zap, Battery, Cpu, Gauge, ShieldCheck,
  Moon, Sun, Globe, LogIn, Mail, ChevronRight, X, Send, Sparkles,
} from "lucide-react";

import heroTruck from "@/assets/hero-truck.jpg";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import work4 from "@/assets/work-4.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rescue Mechanic — RM | إنقاذ سيارتك في أي مكان" },
      { name: "description", content: "ورش متنقلة، أوناش، وفنيون خبراء لإصلاح السيارات الكهربائية والهايبرد على الطريق 24/24." },
    ],
  }),
  component: Index,
});

type Lang = "ar" | "en";
type Copy = {
  dir: "rtl" | "ltr";
  nav: { home: string; services: string; works: string; partners: string; contact: string; login: string };
  rescue: string; heroEyebrow: string; heroTitle: string[]; heroSub: string; callNow: string;
  stats: { k: string; v: string }[];
  servicesTitle: string; servicesSub: string;
  services: { i: string; t: string; d: string }[];
  equipmentTitle: string; equipment: string[];
  worksTitle: string; worksSub: string;
  partnersTitle: string; partnersSub: string;
  contactTitle: string; contactSub: string;
  name: string; phone: string; message: string; send: string;
  loginTitle: string; email: string; password: string; signin: string;
  rescueModalTitle: string; rescueModalSub: string;
  locating: string; locatedAt: string; issueLabel: string; issues: string[];
  submitRescue: string; success: string; rights: string;
};

const COPY: Record<Lang, Copy> = {
  ar: {
    dir: "rtl" as const,
    nav: { home: "الرئيسية", services: "الخدمات", works: "أعمالنا", partners: "الشركاء", contact: "تواصل", login: "دخول" },
    rescue: "أنقذني الآن",
    heroEyebrow: "خدمة طوارئ السيارات • 24/24",
    heroTitle: ["نُنقذ سيارتك", "في أي وقت"],
    heroSub: "ورش متنقلة، أوناش، وفنيون خبراء — لإصلاح السيارات الكهربائية والهايبرد بأحدث الأجهزة في مصر.",
    callNow: "اتصل الآن",
    stats: [
      { k: "< 30د", v: "زمن وصول" },
      { k: "+120", v: "إنقاذ شهرياً" },
      { k: "24/24", v: "متاحون دائماً" },
      { k: "+15", v: "شريك نجاح" },
    ],
    servicesTitle: "خدماتنا",
    servicesSub: "كل ما تحتاجه على الطريق وفي المركز",
    services: [
      { i: "wrench", t: "صيانة على الطريق", d: "ورش متنقلة كاملة التجهيز تصلك في أقل من 30 دقيقة." },
      { i: "truck", t: "أوناش وسحب", d: "نقل آمن لسيارتك إلى أقرب مركز خدمة معتمد." },
      { i: "zap", t: "سيارات كهربائية", d: "تشخيص وإصلاح أنظمة EV عالية الجهد بأمان كامل." },
      { i: "battery", t: "هايبرد", d: "صيانة متخصصة لبطاريات ومحركات الهايبرد." },
      { i: "cpu", t: "تشخيص متقدم", d: "أجهزة Autel MaxiSYS وADAS لمعايرة دقيقة." },
      { i: "gauge", t: "فحص الإطارات", d: "TreadReader™ لقياس الإطارات بدقة الميكرون." },
    ],
    equipmentTitle: "أجهزة لا تجدها إلا عندنا",
    equipment: [
      "TreadReader™ HandHeld Scanner",
      "Autel MaxiSYS ADAS MA600",
      "Milwaukee M12 FUEL™ Digital Torque Wrench",
      "FLEXX Mobile Battery DC Charger",
    ],
    worksTitle: "معرض أعمالنا",
    worksSub: "لقطات من ميدان الإنقاذ",
    partnersTitle: "شركاء النجاح",
    partnersSub: "نفخر بثقة كبرى التوكيلات والشركات",
    contactTitle: "تواصل معنا",
    contactSub: "متاحون 24/24 — أرسل لنا وسنرد فوراً",
    name: "الاسم",
    phone: "رقم الهاتف",
    message: "اكتب رسالتك",
    send: "إرسال",
    loginTitle: "تسجيل الدخول",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    signin: "دخول",
    rescueModalTitle: "طلب إنقاذ فوري",
    rescueModalSub: "املأ البيانات وسيتحرك أقرب فني فوراً",
    locating: "جاري تحديد موقعك...",
    locatedAt: "تم تحديد الموقع",
    issueLabel: "حدد العطل",
    issues: ["بطارية فاضية", "بنشر", "تعطل المحرك", "حادث / سحب", "كهرباء/هايبرد", "أخرى"],
    submitRescue: "أرسل فريق الإنقاذ",
    success: "تم إرسال طلبك! الفني في الطريق إليك 🚐",
    rights: "© 2026 Rescue Mechanic. جميع الحقوق محفوظة.",
  },
  en: {
    dir: "ltr" as const,
    nav: { home: "Home", services: "Services", works: "Works", partners: "Partners", contact: "Contact", login: "Login" },
    rescue: "Rescue Me Now",
    heroEyebrow: "Roadside Emergency • 24/24",
    heroTitle: ["We rescue your car", "anytime,"],
    heroSub: "Mobile workshops, tow trucks & expert technicians — repairing EV & Hybrid cars with the most advanced tools in Egypt.",
    callNow: "Call Now",
    stats: [
      { k: "< 30m", v: "Avg arrival" },
      { k: "1,20+", v: "Monthly rescues" },
      { k: "24/24", v: "Always on" },
      { k: "15+", v: "Partners" },
    ],
    servicesTitle: "Our Services",
    servicesSub: "Everything you need on the road and in the center",
    services: [
      { i: "wrench", t: "Roadside Repair", d: "Fully equipped mobile workshops reaching you in under 30 minutes." },
      { i: "truck", t: "Towing", d: "Safe transport to the nearest authorized service center." },
      { i: "zap", t: "Electric Vehicles", d: "Safe high-voltage EV diagnostics and repair." },
      { i: "battery", t: "Hybrid", d: "Specialized service for hybrid batteries and drivetrains." },
      { i: "cpu", t: "Advanced Diagnostics", d: "Autel MaxiSYS & ADAS for precision calibration." },
      { i: "gauge", t: "Tire Inspection", d: "TreadReader™ for micron-level tire measurement." },
    ],
    equipmentTitle: "Equipment you'll only find with us",
    equipment: [
      "TreadReader™ HandHeld Scanner",
      "Autel MaxiSYS ADAS MA600",
      "Milwaukee M12 FUEL™ Digital Torque Wrench",
      "FLEXX Mobile Battery DC Charger",
    ],
    worksTitle: "Recent Works",
    worksSub: "Snapshots from the rescue field",
    partnersTitle: "Our Partners",
    partnersSub: "Trusted by leading dealerships and fleets",
    contactTitle: "Contact Us",
    contactSub: "Available 24/24 — drop us a line, we reply fast",
    name: "Name",
    phone: "Phone number",
    message: "Your message",
    send: "Send",
    loginTitle: "Sign In",
    email: "Email",
    password: "Password",
    signin: "Sign In",
    rescueModalTitle: "Instant Rescue Request",
    rescueModalSub: "Fill the form — the nearest technician moves immediately",
    locating: "Locating you...",
    locatedAt: "Location captured",
    issueLabel: "Select the issue",
    issues: ["Dead battery", "Flat tire", "Engine failure", "Accident / Tow", "EV / Hybrid", "Other"],
    submitRescue: "Dispatch Rescue Team",
    success: "Request sent! Technician is on the way 🚐",
    rights: "© 2026 Rescue Mechanic. All rights reserved.",
  },
};

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  wrench: Wrench, truck: Truck, zap: Zap, battery: Battery, cpu: Cpu, gauge: Gauge,
};

const PARTNERS = ["Toyota", "BMW", "Mercedes", "Tesla", "Hyundai", "Audi", "Nissan", "Porsche"];

function Logo({ size = 48 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="relative flex items-center justify-center rounded-xl bg-gradient-hero font-black text-primary-foreground shadow-elevated"
        style={{ width: size, height: size, fontSize: size * 0.42 }}
      >
        RM
      </div>
      <motion.svg
        width={size * 0.75} height={size * 0.75} viewBox="0 0 24 24" fill="none"
        animate={{ rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        className="text-primary"
      >
        <path fill="currentColor" d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z"/>
        <path fill="currentColor" d="m21 12.7-.9-.4a8.1 8.1 0 0 0-.4-1l.5-.9a.6.6 0 0 0-.1-.7l-1.3-1.3a.6.6 0 0 0-.7-.1l-.9.5-1-.4-.4-.9a.6.6 0 0 0-.6-.4h-1.8a.6.6 0 0 0-.6.4l-.4.9-1 .4-.9-.5a.6.6 0 0 0-.7.1L8 9.7a.6.6 0 0 0-.1.7l.5.9-.4 1-.9.4a.6.6 0 0 0-.4.6v1.8c0 .3.2.5.4.6l.9.4.4 1-.5.9c-.1.2-.1.5.1.7l1.3 1.3c.2.2.5.2.7.1l.9-.5 1 .4.4.9c.1.2.3.4.6.4h1.8c.3 0 .5-.2.6-.4l.4-.9 1-.4.9.5c.2.1.5.1.7-.1l1.3-1.3c.2-.2.2-.5.1-.7l-.5-.9.4-1 .9-.4c.2-.1.4-.3.4-.6v-1.8c0-.3-.2-.5-.4-.6Z" opacity=".25"/>
      </motion.svg>
    </div>
  );
}

function Index() {
  const [lang, setLang] = useState<Lang>("ar");
  const [dark, setDark] = useState(true);
  const [rescueOpen, setRescueOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [dark, lang, t.dir]);

  const works = useMemo(() => [work1, work2, work3, work4, work1, work2], []);

  return (
    <div className="min-h-screen bg-background text-foreground" dir={t.dir}>
      {/* NAV */}
      <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-1">
            <Logo size={40} />
          </a>
          <ul className="hidden md:flex items-center gap-7 text-sm font-semibold">
            {(["home","services","works","partners","contact"] as const).map(k => (
              <li key={k}><a href={`#${k}`} className="hover:text-primary transition-colors">{t.nav[k]}</a></li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(lang === "ar" ? "en" : "ar")} className="h-9 px-3 rounded-lg border border-border bg-card hover:border-primary text-xs font-bold flex items-center gap-1.5 transition-colors">
              <Globe className="size-3.5" /> {lang === "ar" ? "EN" : "ع"}
            </button>
            <button onClick={() => setDark(!dark)} aria-label="theme" className="h-9 w-9 rounded-lg border border-border bg-card hover:border-primary flex items-center justify-center transition-colors">
              {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
            <button onClick={() => setLoginOpen(true)} className="hidden sm:flex h-9 px-3 rounded-lg border border-border bg-card hover:border-primary text-xs font-bold items-center gap-1.5 transition-colors">
              <LogIn className="size-3.5" /> {t.nav.login}
            </button>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="relative pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div style={{ background: "var(--gradient-radial)" }} className="absolute inset-0 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-bold mb-6">
              <span className="relative flex h-2 w-2"><span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75"/><span className="rounded-full h-2 w-2 bg-primary"/></span>
              {t.heroEyebrow}
            </motion.div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight">
              {t.heroTitle.map((line, i) => (
                <motion.span key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: i * 0.12 }} className="block">
                  {i === 1 ? <span className="text-gradient">{line}</span> : line}
                </motion.span>
              ))}
            </h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-6 text-lg text-muted-foreground max-w-xl">
              {t.heroSub}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setRescueOpen(true)}
                className="group relative h-14 px-8 rounded-2xl bg-gradient-hero text-primary-foreground font-black text-base flex items-center gap-3 animate-pulse-ring hover:scale-105 transition-transform shadow-elevated"
              >
                <Sparkles className="size-5" />
                {t.rescue}
                <ChevronRight className="size-5 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
              </button>
              <a href="tel:+201000000000" className="h-14 px-6 rounded-2xl border-2 border-border hover:border-primary font-bold flex items-center gap-2 transition-colors">
                <Phone className="size-4" /> {t.callNow}
              </a>
            </motion.div>
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {t.stats.map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + i * 0.08 }}>
                  <div className="text-2xl sm:text-3xl font-black text-gradient">{s.k}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.v}</div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative">
            <div className="absolute -inset-4 bg-gradient-hero opacity-40 blur-3xl rounded-3xl" />
            <div className="relative rounded-3xl overflow-hidden border border-border shadow-elevated">
              <img src={heroTruck} alt="Rescue truck" width={1920} height={1080} className="w-full h-auto" />
              {/* animated road */}
              <svg className="absolute bottom-4 left-4 right-4 h-3" viewBox="0 0 400 12" preserveAspectRatio="none">
                <line x1="0" y1="6" x2="400" y2="6" stroke="oklch(0.85 0.18 90)" strokeWidth="3" strokeDasharray="20 14" className="animate-road" />
              </svg>
            </div>
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-6 left-6 rtl:left-auto rtl:right-6 bg-card border border-border rounded-2xl p-4 shadow-elevated flex items-center gap-3">
              <div className="size-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center"><ShieldCheck className="size-5" /></div>
              <div>
                <div className="text-sm font-bold">{lang === "ar" ? "ضمان معتمد" : "Certified"}</div>
                <div className="text-xs text-muted-foreground">ISO 9001</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader eyebrow="01" title={t.servicesTitle} sub={t.servicesSub} />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.services.map((s, i) => {
              const Icon = ICONS[s.i];
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5, delay: i * 0.06 }}
                  whileHover={{ y: -6 }}
                  className="group relative p-7 rounded-2xl bg-card border border-border hover:border-primary/60 transition-colors overflow-hidden">
                  <div className="absolute -right-10 -top-10 size-40 bg-primary/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="size-12 rounded-xl bg-gradient-hero text-primary-foreground flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{s.t}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.d}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Equipment strip */}
          <div className="mt-16 rounded-3xl p-8 sm:p-10 bg-gradient-hero text-primary-foreground shadow-elevated">
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="size-5" />
              <h3 className="text-2xl font-black">{t.equipmentTitle}</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {t.equipment.map((e, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-black/15 backdrop-blur">
                  <div className="size-2 rounded-full bg-primary-foreground" />
                  <span className="font-bold text-sm sm:text-base">{e}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WORKS */}
      <section id="works" className="py-24 bg-muted/30 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader eyebrow="02" title={t.worksTitle} sub={t.worksSub} />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {works.map((src, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className={`group relative rounded-2xl overflow-hidden border border-border ${i === 0 ? "sm:col-span-2 sm:row-span-2" : ""}`}>
                <img src={src} alt={`Work ${i + 1}`} loading="lazy" className="w-full h-full object-cover aspect-[4/3] group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5">
                  <span className="text-white font-bold">#RM{(i + 1).toString().padStart(3, "0")}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section id="partners" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader eyebrow="03" title={t.partnersTitle} sub={t.partnersSub} />
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {PARTNERS.map((p, i) => (
              <motion.div key={p} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="h-24 rounded-2xl border border-border bg-card flex items-center justify-center font-black text-xl tracking-wider text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                {p}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 bg-muted/30 border-t border-border">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeader eyebrow="04" title={t.contactTitle} sub={t.contactSub} />
          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <div className="space-y-5">
              <ContactRow icon={Phone} label={lang === "ar" ? "اتصل بنا" : "Call us"} value="+20 114 015 2366" />
              <ContactRow icon={Mail} label="Email" value="help@rescuemechanic.com" />
              <ContactRow icon={MapPin} label={lang === "ar" ? "المركز" : "HQ"} value={lang === "ar" ? "الجيزة، مصر" : "Giza, Egypt"} />
              <div className="p-6 rounded-2xl bg-card border border-border">
                <div className="text-xs text-muted-foreground mb-1">{lang === "ar" ? "متاحون" : "Available"}</div>
                <div className="text-2xl font-black text-gradient">24 / 7</div>
              </div>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); alert(t.success); }} className="space-y-4 p-6 rounded-2xl bg-card border border-border">
              <Input label={t.name} />
              <Input label={t.phone} type="tel" />
              <div>
                <label className="block text-xs font-bold mb-1.5">{t.message}</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-background border border-input focus:border-primary outline-none transition-colors resize-none" />
              </div>
              <button className="w-full h-12 rounded-xl bg-gradient-hero text-primary-foreground font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                <Send className="size-4" /> {t.send}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo size={36} />
          <p className="text-xs text-muted-foreground">{t.rights}</p>
        </div>
      </footer>

      {/* Floating rescue button */}
      <button onClick={() => setRescueOpen(true)} className="fixed bottom-6 right-6 rtl:right-auto rtl:left-6 z-30 h-14 w-14 sm:h-auto sm:w-auto sm:px-5 sm:py-3 rounded-full bg-gradient-hero text-primary-foreground font-bold shadow-elevated animate-pulse-ring flex items-center gap-2">
        <Sparkles className="size-5 sm:size-4" />
        <span className="hidden sm:inline">{t.rescue}</span>
      </button>

      {/* Modals */}
      <AnimatePresence>
        {rescueOpen && <RescueModal t={t} lang={lang} onClose={() => setRescueOpen(false)} />}
        {loginOpen && <LoginModal t={t} onClose={() => setLoginOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}

function SectionHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub: string }) {
  return (
    <div className="max-w-2xl">
      <div className="text-xs font-black text-primary tracking-widest mb-3">// {eyebrow}</div>
      <h2 className="text-4xl sm:text-5xl font-black tracking-tight">{title}</h2>
      <p className="mt-3 text-muted-foreground">{sub}</p>
    </div>
  );
}

function ContactRow({ icon: Icon, label, value }: { icon: React.ComponentType<{className?:string}>; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 p-5 rounded-2xl bg-card border border-border">
      <div className="size-12 rounded-xl bg-primary/15 text-primary flex items-center justify-center"><Icon className="size-5" /></div>
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="font-bold">{value}</div>
      </div>
    </div>
  );
}

function Input({ label, type = "text" }: { label: string; type?: string }) {
  return (
    <div>
      <label className="block text-xs font-bold mb-1.5">{label}</label>
      <input type={type} className="w-full h-12 px-4 rounded-xl bg-background border border-input focus:border-primary outline-none transition-colors" />
    </div>
  );
}

function Modal({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose} className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
      <motion.div initial={{ y: 40, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 40, opacity: 0 }}
        onClick={(e) => e.stopPropagation()} className="relative w-full max-w-md bg-card border border-border rounded-3xl shadow-elevated overflow-hidden">
        <button onClick={onClose} className="absolute top-4 right-4 rtl:right-auto rtl:left-4 z-10 size-9 rounded-full bg-muted hover:bg-border flex items-center justify-center"><X className="size-4" /></button>
        {children}
      </motion.div>
    </motion.div>
  );
}

function RescueModal({ t, lang, onClose }: { t: Copy; lang: Lang; onClose: () => void }) {
  const [coords, setCoords] = useState<string | null>(null);
  const [issue, setIssue] = useState(t.issues[0]);
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (p) => setCoords(`${p.coords.latitude.toFixed(4)}, ${p.coords.longitude.toFixed(4)}`),
      () => setCoords(lang === "ar" ? "الجيزة، مصر" : "Cairo, Egypt"),
      { timeout: 5000 }
    );
  }, [lang]);

  return (
    <Modal onClose={onClose}>
      <div className="h-2 bg-gradient-hero" />
      <div className="p-6 sm:p-8">
        {sent ? (
          <div className="text-center py-8">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}
              className="mx-auto size-20 rounded-full bg-gradient-hero flex items-center justify-center mb-5">
              <Truck className="size-10 text-primary-foreground" />
            </motion.div>
            <h3 className="text-2xl font-black mb-2">{t.success}</h3>
            <p className="text-sm text-muted-foreground">ETA: ~ 28 min</p>
          </div>
        ) : (
          <>
            <h3 className="text-2xl font-black">{t.rescueModalTitle}</h3>
            <p className="text-sm text-muted-foreground mt-1">{t.rescueModalSub}</p>
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-6 space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted">
                <MapPin className="size-5 text-primary" />
                <div className="text-sm">
                  <div className="text-xs text-muted-foreground">{coords ? t.locatedAt : t.locating}</div>
                  <div className="font-bold">{coords || "..."}</div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1.5">{t.phone}</label>
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" placeholder="+20 ..." className="w-full h-12 px-4 rounded-xl bg-background border border-input focus:border-primary outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold mb-2">{t.issueLabel}</label>
                <div className="grid grid-cols-2 gap-2">
                  {t.issues.map((iss) => (
                    <button type="button" key={iss} onClick={() => setIssue(iss)}
                      className={`px-3 py-2.5 rounded-xl border text-sm font-bold transition-colors ${issue === iss ? "border-primary bg-primary/10 text-primary" : "border-border bg-background hover:border-primary/50"}`}>
                      {iss}
                    </button>
                  ))}
                </div>
              </div>
              <button className="w-full h-13 py-3.5 rounded-xl bg-gradient-hero text-primary-foreground font-black text-base flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform">
                <Sparkles className="size-4" /> {t.submitRescue}
              </button>
            </form>
          </>
        )}
      </div>
    </Modal>
  );
}

function LoginModal({ t, onClose }: { t: Copy; onClose: () => void }) {
  return (
    <Modal onClose={onClose}>
      <div className="p-8">
        <div className="flex justify-center mb-6"><Logo size={56} /></div>
        <h3 className="text-2xl font-black text-center">{t.loginTitle}</h3>
        <form onSubmit={(e) => { e.preventDefault(); onClose(); }} className="mt-6 space-y-4">
          <Input label={t.email} type="email" />
          <Input label={t.password} type="password" />
          <button className="w-full h-12 rounded-xl bg-gradient-hero text-primary-foreground font-bold">{t.signin}</button>
        </form>
      </div>
    </Modal>
  );
}
