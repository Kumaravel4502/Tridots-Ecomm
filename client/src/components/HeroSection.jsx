import React from 'react';

const HeroSection = () => {

    const latestNews = [
        {
            title: "Unwrapping the Archies' reinvention plan",
            img: "../assets/images/newsImg1.png"
        },
        {
            title: "How AI is enhancing stores, How AI is enhancing stores",
            img: "../assets/images/newsImg2.png"
        }
    ];

    const sidebarStories = [
        { title: "Wow! Momo Foods enters Bhopal with Wow!", category: "SELECT CITYWALK", img: "../assets/images/Hero1.png" },
        { title: "KFC opens another outlet in Punjab KFC opens another outlet in Punjab", category: "FOOD & BEVERAGE", img: "../assets/images/Hero2.png" },
        { title: "FNP (Ferns N Petals) appoints Ashish Goel", category: "SELECT CITYWALK", img: "../assets/images/Hero3.png" }
    ];

    return (
        <div className="max-w-[1000px] mx-auto px-4 lg:px-8 py-10 ml-[15px] mt-[-20px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8">
                    <div className="relative rounded-lg overflow-hidden ">
                        <img
                            src="../assets/images/RahulGandhiImage.png"
                            alt="Hero"
                            className="w-[599px] h-[347px] object-cover"
                        />
                        <div className="absolute "></div>
                        <div className="absolute bottom-0 left-0 p-6 text-white w-full">
                            <span className="bg-[#e21b22] px-2 py-0.5 text-[10px] font-black uppercase  mb-2 inline-block">In Focus</span>
                            <h2 className="text-[21px] md:text-[21px] font-semibold leading-tight  max-w-2xl">
                                Rahul Gandhi In Manipur: Chopper Ride After Women Protesters Surround Car
                            </h2>
                            <p className="text-gray-300 text-sm font-medium flex items-center gap-3 mb-[-10px]">
                                <span className="w-6 h-[1px] bg-gray-500 "></span> Rahul Gandhi
                            </p>
                        </div>
                    </div>

                    <div className="mt-10 space-y-8">
                        {sidebarStories.map((story, idx) => (
                            <div key={idx} className="flex flex-col md:flex-row items-center gap-6 border-b border-gray-100 pb-8">
                                <div className="w-full md:w-48 h-32 overflow-hidden rounded-lg flex-shrink-0">
                                    <img src={story.img} alt={story.title} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex flex-col flex-grow">
                                    <span className="text-[10px] font-black text-[#e21b22] uppercase mb-2">{story.category}</span>
                                    <h4 className="font-semibold text-lg md:text-xl text-[#111111] ">
                                        {story.title}
                                    </h4>
                                    <div className="flex items-center gap-4 mt-3 text-[11px] text-gray-500 font-bold uppercase ">
                                        <span># Citywalk</span>
                                        <span># reel stories podcast</span>
                                    </div>
                                </div>
                                <div className="hidden md:block">
                                    <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="lg:col-span-4">
                    <div className="">
                        <div className="mb-8">
                            <h3 className="text-[20px] font-semibold text-[#111111] inline-block">
                                <span className="border-b-2 border-[#e21b22] pb-1">La</span>test News
                            </h3>
                        </div>

                        <div className="space-y-10">
                            {latestNews.map((news, idx) => (
                                <div key={idx} className=" group">
                                    <div className="overflow-hidden rounded-lg mb-4 shadow-sm h-48 w-[350px]">
                                        <img src={news.img} alt={news.title} className="w-full h-full object-cover " />
                                    </div>
                                    <h4 className="font-semibold text-lg text-[#111111] w-[350px] ">
                                        {news.title}
                                    </h4>
                                </div>
                            ))}

                            <div className="space-y-8 pt-4 border-t border-gray-100">
                                <div className=" group">
                                    <h4 className="font-semibold text-[15px] mb-2 text-[#111111]   ">
                                        Croma opens 58 outlets in 2023, Croma retails more than 16,000
                                    </h4>
                                    <p className="text-sm text-gray-500  ">
                                        These companies created a lot of hype when they listed on the stock market...
                                    </p>
                                </div>
                                <div className=" group">
                                    <h4 className="font-semibold text-[15px] mb-2 text-[#111111]   ">
                                        Select Citywalk opens 4 new stores in June
                                    </h4>
                                    <p className="text-sm text-gray-500  ">
                                        These companies created a lot of hype when they listed on the stock market...
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
