import React from 'react'
import Navbar from './component/navbar'
import Footer from './component/footer'
import { Link } from 'react-router-dom'

const Result = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex w-screen flex-col">
            <Navbar />
            <div className="flex flex-1 justify-center w-full mt-20 py-16 px-4">
                <div className="bg-white rounded-xl shadow-lg p-8 w-full mx-10 lg:mx-100 md:mx-50 max-w-md">
                    <h2 className="text-2xl font-bold text-center mb-6"
                        
                        style={{
                                        color: "#973030",
                                        letterSpacing: "2px",
                                        background: "linear-gradient(90deg, #E878B4 0%, #973030 100%)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent"
                                    }}
                    >Check Your Result</h2>
                    {/* Reg Number and Class Form */}
                    <form className="space-y-4 mx-auto mb-6">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Registration Number</label>
                            <input
                                type="text"
                                className="w-full border border-[#E878B4] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#E878B4]"
                                placeholder="Enter your registration number"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Class</label>
                            <select
                                className="w-full border border-[#E878B4] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#E878B4]"
                                defaultValue=""
                            >
                                <option value="" disabled>Select your class</option>
                                <option value="JSS1">JSS1</option>
                                <option value="JSS2">JSS2</option>
                                <option value="JSS3">JSS3</option>
                                <option value="SS1">SS1</option>
                                <option value="SS2">SS2</option>
                                <option value="SS3">SS3</option>
                            </select>
                        </div>
                    </form>
                    {/* Token Form */}
                    <form className="space-y-4 mb-6">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Token</label>
                            <input
                                type="text"
                                className="w-full border border-[#E878B4] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#E878B4]"
                                placeholder="Enter your result token"
                            />
                        </div>
                    </form>
                    {/* See Result Button */}
                    <button className="w-full bg-[#973030] text-white font-bold py-2 rounded hover:bg-[#E878B4] hover:text-[#973030] transition mb-4">
                        See Result
                    </button>
                    {/* Admin Login Link */}
                    <div className="text-center">
                        <Link to="/admin-login" className="text-[#973030] hover:text-[#E878B4] font-semibold hover:underline">
                            Admin Login
                        </Link>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Result