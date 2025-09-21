import React from "react";
import { Link } from "react-router-dom";

const events = [
  {
    title: "Inter-House Sports Competition",
    date: "October 10, 2025",
    time: "9:00 AM - 3:00 PM",
    location: "School Sports Field",
    description: "A day of fun, teamwork, and athleticism as our houses compete in various sports events. Parents and guardians are welcome!",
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
    title: "Inter-House Sports Competition",
    date: "October 10, 2025",
    time: "9:00 AM - 3:00 PM",
    location: "School Sports Field",
    description: "A day of fun, teamwork, and athleticism as our houses compete in various sports events. Parents and guardians are welcome!",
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
  }
];

const EventCatalog = () => (
  <div className="max-w-6xl mx-auto py-16 px-4 bg-white rounded-xl my-10">
    <h2 className="text-3xl font-bold text-center mb-10 text-[#973030]">Event Catalog</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {events.map((event, idx) => (
        <div key={idx} className="bg-[#F9F9F9] rounded-xl shadow p-6 flex flex-col items-center">
          <img src={event.image} alt={event.title} className="w-full h-40 object-cover rounded-lg mb-4" />
          <h3 className="text-xl font-semibold text-[#973030] mb-1">{event.title}</h3>
          <p className="text-[#E878B4] font-medium mb-1">{event.date} | {event.time}</p>
          <p className="text-gray-600 text-sm mb-2">{event.location}</p>
          <p className="text-gray-700 text-center text-sm mb-4">{event.description}</p>
          <Link
            to="/events"
            className="bg-[#973030] text-white px-4 py-2 rounded hover:bg-[#E878B4] hover:text-[#973030] transition font-semibold text-center w-full"
          >
            Learn More
          </Link>
        </div>
      ))}
    </div>
  </div>
);

export default EventCatalog;