import React from "react";


const SectionsTwo = (prop) => {
    return(
        <div>
            <div className="grid grid-cols-1 gap-20 bg-[#973030] md:grid-cols-2 w-full p-10  items-center">
                
                <div>
                    <img className="md:w-[900px] md:h-[400px] " src={prop.image}></img>
                </div>
                
                <div>
                    <h4 className="text-[#fff] font-bold text-15 mb-5">{prop.head}</h4>
                    <p className="text-[#fff] text-[#fff] text-[13px] w-[400px] md:w-[450px] lg:w-[550px] md:text-[16px]">{prop.text}</p>
                    <button className="text-center mt-7 mx-auto mb-10 bg-[rgba(232,120,180,0.8)] text-white font-bold p-2 rounded-xl">{prop.bt}</button>
                </div>
               
            </div>
        </div>
    )
}
export default SectionsTwo;