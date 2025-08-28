// App.jsx
import './App.css';
import { useState } from 'react';
import { FaInstagram, FaWhatsapp, FaBars, FaTimes } from 'react-icons/fa';

import { FaQuoteLeft } from 'react-icons/fa';
import { FaChevronRight, FaCheckCircle } from 'react-icons/fa';
import diri from './assets/diri.jpeg'  
import joe from './assets/joe.jpeg'  
import nysc from './assets/nysc.jpeg'  
import edna from './assets/edna.jpeg'  
import ben from './assets/ben.jpeg'  
import bg from './assets/bg.jpg'  

const offers = [
  { icon: "💰", title: "Financial Basics", desc: "How to manage small money wisely and form habits of budgeting, saving and spending smart—even with ₦500." },
  { icon: "🧭", title: "Goal Mapping", desc: "Break big dreams into 90-day action plans. Learn how to plan realistically and stay accountable with what you have." },
  { icon: "🚧", title: "Boundaries", desc: "How to say no, set limits with friends, family or strangers, and protect your energy and space." },
  { icon: "🧠", title: "Peer Pressure Navigation", desc: "Learn how to hold your ground when everyone else is doing something different. Confidence without conflict." },
  { icon: "🛠️", title: "Smart Hustle Skills", desc: "Creative, low-budget income ideas and how to start small with what’s around you." },
  { icon: "🤝", title: "Sisterhood Circles", desc: "Support groups where girls share, learn, cry, laugh, and grow—together." },
];

const team = [
  { img: diri, role: "Founder & Visionary Lead", name: "Dirichi Umunna" },
  { img: ben, role: "Media Lead", name: "Ephraim Umunna" },
  { img: edna, role: "Program Coordinator", name: "Ms. Kemi – Dutse Alhaji Educator" },
  { img: joe, role: "Web Developer", name: "Joseph Peters" },
  { img: nysc, role: "Volunteer Corps", name: "NYSC CDS + Trusted Community Networks" },
];


const testimonials = [
  { quote: "GirlCare helped me learn how to save and say no. Now, I help my sisters do the same.", name: "Zainab, 16" },
  { quote: "Before this, I didn’t think I had a voice. Now I speak up for others in my school.", name: "Amaka, 15" },
  { quote: "I’ve started selling small snacks in school with what I learned. I feel proud.", name: "Halima, 17" },
];

const successStories = [
  {
    title: "Zainab's Turnaround",
    content:
      "Zainab from Karmo joined our program with zero confidence and high stress. After three months, she was mentoring others in budgeting and boundaries.",
  },
  {
    title: "Girls Supporting Girls",
    content:
      "Our Sisterhood Circle in Dutse Alhaji grew from 4 girls to 28 in just 6 weeks. It's now a safe space where girls share and grow every Saturday.",
  },
  {
    title: "Halima’s Hustle",
    content:
      "Halima started a small snack business at school after learning smart hustle skills. She’s now confident managing her own income and saving towards her dreams.",
  },
  {
    title: "Amaka Finds Her Voice",
    content:
      "Amaka struggled to speak up before, but after joining Project GirlCare, she became a vocal leader advocating for girls’ rights at her school.",
  },
  {
    title: "Sisterhood Circles Expand",
    content:
      "What began as a small support group blossomed into a vibrant community of over 100 girls sharing, laughing, and growing across multiple neighborhoods.",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="font-sans bg-white text-gray-900 scroll-smooth">
      {/* Navbar */}
      <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-700">Project GirlCare</h1>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="sm:hidden text-blue-700 text-2xl"
            aria-label="Toggle menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
          <ul className="hidden sm:flex space-x-8 font-medium text-gray-700">
            <li><a href="#about" className="hover:text-blue-600">About</a></li>
            <li><a href="#why" className="hover:text-blue-600">Why</a></li>
            <li><a href="#offer" className="hover:text-blue-600">Offers</a></li>
            <li><a href="#success" className="hover:text-blue-600">Stories</a></li>
            <li><a href="#team" className="hover:text-blue-600">Team</a></li>
            <li><a href="#getinvolved" className="hover:text-blue-600">Get Involved</a></li>
          </ul>
        </div>
        {menuOpen && (
          <ul className="sm:hidden bg-white border-t text-center space-y-4 py-6 font-medium text-gray-700">
            <li><a href="#about">About</a></li>
            <li><a href="#why">Why</a></li>
            <li><a href="#offer">Offers</a></li>
            <li><a href="#success">Stories</a></li>
            <li><a href="#team">Team</a></li>
            <li><a href="#getinvolved">Get Involved</a></li>
          </ul>
        )}
      </nav>
  

      <header
  className="relative w-full h-screen bg-cover bg-center"
  style={{ backgroundImage: `url(${bg})` }}
>
  {/* Overlay for dimming */}
  <div className="absolute inset-0 bg-black opacity-61"></div>

  {/* Content */}
  <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
    <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
      Empower Her, Equip Her
    </h2>
    <p className="text-lg md:text-xl text-white max-w-2xl mb-8 drop-shadow">
      Real tools, real talk, real change—Project GirlCare gives girls in Nigeria what they actually need to thrive.
    </p>
    <a href="#getinvolved">
      <button className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 shadow">
        Get Involved
      </button>
    </a>
  </div>
</header>


{/* About */}
<section id="about" className="max-w-6xl mx-auto px-6 py-24">
  <h3 className="text-4xl font-extrabold text-blue-700 mb-8">Who We Are</h3>
  <p className="text-lg text-gray-700 max-w-4xl leading-relaxed mb-6">
    Project GirlCare is a dynamic grassroots movement rooted deep in the heart of Abuja, Nigeria. We empower girls aged 12–18 to reclaim their agency, confidence, and essential life skills that are crucial in today’s fast-paced and sometimes challenging world.
  </p>
  <p className="text-lg text-gray-700 max-w-4xl leading-relaxed mb-6">
    Our approach isn’t based on theory or idealistic promises. We understand the realities faced by Nigerian girls — from unreliable power and limited internet access to societal pressures and scarce resources. That’s why our workshops focus on practical skills that girls can immediately apply in their daily lives.
  </p>
  <p className="text-lg text-gray-700 max-w-4xl leading-relaxed mb-6">
    Founded by <strong>Dirichi Umunna</strong>, Project GirlCare believes every girl has the potential to lead her life with courage and purpose, no matter the obstacles. We foster resilience, financial literacy, self-protection, and emotional intelligence — building a generation of confident young women ready to shape their futures.
  </p>
  <p className="text-lg text-gray-700 max-w-4xl leading-relaxed">
    Starting from our local communities, we envision a future where girls across Nigeria and beyond break barriers, challenge norms, and lift each other up — all grounded in real, tangible change.
  </p>
</section>




      {/* Why */}
      <section id="why" className="bg-blue-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-blue-700 mb-6">Why We Exist</h3>
          <p className="text-lg text-gray-700 mb-4 max-w-3xl">
            Girls across Nigeria face complex challenges—early pressure, unsafe environments, financial insecurity, and silenced voices. Project GirlCare was built to respond directly to these problems—not with charity, but with real, local empowerment.
          </p>
          <ul className="list-inside space-y-2 text-gray-700 max-w-3xl">
            <li>✔ Handle money smartly—even small money</li>
            <li>✔ Set and achieve 90-day goals with real life limits</li>
            <li>✔ Set clear personal boundaries and stay safe</li>
            <li>✔ Develop voice, confidence, and strong sisterhoods</li>
          </ul>
          <p className="font-semibold mt-6">We don’t do pity. We do power.</p>
        </div>
      </section>

{/* Offers */}
<section id="offer" className="max-w-6xl mx-auto px-6 py-20 bg-white">
  <h3 className="text-3xl font-bold text-blue-700 mb-12 text-center sm:text-left">What We Offer</h3>
  
  <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
    {offers.map(({ icon, title, desc }, i) => (
      <div
        key={i}
        className="p-8 bg-white border border-transparent rounded-2xl shadow-md hover:shadow-xl hover:border-blue-400 transform hover:scale-105 transition-transform duration-300 cursor-pointer"
      >
        <div className="w-16 h-16 mb-6 flex items-center justify-center rounded-full bg-blue-100 text-blue-700 text-3xl">
          {icon}
        </div>
        <h4 className="text-xl font-semibold text-blue-800 mb-3 relative group">
          {title}
          <span className="block max-w-0 group-hover:max-w-full transition-all duration-500 h-0.5 bg-blue-700 rounded mt-1"></span>
        </h4>
        <p className="text-gray-700 leading-relaxed">{desc}</p>
      </div>
    ))}
  </div>
</section>



   



{/* Success Stories */}
<section id="success" className="bg-blue-50 py-20">
  <div className="max-w-6xl mx-auto px-6">
    <h3 className="text-3xl font-bold text-blue-700 mb-10">Success Stories</h3>

    <div className="relative space-y-12 max-w-4xl mx-auto">
      {/* Centered vertical timeline line */}
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-300 rounded"></div>

      {successStories.map(({ title, content }, i) => (
        <div
          key={i}
          className="relative bg-white p-8 rounded-xl shadow border-l-4 border-blue-600 flex items-start gap-6"
        >
          {/* Icon showing progression */}
          <div className="mt-1 text-blue-600">
            {i === successStories.length - 1 ? (
              <FaCheckCircle className="text-3xl" />
            ) : (
              <FaChevronRight className="text-3xl rotate-90" />
            )}
          </div>

          <div>
            <h4 className="text-xl font-semibold text-blue-800 mb-2 text-left">{title}</h4>
            <p className="text-gray-700">{content}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


{/* Testimonials */}
<section className="py-20">
  <div className="max-w-6xl mx-auto px-6 text-center">
    <h3 className="text-3xl font-bold text-blue-700 mb-12">What Girls Are Saying</h3>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {testimonials.map(({ quote, name }, i) => (
        <div
          key={i}
          className="relative bg-white p-8 rounded-xl shadow-md border border-gray-200 hover:shadow-xl transition-shadow duration-300"
        >
          <FaQuoteLeft className="text-blue-300 text-3xl mb-4 mx-auto" />
          <p className="italic text-gray-700 mb-6 text-lg leading-relaxed">“{quote}”</p>
          <p className="font-semibold text-blue-800 text-right">— {name}</p>
        </div>
      ))}
    </div>
  </div>
</section>

      
     {/* Team Section */}
     <section id="team" className="bg-gradient-to-b from-blue-50 to-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl sm:text-4xl font-bold text-blue-700 mb-4">Meet the Team</h3>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">
            Our talented crew works tirelessly to bring you the best.  
          </p>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {team.map(({ role, name, img }, i) => (
              <div
                key={i}
                className="group bg-white rounded-2xl shadow-md hover:shadow-xl border transform hover:-translate-y-1 transition-all duration-300"
              >
                {/* Image */}
                <div className="overflow-hidden rounded-t-2xl">
                  <img
                    src={img}
                    alt={name}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                

          {/* Text */}
          <div className="p-6">
            <p className="text-lg font-semibold text-blue-800">{name}</p>
            <p className="text-gray-500 mb-4">{role}</p>
            <div className="flex justify-center gap-4">
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors duration-200">
                <i className="fab fa-linkedin fa-lg"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors duration-200">
                <i className="fab fa-github fa-lg"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors duration-200">
                <i className="fab fa-twitter fa-lg"></i>
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Call to Action */}
      <section className="py-20 bg-blue-700 text-white text-center px-6">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold mb-4">Ready to Make Impact?</h3>
          <p className="mb-8 text-lg">Even ₦500, one visit, or 30 minutes of your time can empower a girl’s future.</p>
          <a href="#getinvolved">
            <button className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-xl hover:bg-blue-100">
              Get Involved Today
            </button>
          </a>
        </div>
      </section>

      {/* Get Involved */}
      <section id="getinvolved" className="max-w-6xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold text-blue-700 mb-6">Partner With Us</h3>
        <p className="text-gray-700 max-w-3xl mb-6">
          We’re looking for collaborators—schools, youth groups, faith-based orgs, and volunteers who want to reach real girls with real value. Even notebooks, snacks, and 1-hour visits go a long way.
        </p>
        <div className="space-y-2 text-lg text-gray-700 mb-8">
          <p>📧 <a href="mailto:your-email@example.com" className="text-blue-600 underline">your-email@example.com</a></p>
          <p>📲 <a href="https://instagram.com/ProjectGirlCare" className="text-blue-600 underline">@ProjectGirlCare</a></p>
        </div>
        <div className="flex flex-wrap gap-4">
          <button className="bg-blue-700 text-white px-6 py-3 rounded-xl hover:bg-blue-800 font-semibold shadow-md">
            Partner With Us
          </button>
          <button className="border border-blue-700 text-blue-700 px-6 py-3 rounded-xl hover:bg-blue-50 font-semibold shadow-sm">
            Join Volunteer Pool
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 py-10">
        <div className="max-w-6xl mx-auto px-6 text-center text-gray-600 text-sm">
          <p className="mb-4">© 2025 Project GirlCare</p>
          <div className="flex justify-center gap-6 text-xl">
            <a href="https://instagram.com/ProjectGirlCare" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-blue-600">
              <FaInstagram />
            </a>
            <a href="https://wa.me/yourwhatsapplink" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="hover:text-green-600">
              <FaWhatsapp />
            </a>
          </div>
          <p className="mt-4 text-xs">Based in Abuja. One girl, one school, one future at a time.</p>
        </div>
      </footer>
    </div>
  );
}
