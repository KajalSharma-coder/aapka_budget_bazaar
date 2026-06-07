import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  BadgePercent,
  Clock,
  Headphones,
  HeartHandshake,
  Home,
  Mail,
  MapPin,
  Menu,
  PackageCheck,
  Phone,
  ShieldCheck,
  ShoppingBasket,
  Sparkles,
  Star,
  Truck,
  Wallet,
  X,
} from "lucide-react";
import "./styles.css";

const phoneNumber = "+91 99718 07031";
const phoneHref = phoneNumber.replace(/\s+/g, "");
const whatsappNumber = "919971807031";
const whatsappMessage = encodeURIComponent(
  "Hello Aapka Budget Bazaar,\nI would like to place an order.",
);
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=123+Main+Market+Road+Delhi+India";

function trackEvent(name, metaEvent = "Contact") {
  if (window.fbq) {
    window.fbq("track", metaEvent);
  }
  if (window.gtag) {
    window.gtag("event", name);
  }
}

const categories = [
  {
    name: "Fruits",
    text: "Seasonal apples, bananas, berries and fresh-cut packs.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIguRwNvGFvWEwTWcwmp1BepLcMKHDQtoRff2DqVbHWA&s=100",
  },
  {
    name: "Vegetables",
    text: "Leafy greens, daily staples and farm-fresh vegetables.",
    image:
      "https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?auto=format&fit=crop&w=600&q=75",
  },
  {
    name: "Grocery Items",
    text: "Rice, pulses, flour, oils, spices and kitchen basics.",
    image:
      "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=600&q=75",
  },
  {
    name: "Dairy Products",
    text: "Milk, curd, paneer, cheese, butter and breakfast needs.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWeKeLR4Z-vCiZWamq7tSsN8cTqm8mHfQekDfcRuoiFA&s=10",
  },
  {
    name: "Snacks",
    text: "Chips, namkeen, biscuits, chocolates and family treats.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQQGYS8wzHBNDCqmHsSuzcSPmNIlEqY9kQ9kfQw5Ml_Q&s=100",
  },
  {
    name: "Beverages",
    text: "Tea, coffee, juices, soft drinks and hydration picks.",
    image:
      "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=75",
  },
  {
    name: "Personal Care",
    text: "Soap, shampoo, oral care and everyday wellness products.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlYF9hhwgg_gP7re_KDRxXc88FeB5oPYaEK6k-N5OrHQ&s=100",
  },
  {
    name: "Household Essentials",
    text: "Cleaning supplies, detergents, tissues and home basics.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7zAeVHR4DyPPPWUUQowKKEpVUl3xHtugz5xmxh7aKjg&s=100",
  },
];

const offers = [
  [
    "20% Off",
    "Fresh Fruits",
    "Daily handpicked produce at sweeter prices.",
    "Today only",
  ],
  [
    "Buy 2 Get 1",
    "Snacks",
    "Stock up on family favorites and party bites.",
    "Limited stock",
  ],
  [
    "Weekend Deal",
    "Full Basket",
    "Save more on monthly grocery shopping.",
    "Sat-Sun",
  ],
  [
    "Dairy Saver",
    "Milk & Paneer",
    "Fresh dairy discounts for daily breakfast.",
    "Fresh batch",
  ],
  [
    "Monthly Save",
    "Essentials",
    "Bulk offers on rice, oils, pulses and flour.",
    "Best value",
  ],
];

const reviews = [
  ["Priya Sharma", "Excellent quality products and quick delivery."],
  ["Rahul Mehta", "Best grocery store in the area."],
  ["Anita Verma", "Affordable prices and fresh vegetables every time."],
];

const benefits = [
  [
    Sparkles,
    "Fresh Products",
    "Daily stock checks keep produce crisp and reliable.",
  ],
  [
    Wallet,
    "Affordable Prices",
    "Competitive rates across groceries and essentials.",
  ],
  [Truck, "Fast Delivery", "Same day local delivery for WhatsApp orders."],
  [
    ShieldCheck,
    "Secure Payments",
    "Cash, UPI and trusted payment options available.",
  ],
  [
    HeartHandshake,
    "Trusted by Families",
    "A dependable local store for everyday needs.",
  ],
  [
    Headphones,
    "Excellent Support",
    "Friendly help for orders, availability and returns.",
  ],
];

const heroSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1800&q=82",
    alt: "Elegant supermarket aisle with fresh fruits, vegetables and grocery essentials",
  },
  {
    image:
      "https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=1800&q=82",
    alt: "Fresh fruits and vegetables arranged beautifully for grocery shopping",
  },
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFqYhQez8fQ4WjS_TVKrBPdLVBJH6FhIAy36YY2Ivf3g&s=100",
    alt: "Premium grocery basket with dairy, bread and fresh produce",
  },
];

function ButtonLink({
  href,
  children,
  variant = "primary",
  onClick,
  icon: Icon,
}) {
  const classes =
    variant === "secondary"
      ? "border border-grocery-green bg-white text-grocery-green hover:bg-grocery-leaf"
      : "bg-grocery-green text-white shadow-lift hover:bg-green-700";

  return (
    <a
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition ${classes}`}
      href={href}
      onClick={onClick}
    >
      {Icon ? <Icon aria-hidden="true" size={18} /> : null}
      {children}
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = ["Home", "About", "Categories", "Offers", "Reviews", "Contact"];

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <a
          href="#home"
          className="flex items-center gap-2 font-display text-xl font-extrabold text-grocery-ink"
        >
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-grocery-green text-white">
            <ShoppingBasket aria-hidden="true" size={22} />
          </span>
          Aapka Budget Bazaar
        </a>
        <button
          className="rounded-lg border border-gray-200 p-2 md:hidden"
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link}
              className="text-sm font-semibold text-gray-700 hover:text-grocery-green"
              href={`#${link.toLowerCase()}`}
            >
              {link}
            </a>
          ))}
          <ButtonLink
            href={whatsappUrl}
            icon={ShoppingBasket}
            onClick={() => trackEvent("whatsapp_click")}
          >
            Order Now
          </ButtonLink>
        </div>
      </nav>
      {open ? (
        <div className="border-t border-gray-100 bg-white px-4 pb-4 md:hidden">
          {links.map((link) => (
            <a
              key={link}
              className="block py-3 text-sm font-semibold text-gray-700"
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const badges = [
    [Truck, "Same Day Delivery"],
    [PackageCheck, "Fresh Products"],
    [BadgePercent, "Best Prices"],
    [ShieldCheck, "Trusted Store"],
  ];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-grocery-ink text-white"
    >
      {heroSlides.map((slide, index) => (
        <img
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${activeSlide === index ? "opacity-45" : "opacity-0"}`}
          src={slide.image}
          alt={slide.alt}
          fetchPriority={index === 0 ? "high" : "auto"}
          loading={index === 0 ? "eager" : "lazy"}
          key={slide.image}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-grocery-ink via-grocery-ink/80 to-grocery-ink/25" />
      <div
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2"
        aria-label="Hero image carousel"
      >
        {heroSlides.map((slide, index) => (
          <button
            className={`h-2.5 rounded-full transition-all ${activeSlide === index ? "w-8 bg-white" : "w-2.5 bg-white/45 hover:bg-white/75"}`}
            type="button"
            aria-label={`Show slide ${index + 1}`}
            aria-current={activeSlide === index}
            onClick={() => setActiveSlide(index)}
            key={slide.image}
          />
        ))}
      </div>
      <div className="relative mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl content-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl animate-fade-in">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold backdrop-blur">
            <ShoppingBasket size={18} aria-hidden="true" />
            Aapka Budget Bazaar
          </div>
          <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Fresh Groceries Delivered to Your Doorstep
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-gray-100">
            Quality Products, Affordable Prices & Daily Discounts
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={whatsappUrl}
              icon={ShoppingBasket}
              onClick={() => trackEvent("whatsapp_click")}
            >
              Shop on WhatsApp
            </ButtonLink>
            <ButtonLink
              href={`tel:${phoneHref}`}
              icon={Phone}
              variant="secondary"
              onClick={() => trackEvent("call_click")}
            >
              Call Now
            </ButtonLink>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {badges.map(([Icon, label]) => (
              <div
                key={label}
                className="rounded-lg bg-white/12 p-3 text-sm font-bold backdrop-blur"
              >
                <Icon
                  className="mb-2 text-orange-300"
                  size={20}
                  aria-hidden="true"
                />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="text-sm font-extrabold uppercase tracking-wide text-grocery-orange">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-display text-3xl font-extrabold text-grocery-ink sm:text-4xl">
        {title}
      </h2>
      {text ? <p className="mt-3 text-gray-600">{text}</p> : null}
    </div>
  );
}

function About() {
  const highlights = [
    "Fresh Daily Stock",
    "Competitive Pricing",
    "Friendly Service",
    "Home Delivery Available",
  ];
  return (
    <section id="about" className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-wide text-grocery-orange">
            About Us
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-grocery-ink sm:text-4xl">
            About Aapka Budget Bazaar
          </h2>
          <p className="mt-5 leading-8 text-gray-600">
            Aapka Budget Bazaar is your neighborhood supermarket for fresh and
            quality products, affordable pricing and dependable customer
            service. With years of local retail experience, we help families
            shop faster, save more and receive daily essentials at home.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-4">
            {[
              ["8+", "Years of Experience"],
              ["5000+", "Products Available"],
              ["98%", "Customer Satisfaction"],
              ["7 Days", "Local Community Service"],
            ].map(([value, label]) => (
              <div
                className="rounded-lg border border-gray-100 bg-gray-50 p-4"
                key={label}
              >
                <div className="font-display text-2xl font-extrabold text-grocery-green">
                  {value}
                </div>
                <div className="mt-1 text-sm font-semibold text-gray-600">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid content-center gap-3">
          {highlights.map((item) => (
            <div
              className="flex items-center gap-3 rounded-lg border border-green-100 bg-grocery-leaf p-4 font-bold text-grocery-ink shadow-sm"
              key={item}
            >
              <PackageCheck className="text-grocery-green" aria-hidden="true" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section id="categories" className="bg-gray-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Shop Categories"
          title="Everything Your Home Needs"
          text="Browse daily staples, fresh products and household essentials, then place your order directly on WhatsApp."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <article
              className="group overflow-hidden rounded-lg bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lift"
              key={category.name}
            >
              <img
                className="h-40 w-full object-cover transition duration-500 group-hover:scale-105"
                src={category.image}
                alt={`${category.name} category`}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src =
                    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=75";
                }}
              />
              <div className="p-5">
                <h3 className="font-display text-xl font-bold text-grocery-ink">
                  {category.name}
                </h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-gray-600">
                  {category.text}
                </p>
                <a
                  className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-grocery-green"
                  href={whatsappUrl}
                  onClick={() => trackEvent("category_click")}
                >
                  Shop via WhatsApp <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Offers() {
  return (
    <section id="offers" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Offers & Discounts"
          title="Fresh Deals Updated Daily"
          text="Bright basket-saving promotions for weekly and monthly shoppers."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {offers.map(([tag, title, text, time]) => (
            <a
              className="rounded-lg border border-orange-100 bg-gradient-to-br from-orange-50 to-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-lift"
              href={whatsappUrl}
              key={title}
              onClick={() => trackEvent("offer_click", "Contact")}
            >
              <span className="inline-flex rounded-full bg-grocery-orange px-3 py-1 text-xs font-extrabold uppercase text-white">
                {tag}
              </span>
              <h3 className="mt-5 font-display text-xl font-extrabold text-grocery-ink">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
              <div className="mt-5 flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-bold text-grocery-orange">
                <Clock size={16} aria-hidden="true" />
                {time}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="bg-grocery-ink py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Trusted Grocery Shopping Made Simple"
          text="Reliable products, prompt service and clear prices from a store built for everyday families."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(([Icon, title, text]) => (
            <div
              className="rounded-lg border border-white/10 bg-white/8 p-6 backdrop-blur transition hover:bg-white/12"
              key={title}
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-lg bg-grocery-orange text-white">
                <Icon aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-200">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="bg-gray-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="Families Love Shopping Here"
        />
        <div className="reviews-scroll flex snap-x gap-5 overflow-x-auto pb-4">
          {reviews.map(([name, review]) => (
            <article
              className="min-w-[290px] snap-center rounded-lg bg-white p-6 shadow-card sm:min-w-[360px]"
              key={name}
            >
              <div
                className="flex text-grocery-orange"
                aria-label="5 star rating"
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    fill="currentColor"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-4 text-lg font-semibold leading-8 text-grocery-ink">
                "{review}"
              </p>
              <p className="mt-5 font-bold text-grocery-green">{name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StoreInfo() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-wide text-grocery-orange">
            Store Information
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-grocery-ink">
            Visit Aapka Budget Bazaar
          </h2>
          <div className="mt-7 space-y-4">
            {[
              [Home, "Store Name", "Aapka Budget Bazaar"],
              [MapPin, "Address", "123 Main Market Road, Delhi, India"],
              [Phone, "Phone Number", phoneNumber],
              [Mail, "Email", "support@grocerymart.com"],
              [Clock, "Store Hours", "Monday - Sunday, 8:00 AM - 10:00 PM"],
            ].map(([Icon, label, value]) => (
              <div
                className="flex gap-4 rounded-lg border border-gray-100 bg-gray-50 p-4"
                key={label}
              >
                <Icon
                  className="shrink-0 text-grocery-green"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold text-gray-500">{label}</p>
                  <p className="mt-1 font-semibold text-grocery-ink">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div
          id="map"
          className="overflow-hidden rounded-lg border border-gray-100 shadow-card"
        >
          <iframe
            title="Aapka Budget Bazaar location map"
            className="h-[360px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=123%20Main%20Market%20Road%20Delhi%20India&output=embed"
          />
          <div className="flex flex-col gap-3 bg-white p-4 sm:flex-row">
            <ButtonLink
              href={mapsUrl}
              icon={MapPin}
              onClick={() => window.gtag?.("event", "directions_click")}
            >
              Directions Button
            </ButtonLink>
            <ButtonLink
              href={mapsUrl}
              icon={ArrowRight}
              variant="secondary"
              onClick={() => window.gtag?.("event", "maps_open")}
            >
              Open in Google Maps
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const message = useMemo(() => {
    return encodeURIComponent(
      "Hello Aapka Budget Bazaar,\nI submitted the website form and would like a callback.",
    );
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    trackEvent("form_submit", "Lead");
    setSent(true);
  }

  return (
    <section id="contact" className="bg-gray-50 py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-wide text-grocery-orange">
            Contact
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-grocery-ink">
            Request Callback
          </h2>
          <p className="mt-4 leading-8 text-gray-600">
            Share your details and our team will help with product availability,
            bulk orders, home delivery and current offers.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={`https://wa.me/${whatsappNumber}?text=${message}`}
              icon={ShoppingBasket}
              onClick={() => trackEvent("whatsapp_click")}
            >
              WhatsApp Us
            </ButtonLink>
            <ButtonLink
              href={`tel:${phoneHref}`}
              icon={Phone}
              variant="secondary"
              onClick={() => trackEvent("call_click")}
            >
              Call Now
            </ButtonLink>
          </div>
        </div>
        <form
          className="rounded-lg bg-white p-5 shadow-card sm:p-7"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-bold text-grocery-ink">
              Name
              <input
                className="mt-2 w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-grocery-green focus:ring-4 focus:ring-green-100"
                name="name"
                required
                type="text"
                autoComplete="name"
              />
            </label>
            <label className="block text-sm font-bold text-grocery-ink">
              Phone Number
              <input
                className="mt-2 w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-grocery-green focus:ring-4 focus:ring-green-100"
                name="phone"
                required
                type="tel"
                autoComplete="tel"
              />
            </label>
            <label className="block text-sm font-bold text-grocery-ink sm:col-span-2">
              Email
              <input
                className="mt-2 w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-grocery-green focus:ring-4 focus:ring-green-100"
                name="email"
                type="email"
                autoComplete="email"
              />
            </label>
            <label className="block text-sm font-bold text-grocery-ink sm:col-span-2">
              Message
              <textarea
                className="mt-2 min-h-32 w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-grocery-green focus:ring-4 focus:ring-green-100"
                name="message"
                required
              />
            </label>
          </div>
          <button
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-grocery-orange px-5 py-3 text-sm font-extrabold text-white transition hover:bg-orange-600 sm:w-auto"
            type="submit"
          >
            Request Callback <ArrowRight size={18} aria-hidden="true" />
          </button>
          {sent ? (
            <p className="mt-4 rounded-lg bg-grocery-leaf p-3 text-sm font-bold text-grocery-green">
              Thank you. Your callback request has been captured.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}

function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3">
      <a
        className="grid h-14 w-14 place-items-center rounded-full bg-grocery-green text-white shadow-lift transition hover:scale-105"
        href={whatsappUrl}
        aria-label="Order on WhatsApp"
        onClick={() => trackEvent("whatsapp_click")}
      >
        <ShoppingBasket aria-hidden="true" />
      </a>
      <a
        className="grid h-14 w-14 place-items-center rounded-full bg-grocery-orange text-white shadow-lift transition hover:scale-105"
        href={`tel:${phoneHref}`}
        aria-label="Call Aapka Budget Bazaar"
        onClick={() => trackEvent("call_click")}
      >
        <Phone aria-hidden="true" />
      </a>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-grocery-ink px-4 py-8 text-center text-sm text-gray-300">
      <p className="font-bold text-white">Aapka Budget Bazaar</p>
      <p className="mt-2">
        Fresh groceries, fruits, vegetables and daily essentials delivered
        locally.
      </p>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Categories />
        <Offers />
        <WhyChooseUs />
        <Reviews />
        <StoreInfo />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
