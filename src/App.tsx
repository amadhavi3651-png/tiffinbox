import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { OrderDrawer } from './components/OrderDrawer';
import { SafeImage } from './components/SafeImage';
import {
  CONTACT_DETAILS,
  FAQ_ITEMS,
  MEAL_PLANS,
  MealPlan,
  SAMPLE_TESTIMONIALS,
  SERVICE_AREAS,
  ServiceArea,
  WHY_CHOOSE_ITEMS,
} from './data/tiffinData';

const HERO_IMG = '/src/assets/images/meal_veg_thali_1797490587357.jpg';
const ABOUT_IMG = '/src/assets/images/about_kitchen_rotis_1797490589444.jpg';
const VEG_PREVIEW_IMG = '/src/assets/images/meal_veg_thali_1797490587357.jpg';
const NONVEG_PREVIEW_IMG = '/src/assets/images/meal_nonveg_curry_1797490591220.jpg';

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<MealPlan['id']>('trial');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactArea, setContactArea] = useState<ServiceArea>('Rasayani');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const openOrderForPlan = (planId: MealPlan['id']) => {
    setSelectedPlanId(planId);
    setDrawerOpen(true);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = contactPhone.replace(/\D/g, '');
    if (!contactName.trim()) {
      setContactError('Please enter your name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setContactError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!contactMessage.trim()) {
      setContactError('Please write a short message or question.');
      return;
    }

    setContactError('');
    setContactSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF6E5] text-[#2B2B2B]">
      <Navbar onOrderTrial={() => openOrderForPlan('trial')} />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                <p className="text-sm font-medium text-[#2F6B3C] tracking-wide">
                  Rasayani · Panvel · Taloja
                </p>

                <h1 className="font-heading font-bold text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.1] tracking-tight text-[#2B2B2B]">
                  Ghar jaisa khana, roz.
                </h1>

                <p className="text-base sm:text-lg text-[#5C554C] leading-relaxed max-w-xl">
                  Warm, home-style tiffins cooked fresh every day for students
                  and working professionals in Rasayani, Panvel, and Taloja. No
                  daily cooking stress — bas time pe apna dabba kholo aur khao.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => openOrderForPlan('trial')}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-[#E8871E] hover:bg-[#D47612] text-[#2B2B2B] font-heading font-semibold text-base transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6B3C]"
                  >
                    Order a trial meal
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href="#plans"
                    className="inline-flex items-center min-h-[44px] px-2 text-sm font-semibold text-[#2F6B3C] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    See all meal plans
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full rounded-2xl overflow-hidden border border-[#2B2B2B]/10 bg-[#FFFDF8]">
                  <SafeImage
                    src={HERO_IMG}
                    alt="Home-style Indian vegetarian tiffin meal with yellow dal tadka, seasonal sabzi, paneer curry, warm rotis, steamed rice, and mango pickle"
                    fallbackTitle="TiffinBox Daily Meal"
                    className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto lg:min-h-[420px]"
                  />
                </div>
              </div>
            </div>

            {/* Clean 4-column summary strip directly below hero split */}
            <div className="mt-10 sm:mt-12 pt-6 border-t border-[#2B2B2B]/12 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-xs font-medium text-[#5C554C]">Trial meal</p>
                <p className="font-heading font-bold text-xl text-[#2B2B2B] tabular-nums mt-0.5">
                  Rs 79
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#5C554C]">Single veg meal</p>
                <p className="font-heading font-bold text-xl text-[#2B2B2B] tabular-nums mt-0.5">
                  Rs 90
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#5C554C]">
                  Veg monthly (26 meals)
                </p>
                <p className="font-heading font-bold text-xl text-[#2B2B2B] tabular-nums mt-0.5">
                  Rs 2,200
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#5C554C]">
                  Non-veg monthly (26 meals)
                </p>
                <p className="font-heading font-bold text-xl text-[#2B2B2B] tabular-nums mt-0.5">
                  Rs 2,800
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT SECTION */}
        <section
          id="about"
          className="py-16 sm:py-20 bg-[#FFFDF8] border-y border-[#2B2B2B]/10"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-5">
                <div className="h-full rounded-2xl overflow-hidden border border-[#2B2B2B]/10 bg-[#FFF6E5]">
                  <SafeImage
                    src={ABOUT_IMG}
                    alt="Fresh soft rotis puffing on an iron tawa beside simmering yellow dal in a home-style kitchen"
                    fallbackTitle="Hamari Rasoi"
                    className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto lg:min-h-[380px]"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
                <p className="text-sm font-medium text-[#2F6B3C]">
                  About TiffinBox · Hamari Kahani
                </p>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight text-[#2B2B2B]">
                  Made for busy hostel mornings and long office shifts.
                </h2>
                <div className="space-y-4 text-base text-[#5C554C] leading-relaxed">
                  <p>
                    If you study in Rasayani, commute from Panvel, or work in
                    Taloja, finding good everyday food is harder than it should
                    be. Hostel canteens get repetitive fast, and restaurant
                    take-out feels heavy by mid-week.
                  </p>
                  <p>
                    TiffinBox brings simple, cheerful{' '}
                    <span className="font-semibold text-[#2B2B2B]">
                      ghar ka khana
                    </span>{' '}
                    to your doorstep. We cook in small batches every morning and
                    evening with familiar spices — soft tawa rotis, comforting
                    dal, seasonal sabzi, and rice packed warm so your meal feels
                    just like home.
                  </p>
                </div>

                <div className="pt-4 border-t border-[#2B2B2B]/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#5C554C]">
                      Lunch Delivery Window
                    </p>
                    <p className="font-heading font-semibold text-base text-[#2B2B2B] tabular-nums mt-0.5">
                      12:00 PM – 1:15 PM
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#5C554C]">
                      Dinner Delivery Window
                    </p>
                    <p className="font-heading font-semibold text-base text-[#2B2B2B] tabular-nums mt-0.5">
                      7:30 PM – 8:45 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. PRODUCTS & PRICING SECTION */}
        <section id="plans" className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3 mb-10 sm:mb-12">
              <p className="text-sm font-medium text-[#2F6B3C]">
                Dabba Plans · Seedha aur Simple
              </p>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight text-[#2B2B2B]">
                Honest prices, zero hidden charges.
              </h2>
              <p className="text-base text-[#5C554C] leading-relaxed">
                Start with a single Rs 79 trial meal or pick a 26-meal monthly
                plan. Delivery is included across Rasayani, Panvel, and Taloja.
              </p>
            </div>

            {/* 4 Uniform Plan Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {MEAL_PLANS.map((plan) => (
                <article
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-2xl p-6 transition-transform duration-150 hover:-translate-y-0.5 ${
                    plan.featured
                      ? 'bg-[#FFFDF8] border-2 border-[#2F6B3C]'
                      : 'bg-[#FFFDF8] border border-[#2B2B2B]/12'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-[#2F6B3C]">
                        {plan.kicker}
                      </p>
                      <h3 className="font-heading font-bold text-lg text-[#2B2B2B]">
                        {plan.name}
                      </h3>
                    </div>

                    <div className="pb-4 border-b border-[#2B2B2B]/10">
                      <p className="font-heading font-bold text-3xl text-[#2B2B2B] tabular-nums">
                        {plan.priceDisplay}
                      </p>
                      <p className="text-xs text-[#5C554C] mt-1 tabular-nums">
                        {plan.unitNote}
                      </p>
                    </div>

                    <p className="text-sm text-[#5C554C] leading-relaxed">
                      {plan.description}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {plan.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#2B2B2B]"
                        >
                          <Check
                            className="w-4 h-4 text-[#2F6B3C] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#2B2B2B]/10">
                    <button
                      type="button"
                      onClick={() => openOrderForPlan(plan.id)}
                      className={`w-full min-h-[44px] px-4 py-2.5 rounded-lg font-heading font-semibold text-sm transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        plan.id === 'trial'
                          ? 'bg-[#E8871E] hover:bg-[#D47612] text-[#2B2B2B]'
                          : plan.featured
                            ? 'bg-[#2F6B3C] hover:bg-[#24552F] text-white'
                            : 'bg-[#FFF6E5] hover:bg-[#E8871E] text-[#2B2B2B] border border-[#2B2B2B]/15'
                      }`}
                    >
                      {plan.ctaLabel}
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* 2-Column Visual Meal Preview */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl overflow-hidden bg-[#FFFDF8] border border-[#2B2B2B]/10">
                <SafeImage
                  src={VEG_PREVIEW_IMG}
                  alt="Everyday Veg Dabba with dal, seasonal sabzi, paneer gravy, rotis, rice, and pickle"
                  fallbackTitle="Veg Dabba Spread"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="p-5 flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-heading font-semibold text-base text-[#2B2B2B]">
                      Everyday Veg Dabba
                    </h3>
                    <p className="text-sm text-[#5C554C] mt-0.5">
                      4 tawa rotis, sabzi, dal, steamed rice, salad & pickle
                    </p>
                  </div>
                  <span className="font-heading font-bold text-sm text-[#2F6B3C] tabular-nums shrink-0">
                    From Rs 79
                  </span>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden bg-[#FFFDF8] border border-[#2B2B2B]/10">
                <SafeImage
                  src={NONVEG_PREVIEW_IMG}
                  alt="Non-Veg Day Dabba with homestyle chicken curry, rotis, jeera rice, and sliced onions"
                  fallbackTitle="Non-Veg Day Dabba"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="p-5 flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-heading font-semibold text-base text-[#2B2B2B]">
                      Non-Veg Special Days (3x a week)
                    </h3>
                    <p className="text-sm text-[#5C554C] mt-0.5">
                      Homestyle chicken or egg curry with rotis, jeera rice & onion
                    </p>
                  </div>
                  <span className="font-heading font-bold text-sm text-[#2F6B3C] tabular-nums shrink-0">
                    Rs 2,800 / mo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. WHY CHOOSE US SECTION */}
        <section
          id="why-us"
          className="py-16 sm:py-20 bg-[#FFFDF8] border-y border-[#2B2B2B]/10"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3 mb-12">
              <p className="text-sm font-medium text-[#2F6B3C]">
                Why Choose Us · Kyun Chunein
              </p>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight text-[#2B2B2B]">
                Three simple promises we keep every day.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.number}
                  className="pt-6 border-t-2 border-[#2F6B3C] space-y-3"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-heading font-bold text-sm text-[#E8871E] tabular-nums">
                      {item.number}.
                    </span>
                    <span className="text-xs font-medium text-[#5C554C]">
                      {item.hindiHint}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-[#2B2B2B]">
                    {item.title}
                  </h3>
                  <p className="text-base text-[#5C554C] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SAMPLE TESTIMONIALS SECTION */}
        <section id="reviews" className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3 mb-10 sm:mb-12">
              <p className="text-sm font-medium text-[#2F6B3C]">
                Sample Testimonials · Illustrative Examples
              </p>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight text-[#2B2B2B]">
                How TiffinBox fits into daily routines.
              </h2>
              <p className="text-sm text-[#5C554C]">
                Clearly marked as <strong>Sample</strong> stories below to show
                how students and office commuters in Rasayani, Panvel, and Taloja
                use our plans.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SAMPLE_TESTIMONIALS.map((item) => (
                <figure
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl bg-[#FFFDF8] border border-[#2B2B2B]/12 p-6 space-y-5"
                >
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#2F6B3C]">
                      {item.label} Testimonial
                    </p>
                    <blockquote className="text-base text-[#2B2B2B] leading-relaxed">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="pt-4 border-t border-[#2B2B2B]/10">
                    <p className="font-heading font-semibold text-sm text-[#2B2B2B]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#5C554C] mt-0.5">
                      {item.label} · {item.roleAndArea}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 6. FAQ SECTION */}
        <section
          id="faq"
          className="py-16 sm:py-20 bg-[#FFFDF8] border-y border-[#2B2B2B]/10"
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-3 mb-10">
              <p className="text-sm font-medium text-[#2F6B3C]">
                FAQ · Sawal-Jawab
              </p>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight text-[#2B2B2B]">
                Questions before you order your first dabba.
              </h2>
            </div>

            <div className="divide-y divide-[#2B2B2B]/12 border-y border-[#2B2B2B]/12">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${faq.id}-panel`}
                      onClick={() =>
                        setOpenFaqId((prev) => (prev === faq.id ? '' : faq.id))
                      }
                      className="w-full py-5 min-h-[56px] flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6B3C]"
                    >
                      <span className="font-heading font-semibold text-base sm:text-lg text-[#2B2B2B]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#2F6B3C] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`${faq.id}-panel`}
                        className="pb-5 pr-8 text-base text-[#5C554C] leading-relaxed"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. CONTACT SECTION */}
        <section id="contact" className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <p className="text-sm font-medium text-[#2F6B3C]">
                    Contact Us · Sampark Karein
                  </p>
                  <h2 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight text-[#2B2B2B]">
                    Have a hostel gate or office timing question?
                  </h2>
                  <p className="text-base text-[#5C554C] leading-relaxed">
                    Reach out on call, email, or leave your number here and our
                    team will call you back before the next meal slot.
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t border-[#2B2B2B]/10">
                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="w-5 h-5 text-[#2F6B3C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-[#5C554C]">
                        Phone ({CONTACT_DETAILS.phoneNote})
                      </p>
                      <a
                        href="tel:+919876500000"
                        className="font-heading font-semibold text-base text-[#2B2B2B] hover:text-[#2F6B3C] tabular-nums"
                      >
                        {CONTACT_DETAILS.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail
                      className="w-5 h-5 text-[#2F6B3C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-[#5C554C]">
                        Email ({CONTACT_DETAILS.emailNote})
                      </p>
                      <a
                        href={`mailto:${CONTACT_DETAILS.emailDisplay}`}
                        className="font-heading font-semibold text-base text-[#2B2B2B] hover:text-[#2F6B3C] break-all"
                      >
                        {CONTACT_DETAILS.emailDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="w-5 h-5 text-[#2F6B3C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-[#5C554C]">
                        Delivery Areas
                      </p>
                      <p className="font-heading font-semibold text-base text-[#2B2B2B]">
                        {CONTACT_DETAILS.areas}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock
                      className="w-5 h-5 text-[#2F6B3C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-[#5C554C]">
                        Kitchen Hours
                      </p>
                      <p className="font-heading font-semibold text-base text-[#2B2B2B] tabular-nums">
                        {CONTACT_DETAILS.hours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-[#FFFDF8] border border-[#2B2B2B]/12 p-6 sm:p-8">
                  {contactSubmitted ? (
                    <div className="space-y-4 py-4">
                      <div className="w-11 h-11 rounded-full bg-[#2F6B3C] text-white flex items-center justify-center">
                        <Check className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-heading font-bold text-2xl text-[#2B2B2B]">
                        Dhanyawad, {contactName.trim()}!
                      </h3>
                      <p className="text-base text-[#5C554C] leading-relaxed">
                        We received your inquiry for{' '}
                        <strong className="text-[#2B2B2B]">{contactArea}</strong>.
                        This is a sample landing page preview — no external
                        message was sent.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setContactSubmitted(false);
                          setContactName('');
                          setContactPhone('');
                          setContactMessage('');
                        }}
                        className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#FFF6E5] border border-[#2B2B2B]/15 text-sm font-semibold text-[#2B2B2B] hover:bg-[#E8871E] transition-colors cursor-pointer"
                      >
                        Send another question
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleContactSubmit}
                      className="space-y-4"
                      noValidate
                    >
                      <h3 className="font-heading font-bold text-xl text-[#2B2B2B]">
                        Request a callback
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-sm font-semibold text-[#2B2B2B] mb-1.5"
                          >
                            Your name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            placeholder="e.g., Kabir Joshi"
                            className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#2B2B2B]/20 bg-white text-sm text-[#2B2B2B] placeholder:text-[#5C554C]/60 focus:outline-none focus:border-[#2F6B3C]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="block text-sm font-semibold text-[#2B2B2B] mb-1.5"
                          >
                            Phone number
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            value={contactPhone}
                            onChange={(e) => setContactPhone(e.target.value)}
                            placeholder="10-digit mobile number"
                            className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#2B2B2B]/20 bg-white text-sm text-[#2B2B2B] placeholder:text-[#5C554C]/60 focus:outline-none focus:border-[#2F6B3C]"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-area"
                          className="block text-sm font-semibold text-[#2B2B2B] mb-1.5"
                        >
                          Area
                        </label>
                        <select
                          id="contact-area"
                          value={contactArea}
                          onChange={(e) =>
                            setContactArea(e.target.value as ServiceArea)
                          }
                          className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#2B2B2B]/20 bg-white text-sm text-[#2B2B2B] focus:outline-none focus:border-[#2F6B3C]"
                        >
                          {SERVICE_AREAS.map((area) => (
                            <option key={area} value={area}>
                              {area}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-sm font-semibold text-[#2B2B2B] mb-1.5"
                        >
                          How can we help?
                        </label>
                        <textarea
                          id="contact-message"
                          rows={3}
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          placeholder="Ask about hostel delivery, lunch/dinner slots, or group tiffins..."
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#2B2B2B]/20 bg-white text-sm text-[#2B2B2B] placeholder:text-[#5C554C]/60 focus:outline-none focus:border-[#2F6B3C]"
                        />
                      </div>

                      {contactError && (
                        <p
                          role="alert"
                          className="text-sm font-medium text-[#B91C1C] bg-[#FEE2E2] px-3.5 py-2 rounded-lg"
                        >
                          {contactError}
                        </p>
                      )}

                      <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                        <button
                          type="submit"
                          className="min-h-[44px] px-6 py-2.5 rounded-lg bg-[#2F6B3C] hover:bg-[#24552F] text-white font-heading font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Send message
                        </button>
                        <button
                          type="button"
                          onClick={() => openOrderForPlan('trial')}
                          className="text-sm font-semibold text-[#2B2B2B] hover:text-[#E8871E] underline underline-offset-4 cursor-pointer"
                        >
                          Or order a Rs 79 trial meal directly
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET FOOTER */}
      <footer className="bg-[#FFFDF8] border-t border-[#2B2B2B]/10 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-heading font-bold text-lg text-[#2B2B2B]">
              TiffinBox
            </p>
            <p className="text-sm text-[#5C554C]">
              Ghar jaisa khana, roz. · Rasayani, Panvel & Taloja
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#5C554C]">
            <a href="#about" className="hover:text-[#2B2B2B]">
              About
            </a>
            <a href="#plans" className="hover:text-[#2B2B2B]">
              Plans
            </a>
            <a href="#why-us" className="hover:text-[#2B2B2B]">
              Why Us
            </a>
            <a href="#faq" className="hover:text-[#2B2B2B]">
              FAQ
            </a>
            <a href="#contact" className="hover:text-[#2B2B2B]">
              Contact
            </a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 pt-6 border-t border-[#2B2B2B]/8 text-xs text-[#5C554C] flex flex-col sm:flex-row justify-between gap-2">
          <p>© {new Date().getFullYear()} TiffinBox. All rights reserved.</p>
          <p>
            Sample landing page · Placeholder phone, email & sample testimonials
            displayed.
          </p>
        </div>
      </footer>

      <OrderDrawer
        isOpen={drawerOpen}
        selectedPlanId={selectedPlanId}
        onSelectPlan={setSelectedPlanId}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}
