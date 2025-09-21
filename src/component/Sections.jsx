import React from "react";


const Sections = (prop) => {
    return(
        <div>
            <div className="grid grid-cols-1 gap-1 md:grid-cols-2 w-full p-10  items-center">
                <div>
                    <h4 className="text-[#973030] font-bold text-15 mb-5">{prop.head}</h4>
                    <p className="text-black text-[13px] w-[400px] md:w-[450px] lg:w-[550px] md:text-[16px]">{prop.text}</p>
                    <button className="text-center mt-7 mx-auto mb-10 bg-[#973030] text-white font-bold p-2 rounded-xl">{prop.bt}</button>
                </div>
                <div>
                    <img className="md:w-[900px] md:h-[400px] " src={prop.image}></img>
                </div>
            </div>
        </div>
    )
}
export default Sections;