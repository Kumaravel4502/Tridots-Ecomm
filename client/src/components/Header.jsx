import React from 'react';

const Header = () => {
   
    return (

        // <header className="bg-white sticky top-0 z-50 shadow-sm border-b border-gray-100">

        <header className="bg-white  shadow-sm border-b border-gray-100">
            <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
                <div className="w-full bg-white py-4 flex justify-center">
                    <div className="max-w-[970px] w-full h-[250px] mt-[-17px]">
                        <img src="../assets/images/TopImage.png" alt="Music Banner" className="w-full h-full object-cover" />
                    </div>
                </div>
                <div className="flex justify-between items-center py-5">
                    <div className="flex items-center flex-1">
                        <div className="relative group">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none ml-[-125px]">
                                <svg className="h-4 w-4 text-gray-400 group-focus-within:text-[#e21b22] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </span>
                            <input
                                type="text"
                                className="ml-[-127px] block w-64 pl-10 pr-3 py-2 border-b border-transparent focus:border-[#e21b22] leading-5 bg-transparent placeholder-gray-400 focus:outline-none sm:text-[11px]  font-medium tracking-widest transition-all"
                                placeholder="Search here..."
                            />
                        </div>
                    </div>

                    <div className="flex-shrink-0 flex items-center justify-center cursor-pointer transform hover:scale-102 transition-transform ml-[-170px]">
                        <img src="../assets/images/retaillogo.png" alt="India Retailing" className="w-[284px] h-[76.23px] object-contain" />
                    </div>


                    <div className="flex items-center justify-end flex-1 gap-6 mr-[-125px]">
                        <button className="bg-[#e21b22] font-bold text-white px-5 py-2.5 font-black text-[11px] uppercase  shadow">
                            Subscribe
                        </button>
                        <button className="text-[#111111] font-black text-[11px] uppercase font-bold  shadow px-5 py-2.5">
                            Sign In
                        </button>

                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
