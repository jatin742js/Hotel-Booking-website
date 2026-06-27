import React, { useEffect, useRef, useState } from "react";
import {
  Bed,
  Utensils,
  Flower2,
  Waves,
  Dumbbell,
  Wifi,
  Plane,
  Headphones,
  ConciergeBell,
  CalendarCheck,
  CreditCard,
  RefreshCw,
  Users,
  Briefcase,
  BookOpen,
  LogIn,
  Map,
  Camera,
  Star,
  Heart,
  ArrowRight,
} from "lucide-react";

const ExperienceSection = () => {
  // Animated counter state
  const [counts, setCounts] = useState({
    guests: 0,
    rooms: 0,
    rating: 0,
    support: 0,
  });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    const targets = { guests: 10000, rooms: 500, rating: 49, support: 24 };
    const duration = 2000;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setCounts({
        guests: Math.floor(progress * targets.guests),
        rooms: Math.floor(progress * targets.rooms),
        rating: (progress * targets.rating).toFixed(1),
        support: Math.floor(progress * targets.support),
      });
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, []);

  // Feature cards data
  const features = [
    { icon: Bed, title: "Luxury Rooms", desc: "Elegant suites with premium amenities" },
    { icon: Utensils, title: "Fine Dining", desc: "Michelin-starred culinary experiences" },
    { icon: Flower2, title: "Spa & Wellness", desc: "Rejuvenating treatments and massages" },
    { icon: Waves, title: "Swimming Pool", desc: "Infinity pool with panoramic views" },
    { icon: Dumbbell, title: "Fitness Center", desc: "State-of-the-art equipment & trainers" },
    { icon: Wifi, title: "Free High-Speed WiFi", desc: "Stay connected seamlessly" },
    { icon: Plane, title: "Airport Pickup", desc: "Luxury car transfer service" },
    { icon: Headphones, title: "24/7 Concierge", desc: "Personalized assistance anytime" },
  ];

  // Benefits data
  const benefits = [
    { icon: ConciergeBell, title: "Personalized Room Service", desc: "Tailored to your preferences" },
    { icon: CalendarCheck, title: "Easy Online Booking", desc: "Book in seconds, manage anytime" },
    { icon: CreditCard, title: "Secure Payment", desc: "Your data is always safe" },
    { icon: RefreshCw, title: "Flexible Cancellation", desc: "Free cancellation up to 24h" },
    { icon: Users, title: "Family-Friendly", desc: "Kids' club & family suites" },
    { icon: Briefcase, title: "Business Facilities", desc: "Meeting rooms & executive lounge" },
  ];

  // Journey steps
  const journey = [
    { icon: BookOpen, title: "Book Room", desc: "Choose your perfect stay" },
    { icon: LogIn, title: "Check In", desc: "Seamless arrival experience" },
    { icon: Map, title: "Enjoy Amenities", desc: "Explore our facilities" },
    { icon: Camera, title: "Relax & Explore", desc: "Create lasting memories" },
    { icon: ArrowRight, title: "Check Out Smoothly", desc: "Easy departure" },
  ];

  // Memorable moments
  const moments = [
    {
      icon: Heart,
      title: "Romantic Dinner",
      desc: "Private dining under the stars",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&auto=format",
    },
    {
      icon: Star,
      title: "Rooftop View",
      desc: "Breathtaking city skyline",
      image: "https://images.unsplash.com/photo-1519869325930-281384c7299e?w=800&auto=format",
    },
    {
      icon: Users,
      title: "Family Stay",
      desc: "Memories for all ages",
      image: "https://images.unsplash.com/photo-1527576539890-dfa815648363?w=800&auto=format",
    },
    {
      icon: Briefcase,
      title: "Business Meetings",
      desc: "State-of-the-art conference rooms",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format",
    },
  ];

  // Testimonials
  const testimonials = [
    {
      name: "Emma Thompson",
      role: "Travel Blogger",
      content: "An unforgettable experience! The attention to detail is impeccable. Highly recommended for luxury seekers.",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      name: "Daniel Carter",
      role: "Business Traveler",
      content: "Flawless service, stunning rooms, and the best rooftop bar in town. QuickStay exceeded all expectations.",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Sophia Martinez",
      role: "Family Vacationer",
      content: "Our family had a wonderful time. The kids' club and pool made it a perfect getaway. Can't wait to return!",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
  ];

  return (
    <div className="bg-white font-sans antialiased overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center text-center bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-16 lg:px-24 xl:px-32 py-20">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Experience Luxury
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed">
            Indulge in unparalleled comfort and hospitality. Every moment at QuickStay is crafted to create memories that last a lifetime.
          </p>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-8 py-3 rounded-full transition shadow-lg">
            Discover More
          </button>
        </div>
      </section>

      {/* Experience Feature Cards */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-gray-50 p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className="bg-yellow-100 w-14 h-14 rounded-full flex items-center justify-center mb-5 group-hover:bg-yellow-200 transition">
                <feature.icon className="w-7 h-7 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Visual Experience Showcase */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16">
        <div className="relative rounded-2xl overflow-hidden group">
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&auto=format"
            alt="Luxury hotel interior"
            className="w-full h-[400px] md:h-[500px] object-cover group-hover:scale-105 transition duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <h3 className="text-2xl md:text-4xl font-bold mb-2">Unwind in Pure Comfort</h3>
            <p className="text-sm md:text-base mb-4 max-w-md">
              Experience the epitome of relaxation with our curated amenities and personalized service.
            </p>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-6 py-3 rounded-full transition shadow-lg inline-flex items-center space-x-2">
              <span>Explore Rooms</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Premium Stay Benefits Section */}
      <section className="bg-gray-50 px-6 md:px-16 lg:px-24 xl:px-32 py-16">
        <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12">
          Premium Benefits for a Perfect Stay
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="flex items-start space-x-4 p-4 rounded-xl hover:bg-white transition">
              <div className="bg-yellow-100 p-3 rounded-full">
                <benefit.icon className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{benefit.title}</h4>
                <p className="text-gray-500 text-sm">{benefit.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Guest Journey Timeline */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16">
        <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12">
          Your Seamless Journey
        </h3>
        <div className="flex flex-wrap justify-center gap-6">
          {journey.map((step, idx) => (
            <div key={idx} className="relative flex-1 min-w-[150px] text-center group">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-yellow-200 transition">
                <step.icon className="w-8 h-8 text-yellow-600" />
              </div>
              <h4 className="font-semibold text-gray-900">{step.title}</h4>
              <p className="text-gray-500 text-sm">{step.desc}</p>
              {idx < journey.length - 1 && (
                <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-yellow-200 z-0" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Memorable Moments Section */}
      <section className="bg-gray-50 px-6 md:px-16 lg:px-24 xl:px-32 py-16">
        <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12">
          Curated Moments for Every Guest
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {moments.map((moment, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl overflow-hidden group cursor-pointer"
            >
              <img
                src={moment.image}
                alt={moment.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="flex items-center space-x-2 mb-1">
                  <moment.icon className="w-5 h-5 text-yellow-400" />
                  <h4 className="font-bold text-lg">{moment.title}</h4>
                </div>
                <p className="text-sm text-gray-200">{moment.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Experience Stats */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-yellow-600">{counts.guests.toLocaleString()}+</div>
            <div className="text-gray-600 mt-2">Happy Guests</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-yellow-600">{counts.rooms}+</div>
            <div className="text-gray-600 mt-2">Premium Rooms</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-yellow-600">{counts.rating}</div>
            <div className="text-gray-600 mt-2">Guest Rating ★</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-yellow-600">{counts.support}/7</div>
            <div className="text-gray-600 mt-2">24/7 Support</div>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="bg-gray-50 px-6 md:px-16 lg:px-24 xl:px-32 py-16">
        <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12">
          What Our Guests Say
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-yellow-200"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <p className="text-gray-600 italic">"{testimonial.content}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <div className="relative bg-gradient-to-r from-gray-900 to-black px-6 md:px-16 lg:px-24 xl:px-32 py-20 text-center overflow-hidden">
        <div className="absolute inset-0 bg-yellow-600/5" />
        <div className="relative z-10">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Start Your Premium Experience Today
          </h3>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Elevate your stay with QuickStay. Book now and enjoy unparalleled luxury and service.
          </p>
          <button className="bg-white hover:bg-gray-100 text-gray-900 font-semibold px-8 py-4 rounded-full text-lg transition shadow-lg transform hover:scale-105 inline-flex items-center space-x-2">
            <span>Book Now</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExperienceSection;