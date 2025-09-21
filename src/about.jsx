import React from 'react'
import Navbar from './component/navbar'
import Footer from './component/footer';

const About = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-4xl mx-auto mt-16 bg-white rounded-xl p-10 shadow-lg">
                <h1 className="text-4xl font-extrabold text-[#973030] mb-8 text-center">About St Pauls College</h1>
                
                {/* Mission Section */}
                <section className="mb-10">
                    <h2 className="text-2xl font-bold text-[#E878B4] mb-3 text-center">Our Mission</h2>
                    <p className="text-gray-700 text-xl text-center">
                        St Pauls College is committed to nurturing excellence, character, and leadership in every student. 
                        Our mission is to provide a holistic education that empowers students to achieve their full potential, 
                        both academically and personally.
                    </p>
                </section>
                
                {/* Our Approach Section */}
                <section className="mb-10">
                    <h2 className="text-2xl font-bold text-[#E878B4] mb-3 text-center">Our Approach</h2>
                    <p className="text-gray-700 text-xl text-center">
                        We foster a safe, supportive, and inspiring environment where students are encouraged to 
                        explore their talents, develop critical thinking skills, and become responsible citizens. 
                        Our dedicated staff and vibrant community work together to ensure every child receives the guidance and 
                        opportunities they need to succeed in a rapidly changing world.
                    </p>
                </section>
                
                {/* Our Promise Section */}
                <section>
                    <h2 className="text-2xl font-bold text-[#E878B4] mb-3 text-center">Our Promise</h2>
                    <p className="text-gray-700 text-xl text-center">
                        At St Pauls College, we don’t just educate minds—we build futures.
                    </p>
                </section>
            </div>
            <Footer />
        </div>
    )
}

export default About;