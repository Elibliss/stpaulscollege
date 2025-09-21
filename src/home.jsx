import React from 'react';
import App from './App'


import Navbar from './component/navbar';
import Sections from './component/Sections';
import SectionsTwo from './component/section2';
import secImg from './assets/image/Rectangle 55.png'
import Footer from './component/footer';

// Import images for the slideshow
import slide1 from './assets/image/slide1.jpg';
import slide2 from './assets/image/slide2.jpg';
import slide3 from './assets/image/slide3.jpg';
import slide4 from './assets/image/slide4.jpg';

// Import team images
import principalImg from './assets/image/IMG-20241212-WA0006.jpg';
import founderImg from './assets/image/IMG-20241212-WA0006.jpg';
import chemistryImg from './assets/image/IMG-20241212-WA0006.jpg';
import EventCatalog from './component/eventCatalog';

const slides = [slide1, slide2, slide3, slide4];

const testimonials = [
  {
    name: "Mrs. Chinyere Okafor",
    text: "St. Paul's College has transformed my son's attitude towards learning. The teachers are caring and the environment is safe and inspiring.",
  },
  {
    name: "Mr. Adewale Johnson",
    text: "My daughter has grown in confidence and character since joining this school. I am grateful for the values instilled in her.",
  },
  {
    name: "Mrs. Ngozi Umeh",
    text: "The academic standard is excellent and the staff are always approachable. I highly recommend St. Paul's College to every parent.",
  },
  {
    name: "Mr. Samuel Eze",
    text: "I appreciate the focus on both academics and morals. My children are thriving here.",
  },
  {
    name: "Mrs. Funke Adebayo",
    text: "The extracurricular activities are top-notch. My son loves coming to school every day!",
  },
  {
    name: "Mr. Emeka Nwosu",
    text: "St. Paul's College is more than a school; it's a family. The support my child receives is amazing.",
  },
  {
    name: "Mrs. Grace Oladipo",
    text: "The school's leadership is visionary and the teachers are passionate. I see a bright future for my child.",
  },
  {
    name: "Mr. Musa Abdullahi",
    text: "My daughter’s academic performance has improved greatly. Thank you for your dedication.",
  },
  {
    name: "Mrs. Ifeoma Obi",
    text: "The school’s facilities are modern and well-maintained. I feel confident my child is in good hands.",
  },
  {
    name: "Mr. Tunde Balogun",
    text: "I love the sense of community at St. Paul's College. My son feels at home here.",
  },
];

export default function Home() {
  const [current, setCurrent] = React.useState(0);
  const [animate, setAnimate] = React.useState(true);
  const [testimonialIndex, setTestimonialIndex] = React.useState(0);

  React.useEffect(() => {
    setAnimate(true);
    const interval = setInterval(() => {
      setAnimate(false);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
        setAnimate(true);
      }, 100);
    }, 3000);
    return () => clearInterval(interval);
  }, [current]);

  React.useEffect(() => {
    const testimonialInterval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 3500);
    return () => clearInterval(testimonialInterval);
  }, []);

  return (
    <div>
      <div className=''>
        <div className="headbg h-screen w-full relative overflow-hidden">
          {/* Animated background image */}
          <div
            className={`absolute inset-0 w-full h-full bg-center bg-cover z-0 ${animate ? 'zoom-animation' : ''}`}
            style={{
              backgroundImage: `url(${slides[current]})`,
            }}
          />
          {/* Gradient and content */}
          <div className='headgradient h-1/2 w-full h-full relative z-10 flex flex-col'>
            <Navbar />
            <main className='text-center w-full pt-50 text-white my-auto'>
              <h1 className='text-4.5rem font-extrabold'>Welcome to St. Paul's College</h1>
              <p>Your journey to excellence starts here.</p>
              <button className='bg-white text-red-600 font-bold py-2 px-4 md:px-4 rounded mt-4 hover:bg-red-600 hover:text-white transition duration-300'>Get Started</button>
            </main>
          </div>
        </div>
        <Sections head="OVERVIEW" text="Project FSVE ( Financial, Skills & Value Empowerment)
       is a mega-scale financial empowerment and skill up impact scheme, inspired by God through the mastermind, Inioluwa Mobolorunduro. It is aimed at equipping teenagers (19 years old and younger) and young adults, particularly undergraduates and recent graduates, with the financial knowledge and practical skills needed to overcome unemployment and skill deficits. Through tailored programs,, teachings and mentorship, Project
       FSVE aims to bridge the gap between youths and financial independence, fostering
       a generation of skilled, purpose driven and value-filled youths." bt="About Us" image={secImg} />
     <div>
      <SectionsTwo head="OUR VISION" text="Project FSVE envisions reaching 
       thousands of youths across the globe,  building them into individuals
        of value and raising a financial giants out of them. Through Project FSVE,
         we aim to transform these individuals into financially literate, empowered,
          and independent members of society through  providing substantial financial
           support up to #100,000 to deserving participants to initiate 
           entrepreneurial ventures and foster personal development, encouraging 
           youths to take charge of their futures, recognize their potential, and 
           pursue financial independence. Through this project, we aspire to cultivate 
           a generation that not only recognizes financial opportunities but is also equipped
       and motivated to seize them effectively and thrive regardless of economic downturns." bt="Learn More" image={secImg} />
     </div>
     {/* Team Section with white background */}
     <div className="max-w-5xl mx-auto py-16 px-4 bg-white rounded-xl shadow-lg mt-10 mb-10">
        <h2 className="text-3xl font-bold text-center mb-10 text-[#973030]">Meet Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center">
            <img src={principalImg} alt="Principal" className="w-32 h-32 object-cover rounded-full mb-4 border-4 border-[#E878B4]" />
            <h3 className="text-xl font-semibold text-[#973030]">Rev Canon Dr Benson Ezeanyi</h3>
            <p className="text-[#E878B4] font-medium mb-2">Principal</p>
            <p className="text-gray-600 text-center text-sm">Leading the school with vision, discipline, and a passion for excellence.</p>
          </div>
          <div className="flex flex-col items-center">
            <img src={founderImg} alt="Founder" className="w-32 h-32 object-cover rounded-full mb-4 border-4 border-[#E878B4]" />
            <h3 className="text-xl font-semibold text-[#973030]">Inioluwa Mobolorunduro</h3>
            <p className="text-[#E878B4] font-medium mb-2">Founder</p>
            <p className="text-gray-600 text-center text-sm">Visionary behind Project FSVE, empowering youths for a brighter future.</p>
          </div>
          <div className="flex flex-col items-center">
            <img src={chemistryImg} alt="Chemistry Teacher" className="w-32 h-32 object-cover rounded-full mb-4 border-4 border-[#E878B4]" />
            <h3 className="text-xl font-semibold text-[#973030]">Mr. Samuel Adeyemi</h3>
            <p className="text-[#E878B4] font-medium mb-2">Chemistry Teacher</p>
            <p className="text-gray-600 text-center text-sm">Inspiring students to love science and achieve academic success.</p>
          </div>
        </div>
      </div>
      <div>
        <EventCatalog />
      </div>
      {/* Testimonial Section */}
    <div className="w-full py-16 px-4" style={{ background: "#fff" }}>
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8 text-[#973030]">What Parents Are Saying</h2>
        <div className="relative flex flex-col items-center">
          <div className="bg-white rounded-xl shadow-lg p-8 min-h-[200px] w-full transition-all duration-700 flex flex-col items-center justify-center">
            <p className="text-lg text-gray-700 italic text-center mb-4 transition-all duration-700">
              "{testimonials[testimonialIndex].text}"
            </p>
            <span className="text-[#E878B4] font-semibold text-center">
              — {testimonials[testimonialIndex].name}
            </span>
          </div>
          {/* Dots for navigation */}
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                className={`w-3 h-3 rounded-full ${testimonialIndex === idx ? 'bg-[#973030]' : 'bg-[#E878B4] opacity-50'}`}
                onClick={() => setTestimonialIndex(idx)}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
      <Footer />
    </div>
    </div>
  );
}
