import { useState, useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Phone, Menu, X, ChevronDown, ArrowRight, Zap, MapPin, Sparkles } from "lucide-react";

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [isCoryLineOpen, setIsCoryLineOpen] = useState(false);
  const location = useLocation();

  // Eastern business hours status badge state (Mon-Sat 8am - 7pm ET)
  useEffect(() => {
    const checkHours = () => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/New_York",
          weekday: "short",
          hour: "numeric",
          minute: "numeric",
          hour12: false,
        });
        const parts = formatter.formatToParts(now);
        let weekday = "";
        let hour = 0;
        let minute = 0;
        for (const p of parts) {
          if (p.type === "weekday") weekday = p.value;
          if (p.type === "hour") hour = parseInt(p.value, 10);
          if (p.type === "minute") minute = parseInt(p.value, 10);
        }
        const isMonToSat = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].includes(weekday);
        const isOpenWindow =
          (hour > 8 || (hour === 8 && minute >= 0)) &&
          (hour < 19 || (hour === 19 && minute === 0));
        setIsCoryLineOpen(isMonToSat && isOpenWindow);
      } catch {
        const d = new Date();
        const day = d.getDay();
        const h = d.getHours();
        setIsCoryLineOpen(day >= 1 && day <= 6 && h >= 8 && h < 19);
      }
    };

    checkHours();
    const interval = setInterval(checkHours, 60000);
    return () => clearInterval(interval);
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
    setServicesOpen(false);
    setIndustriesOpen(false);
  }, [location.pathname]);

  const phone = "(865) 445-4065";
  const isProductsPage = location.pathname === "/products";
  const phoneHref = isProductsPage ? "tel:+18654454065" : "tel:8654454065";

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground font-sans">
      {/* Top Banner / Announcement */}
      <div className="bg-[#182848] text-white text-xs sm:text-sm py-2 px-4 text-center font-medium flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2">
        {!isProductsPage && (
          <span className="bg-[#DF4601] text-white px-2 py-0.5 rounded text-xs uppercase tracking-wider font-bold whitespace-nowrap shrink-0">
            2027 Tech Stack
          </span>
        )}
        <span className="text-center">Based in Baltimore, MD — Serving Small Businesses Nationwide</span>
        <a
          href={phoneHref}
          className={
            isProductsPage
              ? "inline-flex items-center justify-center gap-1.5 text-white hover:text-[#DF4601] underline underline-offset-2 font-semibold sm:ml-2 whitespace-nowrap min-h-[44px] sm:min-h-0 px-2"
              : "hidden md:inline-flex items-center gap-1 text-[#DF4601] hover:underline font-semibold ml-2 whitespace-nowrap"
          }
        >
          <Phone className="w-3.5 h-3.5" /> {phone}
        </a>
      </div>

      {/* Main Header */}
      <header
        data-webild-section="Header"
        className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-[#182848] flex items-center justify-center text-white shadow-md group-hover:bg-[#DF4601] transition-colors">
                {isProductsPage ? (
                  <span className="text-sm font-extrabold tracking-tight text-white">DS</span>
                ) : (
                  <Sparkles className="w-5 h-5 text-[#DF4601] group-hover:text-white transition-colors" />
                )}
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-[#182848] block leading-none">
                  DigiSuite <span className="text-[#DF4601]">2027</span>
                </span>
                <span className="text-xs text-slate-500 font-medium tracking-wide">
                  Suited for business in 2027.
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link
                to="/"
                className={`text-sm font-semibold transition-colors ${
                  location.pathname === "/" ? "text-[#DF4601]" : "text-slate-700 hover:text-[#DF4601]"
                }`}
              >
                Home
              </Link>

              <Link
                to="/products"
                className={`text-sm font-semibold transition-colors ${
                  location.pathname === "/products" ? "text-[#DF4601]" : "text-slate-700 hover:text-[#DF4601]"
                }`}
              >
                Products
              </Link>

              <Link
                to="/black-friday-stack"
                className={`text-sm font-bold flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-50 text-[#DF4601] border border-orange-200 hover:bg-orange-100 transition-colors ${
                  location.pathname === "/black-friday-stack" ? "ring-2 ring-[#DF4601]" : ""
                }`}
              >
                <Zap className="w-4 h-4 fill-current text-[#DF4601]" />
                Black Friday Stack
              </Link>

              {/* Services Dropdown */}
              <div className="relative group">
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  onMouseEnter={() => setServicesOpen(true)}
                  className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-[#DF4601] py-2"
                >
                  Services <ChevronDown className="w-4 h-4" />
                </button>

                <div
                  onMouseLeave={() => setServicesOpen(false)}
                  className={`absolute top-full left-0 w-80 bg-white rounded-xl shadow-xl border border-slate-200 p-4 transition-all duration-200 ${
                    servicesOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"
                  }`}
                >
                  <div className="text-xs font-bold text-[#182848] uppercase tracking-wider mb-2 px-2">
                    Core Services
                  </div>
                  <div className="space-y-1 mb-3">
                    <Link to="/social-media-marketing" className="block px-2 py-1.5 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#DF4601]">Social Media Marketing</Link>
                    <Link to="/cold-calling" className="block px-2 py-1.5 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#DF4601]">Cold Calling</Link>
                    <Link to="/seo" className="block px-2 py-1.5 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#DF4601]">SEO</Link>
                    <Link to="/website-development" className="block px-2 py-1.5 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#DF4601]">Website Development</Link>
                    <Link to="/ai-implementation" className="block px-2 py-1.5 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#DF4601]">AI Implementation</Link>
                    <Link to="/virtual-professionals" className="block px-2 py-1.5 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#DF4601]">Virtual Professionals</Link>
                  </div>
                  <div className="border-t border-slate-100 pt-2">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 px-2">
                      11 Supporting Services
                    </div>
                    <Link to="/google-business-profile-management" className="block px-2 py-1 text-xs text-slate-600 hover:text-[#DF4601]">Google Business Profile</Link>
                    <Link to="/google-ads-management" className="block px-2 py-1 text-xs text-slate-600 hover:text-[#DF4601]">Google Ads Management</Link>
                    <Link to="/facebook-and-instagram-ads" className="block px-2 py-1 text-xs text-slate-600 hover:text-[#DF4601]">Facebook &amp; Instagram Ads</Link>
                    <Link to="/email-marketing" className="block px-2 py-1 text-xs text-slate-600 hover:text-[#DF4601]">Email Marketing</Link>
                    <Link to="/text-message-marketing" className="block px-2 py-1 text-xs text-slate-600 hover:text-[#DF4601]">Text Message Marketing</Link>
                    <Link to="/blog-and-content-writing" className="block px-2 py-1 text-xs text-slate-600 hover:text-[#DF4601]">Blog &amp; Content Writing</Link>
                    <Link to="/online-stores" className="block px-2 py-1 text-xs text-slate-600 hover:text-[#DF4601]">Online Stores</Link>
                    <Link to="/landing-pages-and-funnels" className="block px-2 py-1 text-xs text-slate-600 hover:text-[#DF4601]">Landing Pages &amp; Funnels</Link>
                    <Link to="/logo-and-branding" className="block px-2 py-1 text-xs text-slate-600 hover:text-[#DF4601]">Logo &amp; Branding</Link>
                    <Link to="/review-management" className="block px-2 py-1 text-xs text-slate-600 hover:text-[#DF4601]">Review Management</Link>
                    <Link to="/booking-and-crm-setup" className="block px-2 py-1 text-xs text-slate-600 hover:text-[#DF4601]">Booking &amp; CRM Setup</Link>
                  </div>
                </div>
              </div>

              {/* Industries Dropdown */}
              <div className="relative group">
                <button
                  onClick={() => setIndustriesOpen(!industriesOpen)}
                  onMouseEnter={() => setIndustriesOpen(true)}
                  className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-[#DF4601] py-2"
                >
                  Who We Serve <ChevronDown className="w-4 h-4" />
                </button>

                <div
                  onMouseLeave={() => setIndustriesOpen(false)}
                  className={`absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-slate-200 p-3 transition-all duration-200 ${
                    industriesOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"
                  }`}
                >
                  <Link to="/for-contractors" className="block px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#DF4601]">For Contractors</Link>
                  <Link to="/for-property-managers" className="block px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#DF4601]">For Property Managers</Link>
                  <Link to="/for-car-dealers" className="block px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#DF4601]">For Car Dealers</Link>
                  <Link to="/for-cleaning-companies" className="block px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#DF4601]">For Cleaning Companies</Link>
                  <Link to="/for-realtors" className="block px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#DF4601]">For Realtors</Link>
                </div>
              </div>

              <Link
                to="/contact"
                className={`text-sm font-semibold transition-colors ${
                  location.pathname === "/contact" ? "text-[#DF4601]" : "text-slate-700 hover:text-[#DF4601]"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Desktop Phone & Main CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={phoneHref}
                className="flex items-center gap-2 text-sm font-bold text-[#182848] hover:text-[#DF4601] transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-[#DF4601]" />
                </div>
                <span>{phone}</span>
              </a>

              <Link
                to="/contact"
                className="btn-primary bg-[#DF4601] hover:bg-[#c33d01] text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition-all duration-200 flex items-center gap-2"
              >
                Message Us to Start
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile Header Right (Phone & Hamburger) */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href={phoneHref}
                aria-label="Call DigiSuite 2027"
                className={
                  isProductsPage
                    ? "min-w-[44px] min-h-[44px] p-2.5 rounded-lg bg-orange-50 text-[#DF4601] border border-orange-200 inline-flex items-center justify-center"
                    : "p-2 rounded-lg bg-orange-50 text-[#DF4601] border border-orange-200"
                }
              >
                <Phone className="w-5 h-5" />
              </a>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={
                  isProductsPage
                    ? "min-w-[44px] min-h-[44px] p-2.5 rounded-lg text-slate-700 hover:bg-slate-100 inline-flex items-center justify-center"
                    : "p-2 rounded-lg text-slate-700 hover:bg-slate-100"
                }
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-4 pb-6 space-y-4 max-h-[85vh] overflow-y-auto shadow-2xl">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase">Call Direct:</span>
              <a href={phoneHref} className="text-sm font-bold text-[#DF4601] flex items-center gap-1 min-h-[44px]">
                <Phone className="w-4 h-4" /> {phone}
              </a>
            </div>

            <Link
              to="/contact"
              className="w-full min-h-[44px] btn-primary bg-[#DF4601] hover:bg-[#c33d01] text-white py-3 rounded-xl font-bold text-center flex items-center justify-center gap-2 shadow-md"
            >
              Message Us to Start
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="space-y-1 pt-2">
              <Link to="/" className="block py-2 text-base font-bold text-[#182848] border-b border-slate-100">
                Home
              </Link>
              <Link to="/products" className="block py-2 text-base font-bold text-[#182848] border-b border-slate-100">
                Products
              </Link>
              <Link to="/black-friday-stack" className="block py-2 text-base font-bold text-[#DF4601] border-b border-slate-100 flex items-center gap-2">
                <Zap className="w-4 h-4 fill-current" /> Black Friday Stack ($748 Total)
              </Link>
            </div>

            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider py-2">
                Core Services
              </div>
              <div className="grid grid-cols-1 gap-1 pl-2">
                <Link to="/social-media-marketing" className="py-1.5 text-sm font-medium text-slate-700">Social Media Marketing</Link>
                <Link to="/cold-calling" className="py-1.5 text-sm font-medium text-slate-700">Cold Calling</Link>
                <Link to="/seo" className="py-1.5 text-sm font-medium text-slate-700">SEO</Link>
                <Link to="/website-development" className="py-1.5 text-sm font-medium text-slate-700">Website Development</Link>
                <Link to="/ai-implementation" className="py-1.5 text-sm font-medium text-slate-700">AI Implementation</Link>
                <Link to="/virtual-professionals" className="py-1.5 text-sm font-medium text-slate-700">Virtual Professionals</Link>
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider py-2">
                Supporting Services
              </div>
              <div className="grid grid-cols-1 gap-1 pl-2">
                <Link to="/google-business-profile-management" className="py-1 text-xs text-slate-600">Google Business Profile</Link>
                <Link to="/google-ads-management" className="py-1 text-xs text-slate-600">Google Ads Management</Link>
                <Link to="/facebook-and-instagram-ads" className="py-1 text-xs text-slate-600">Facebook &amp; Instagram Ads</Link>
                <Link to="/email-marketing" className="py-1 text-xs text-slate-600">Email Marketing</Link>
                <Link to="/text-message-marketing" className="py-1 text-xs text-slate-600">Text Message Marketing</Link>
                <Link to="/blog-and-content-writing" className="py-1 text-xs text-slate-600">Blog &amp; Content Writing</Link>
                <Link to="/online-stores" className="py-1 text-xs text-slate-600">Online Stores</Link>
                <Link to="/landing-pages-and-funnels" className="py-1 text-xs text-slate-600">Landing Pages &amp; Funnels</Link>
                <Link to="/logo-and-branding" className="py-1 text-xs text-slate-600">Logo &amp; Branding</Link>
                <Link to="/review-management" className="py-1 text-xs text-slate-600">Review Management</Link>
                <Link to="/booking-and-crm-setup" className="py-1 text-xs text-slate-600">Booking &amp; CRM Setup</Link>
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider py-2">
                Who We Serve
              </div>
              <div className="grid grid-cols-1 gap-1 pl-2">
                <Link to="/for-contractors" className="py-1.5 text-sm font-medium text-slate-700">For Contractors</Link>
                <Link to="/for-property-managers" className="py-1.5 text-sm font-medium text-slate-700">For Property Managers</Link>
                <Link to="/for-car-dealers" className="py-1.5 text-sm font-medium text-slate-700">For Car Dealers</Link>
                <Link to="/for-cleaning-companies" className="py-1.5 text-sm font-medium text-slate-700">For Cleaning Companies</Link>
                <Link to="/for-realtors" className="py-1.5 text-sm font-medium text-slate-700">For Realtors</Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Page Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Main Footer */}
      <footer data-webild-section="Footer" className="bg-[#0a1220] text-white pt-16 pb-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">

            {/* Brand Column */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#DF4601] flex items-center justify-center text-white shadow-md">
                  {isProductsPage ? (
                    <span className="text-sm font-extrabold tracking-tight text-white">DS</span>
                  ) : (
                    <Sparkles className="w-5 h-5 text-white" />
                  )}
                </div>
                <span className="text-2xl font-bold text-white tracking-tight">
                  DigiSuite <span className="text-[#DF4601]">2027</span>
                </span>
              </div>
              <p className="text-[#DF4601] font-semibold text-base italic">
                Suited for business in 2027.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed max-w-md">
                We empower small businesses nationwide with modern 2027 tech stacks, high-converting digital marketing, and automated customer acquisition systems.
              </p>
              
              {/* Location, Phone, Hours */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <MapPin className="w-4 h-4 text-[#DF4601] shrink-0" />
                  <span>Baltimore, MD — Serving small businesses nationwide</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white font-bold">
                  <Phone className="w-4 h-4 text-[#DF4601] shrink-0" />
                  <a href={phoneHref} className="hover:text-[#DF4601] transition-colors">{phone}</a>
                  <span className="text-slate-400 font-normal text-xs ml-1">(Mon–Sat, 8am–7pm ET)</span>
                </div>
              </div>

              {/* Live Hours Badge (Same as Hero) */}
              <div className="pt-2">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs text-slate-200 font-medium shadow-sm">
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                      isCoryLineOpen
                        ? "bg-[#DF4601] shadow-[0_0_8px_#DF4601] animate-pulse"
                        : "bg-slate-400"
                    }`}
                  />
                  <span>
                    {isCoryLineOpen
                      ? "Cory's line is open now"
                      : "Lines open Mon–Sat, 8am–7pm ET"}
                  </span>
                </div>
              </div>

              <div className="pt-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#DF4601] hover:bg-[#c33d01] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg transition-colors"
                >
                  Message Us to Start
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Core Services */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#DF4601] mb-4">
                Core Services
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><Link to="/social-media-marketing" className="hover:text-white transition-colors">Social Media Marketing</Link></li>
                <li><Link to="/cold-calling" className="hover:text-white transition-colors">Cold Calling</Link></li>
                <li><Link to="/seo" className="hover:text-white transition-colors">SEO</Link></li>
                <li><Link to="/website-development" className="hover:text-white transition-colors">Website Development</Link></li>
                <li><Link to="/ai-implementation" className="hover:text-white transition-colors">AI Implementation</Link></li>
                <li><Link to="/virtual-professionals" className="hover:text-white transition-colors">Virtual Professionals</Link></li>
                <li className="pt-2">
                  <Link to="/black-friday-stack" className="text-[#DF4601] font-bold flex items-center gap-1 hover:underline">
                    <Zap className="w-3.5 h-3.5 fill-current" /> Black Friday Stack
                  </Link>
                </li>
              </ul>
            </div>

            {/* Supporting Services */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#DF4601] mb-4">
                Supporting Services
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li><Link to="/google-business-profile-management" className="hover:text-white transition-colors">Google Business Profile</Link></li>
                <li><Link to="/google-ads-management" className="hover:text-white transition-colors">Google Ads Management</Link></li>
                <li><Link to="/facebook-and-instagram-ads" className="hover:text-white transition-colors">Facebook &amp; Instagram Ads</Link></li>
                <li><Link to="/email-marketing" className="hover:text-white transition-colors">Email Marketing</Link></li>
                <li><Link to="/text-message-marketing" className="hover:text-white transition-colors">Text Message Marketing</Link></li>
                <li><Link to="/blog-and-content-writing" className="hover:text-white transition-colors">Blog &amp; Content Writing</Link></li>
                <li><Link to="/online-stores" className="hover:text-white transition-colors">Online Stores</Link></li>
                <li><Link to="/landing-pages-and-funnels" className="hover:text-white transition-colors">Landing Pages &amp; Funnels</Link></li>
                <li><Link to="/logo-and-branding" className="hover:text-white transition-colors">Logo &amp; Branding</Link></li>
                <li><Link to="/review-management" className="hover:text-white transition-colors">Review Management</Link></li>
                <li><Link to="/booking-and-crm-setup" className="hover:text-white transition-colors">Booking &amp; CRM Setup</Link></li>
              </ul>
            </div>

            {/* Industries / Who We Serve */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#DF4601] mb-4">
                Who We Serve
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><Link to="/for-contractors" className="hover:text-white transition-colors">For Contractors</Link></li>
                <li><Link to="/for-property-managers" className="hover:text-white transition-colors">For Property Managers</Link></li>
                <li><Link to="/for-car-dealers" className="hover:text-white transition-colors">For Car Dealers</Link></li>
                <li><Link to="/for-cleaning-companies" className="hover:text-white transition-colors">For Cleaning Companies</Link></li>
                <li><Link to="/for-realtors" className="hover:text-white transition-colors">For Realtors</Link></li>
              </ul>
              <div className="mt-6 p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <p className="text-xs text-slate-300 font-medium mb-1">Need immediate assistance?</p>
                <a href={phoneHref} className="text-base font-bold text-[#DF4601] flex items-center gap-1.5 hover:underline">
                  <Phone className="w-4 h-4" /> {phone}
                </a>
                <p className="text-[11px] text-slate-400 mt-1 font-medium">Mon–Sat, 8am–7pm ET</p>
              </div>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
            <p>© 2027 DigiSuite 2027. All rights reserved. Baltimore, MD · Serving small businesses nationwide.</p>
            <div className="flex items-center gap-6">
              <Link to="/contact" className="hover:text-white">Contact Us</Link>
              <a href={phoneHref} className="hover:text-white font-bold text-[#DF4601]">Call: {phone}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
