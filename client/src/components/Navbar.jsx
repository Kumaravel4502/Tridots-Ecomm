import React from 'react'

const Navbar = () => {
    const mainNav = ["Home", "Categories", "IR Prime", "Events", "Bookstore", "Newsletter", "Video"];

    const subNav = ["Fashion & Lifestyle", "Beauty & Wellness", "Food & Beverage", "Consumer Durables & IT", "Entertainment", "Home Decor & Furnishing", "Specialty Retail"];

    return (
        <nav className="bg-white ">
            <div className="max-w-[1280px] mx-auto px-6 lg:px-5">
                <div className="flex justify-between items-center h-16 ml-[-110px]">
                    <div className="flex items-center flex-shrink-0">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </div>

                    <div className="hidden md:flex md:space-x-8 ml-[50px]">
                        {mainNav.map((item, index) => (
                            <a key={index} href="#" className={`${item === "Home" ? "text-[#e21b22]" : "text-gray-900"} px-3 py-2 rounded-md text-sm font-bold`}>{item}</a>
                        ))}
                    </div>

                    <div className="text-gray-500 text-[13px] font-lato font-medium flex items-center gap-2 mr-[-110px] w-[147px] h-[18px]">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        Friday, 30 June 2023
                    </div>
                </div>

            </div>
            <div className=" w-full mx-auto px-4 sm:px-6 lg:px-8 py-3 overflow-x-auto whitespace-nowrap mt-[-10px]">
                <div className="flex gap-4 justify-center items-center ">
                    {subNav.map((item, index) => (
                        <>
                            <a href="#" className="text-[12px] font-medium text-gray-600">
                                {item}
                            </a>
                            {index < subNav.length - 1 && (
                                <span className="text-[#e21b22] text-[8px]">•</span>
                            )}
                        </>
                    ))}
                </div>
            </div>
        </nav>
    )
}

export default Navbar