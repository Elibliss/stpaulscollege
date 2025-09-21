import React from 'react'
import Navbar from './component/navbar'
import Footer from './component/footer';

const Contact = () => {
    return (
        <div
            className="min-h-screen w-full flex flex-col"
            style={{
                background: `
                    linear-gradient(rgba(232,120,180,0.5), rgba(151,48,48,0.5)),
                    url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80')
                `,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            <Navbar />
            <div className="flex flex-1 items-center justify-center">
                <div className="max-w-xl w-full bg-white bg-opacity-90 rounded-xl shadow-lg p-8">
                    <h1 className="text-3xl font-bold text-[#973030] mb-6 text-center">Contact Us</h1>
                    <form className="space-y-5">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Name</label>
                            <input
                                type="text"
                                className="w-full border border-[#E878B4] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#E878B4]"
                                placeholder="Your Name"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Email</label>
                            <input
                                type="email"
                                className="w-full border border-[#E878B4] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#E878B4]"
                                placeholder="Your Email"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Message</label>
                            <textarea
                                className="w-full border border-[#E878B4] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#E878B4]"
                                rows={5}
                                placeholder="Type your message here..."
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-[#973030] text-white font-bold py-2 rounded hover:bg-[#E878B4] hover:text-[#973030] transition"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
            <Footer />
        </div>
       
    )
}

export default Contact;