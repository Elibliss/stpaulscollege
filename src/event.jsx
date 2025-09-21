import React from 'react'
import Navbar from './component/navbar'

const events = [
  {
    title: "Inter-House Sports Competition",
    date: "October 10, 2025",
    time: "9:00 AM - 3:00 PM",
    location: "School Sports Field",
    description: "Join us for a day of fun, teamwork, and athleticism as our houses compete in various sports events. Parents and guardians are welcome!",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Science & Art Exhibition",
    date: "November 5, 2025",
    time: "10:00 AM - 2:00 PM",
    location: "School Auditorium",
    description: "Experience creativity and innovation as students showcase their science projects and art masterpieces. Open to all students and families.",
    image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Cultural Day",
    date: "December 2, 2025",
    time: "11:00 AM - 4:00 PM",
    location: "School Grounds",
    description: "Celebrate our diverse heritage with music, dance, food, and traditional attire. Everyone is encouraged to participate!",
    image: "https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=600&q=80"
  },
   {
    title: "Cultural Day",
    date: "December 2, 2025",
    time: "11:00 AM - 4:00 PM",
    location: "School Grounds",
    description: "Celebrate our diverse heritage with music, dance, food, and traditional attire. Everyone is encouraged to participate!",
    image: "https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=600&q=80"
  }
];

const Event = () => {
  return (
    <div className="min-h-screen w-full flex flex-col">
      <Navbar />
      <div className="flex-1 flex flex-col w-screen mt-20 items-center justify-center py-12 px-4">
        <h1
          className="text-5xl md:text-6xl font-extrabold text-center mb-10"
          style={{
            color: "#973030",
            letterSpacing: "2px",
            background: "linear-gradient(90deg, #E878B4 0%, #973030 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}
        >
          Events
        </h1>
        <div className="grid md:grid-cols-2 gap-10 w-full max-w-5xl">
          {events.map((event, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-xl mx-auto flex flex-col md:flex-row w-full max-w-xl"
              style={{ border: '2px solid #973030' }}
            >
              <img
                src={event.image}
                alt={event.title}
                className="w-full md:w-1/3 h-48 object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none"
              />
              <div className="p-6 flex-1 flex flex-col">
                <h2 className="text-2xl font-bold text-[#973030] mb-2">{event.title}</h2>
                <p className="text-gray-600 mb-1"><span className="font-semibold">Date:</span> {event.date}</p>
                <p className="text-gray-600 mb-1"><span className="font-semibold">Time:</span> {event.time}</p>
                <p className="text-gray-600 mb-2"><span className="font-semibold">Location:</span> {event.location}</p>
                <p className="text-gray-700 mb-4">{event.description}</p>
                <button className="mt-auto bg-[#973030] text-white px-4 py-2 rounded hover:bg-[#E878B4] hover:text-[#973030] transition font-semibold border border-[#973030]">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Event;