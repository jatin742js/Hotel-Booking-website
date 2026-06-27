import React from "react";
import {
  Bed,
  Award,
  Users,
  MapPin,
  Wifi,
  Headphones,
  CalendarCheck,
  Armchair,
  CreditCard,
  BadgeDollarSign,
  Waves,
  Utensils,
  Flower2,
  ParkingCircle,
  Dumbbell,
  Plane,
  Star,
  ThumbsUp,
  User,
} from "lucide-react";

const About = () => {
  const team = [
    {
      name: "James Anderson",
      role: "General Manager",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "20 years of luxury hospitality experience",
    },
    {
      name: "Sophia Martinez",
      role: "Head of Guest Relations",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Ensuring every stay is flawless",
    },
  ];

  const testimonials = [
    {
      name: "Emily Johnson",
      role: "Frequent Traveler",
      content: "The attention to detail is extraordinary. From check-in to check-out, everything was perfect. Highly recommended!",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Michael Chen",
      role: "Business Executive",
      content: "QuickStay offers seamless booking and truly luxurious accommodations. The staff goes above and beyond.",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Sarah Williams",
      role: "Vacation Planner",
      content: "I’ve stayed at many hotels, but this one stands out. The amenities and service are top‑notch.",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    },
  ];

  return (
    <div className="bg-white font-sans antialiased">
      {/* Hero Section */}
      <section
        className="relative h-[600px] md:h-[700px] flex items-center justify-center text-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-16 lg:px-24 xl:px-32">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-4 tracking-tight">
            About QuickStay
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Where timeless elegance meets modern comfort – create unforgettable memories with us.
          </p>
        </div>
      </section>

      {/* Hotel Introduction */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-20 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                alt="Luxury hotel lobby"
                className="rounded-2xl shadow-xl w-full h-auto object-cover hover:scale-[1.02] transition duration-500"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                A Legacy of Luxury
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                For over a decade, QuickStay has redefined hospitality by blending timeless elegance with modern innovation. Our journey began with a single boutique hotel and has grown into a trusted name in luxury accommodation worldwide.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Our mission is simple: to provide an unparalleled experience where every guest feels cherished. From meticulously designed rooms to bespoke services, we create stays that resonate long after you leave.
              </p>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-yellow-100 p-2 rounded-full">
                    <Star className="w-5 h-5 text-yellow-600" />
                  </div>
                  <span className="text-gray-800 font-medium">Award‑winning service</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-yellow-100 p-2 rounded-full">
                    <ThumbsUp className="w-5 h-5 text-yellow-600" />
                  </div>
                  <span className="text-gray-800 font-medium">98% guest satisfaction</span>
                </div>
              </div>
            </div>
          </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-gray-50 px-6 md:px-16 lg:px-24 xl:px-32 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 text-center group">
              <div className="bg-yellow-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-yellow-200 transition">
                <Bed className="w-7 h-7 text-yellow-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900">250+</div>
              <div className="text-gray-500 mt-1">Luxury Rooms</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 text-center group">
              <div className="bg-yellow-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-yellow-200 transition">
                <Award className="w-7 h-7 text-yellow-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900">15</div>
              <div className="text-gray-500 mt-1">Years of Excellence</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 text-center group">
              <div className="bg-yellow-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-yellow-200 transition">
                <Users className="w-7 h-7 text-yellow-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900">50k+</div>
              <div className="text-gray-500 mt-1">Happy Guests</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 text-center group">
              <div className="bg-yellow-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-yellow-200 transition">
                <MapPin className="w-7 h-7 text-yellow-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900">12</div>
              <div className="text-gray-500 mt-1">Cities Worldwide</div>
            </div>
          </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 py-20 bg-white">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
            Why Choose QuickStay
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-12 rounded-full" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Wifi, title: "Free High‑Speed WiFi", desc: "Stay connected throughout your stay" },
              { icon: Headphones, title: "24/7 Concierge", desc: "We're here whenever you need us" },
              { icon: CalendarCheck, title: "Easy Online Booking", desc: "Book in seconds, manage anytime" },
              { icon: Armchair, title: "Luxury Furnishings", desc: "Elegant design in every room" },
              { icon: CreditCard, title: "Secure Payments", desc: "Your data is always protected" },
              { icon: BadgeDollarSign, title: "Best Price Guarantee", desc: "We match any lower rate" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-gray-50 p-6 rounded-2xl hover:shadow-lg transition-all duration-300 group"
              >
                <div className="bg-yellow-100 w-14 h-14 rounded-full flex items-center justify-center mb-5 group-hover:bg-yellow-200 transition">
                  <item.icon className="w-7 h-7 text-yellow-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
      </section>

      {/* Amenities Showcase */}
      <section className="bg-gray-50 px-6 md:px-16 lg:px-24 xl:px-32 py-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
            Luxury Amenities
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-12 rounded-full" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { icon: Waves, name: "Swimming Pool" },
              { icon: Utensils, name: "Fine Dining" },
              { icon: Flower2, name: "Spa & Wellness" },
              { icon: ParkingCircle, name: "Valet Parking" },
              { icon: Dumbbell, name: "Fitness Center" },
              { icon: Plane, name: "Airport Transfer" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-xl text-center shadow-sm hover:shadow-md transition-all duration-300 group"
              >
                <div className="bg-yellow-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-yellow-200 transition">
                  <item.icon className="w-6 h-6 text-yellow-600" />
                </div>
                <span className="text-gray-800 font-medium text-sm sm:text-base">{item.name}</span>
              </div>
            ))}
          </div>
      </section>

     

      {/* Team Section */}
      <section className="bg-gray-50 px-6 md:px-16 lg:px-24 xl:px-32 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          Our Hospitality Team
        </h2>
        <div className="w-24 h-1 bg-yellow-500 mx-auto mb-12 rounded-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col md:flex-row"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full md:w-40 h-48 md:h-auto object-cover"
                />
                <div className="p-6 flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <User className="w-5 h-5 text-yellow-600" />
                    <h3 className="text-xl font-semibold text-gray-900">{member.name}</h3>
                  </div>
                  <p className="text-yellow-600 font-medium mb-2">{member.role}</p>
                  <p className="text-gray-500 text-sm">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
      </section>

     
     
    </div>
  );
};

export default About;