import React from 'react';

const VideoWall = () => {


    return (
        <section className="bg-[#2a2a2a] text-white py-10 px-8 mt-[-60px] mb-1">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-[600] uppercase  border-b-2 border-[#e21b22] pb-1 inline-block">IR Video Wall</h2>
                    <a href="#" className="text-xs font-bold text-gray-300 hover:text-white flex items-center gap-1">
                        See more <span className="text-[10px]">›</span>
                    </a>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-6 relative  overflow-hidden rounded-xl h-[450px]">
                        <img src="../assets/images/reebook.png" alt="Reebok store" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/20  "></div>
                        <div className="absolute bottom-6 left-6 flex flex-col items-start gap-4">
                            <div className="w-10 h-6 bg-white/90 rounded flex items-center justify-center">
                                <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-black border-b-[6px] border-b-transparent ml-1"></div>
                            </div>
                            <h3 className="text-2xl font-medium ">Reebok opens store at Lulu Mall, Lucknow</h3>
                        </div>
                    </div>

                    <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-3 gap-6 mr-[-40px]">
                        <div className="space-y-6">
                            <h4 className="text-[15px] font-medium  border-b-2 border-[#e21b22] pb-1 inline-block uppercase ">Retail With Rasul</h4>
                            <div className="space-y-4">
                                <div className="">
                                    <div className="relative rounded-lg overflow-hidden h-28 mb-2">
                                        <img src="../assets/images/Gold.png" alt="Retail" className="w-full h-full object-cover" />
                                        <div className="absolute bottom-2 left-2 w-10 h-6 bg-white/90 rounded flex items-center justify-center">
                                            <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-black border-b-[4px] border-b-transparent ml-0.5"></div>
                                        </div>
                                    </div>
                                    <p className="text-[10px] font-medium leading-tight line-clamp-2">Senco Gold IPO subscribed 69% on first day of subscription</p>
                                </div>
                                <div className="">
                                    <div className="relative rounded-lg overflow-hidden h-28 mb-2">
                                        <img src="../assets/images/IndiaD2C.png" alt="Retail" className="w-full h-full object-cover" />
                                        <div className="absolute bottom-2 left-2 w-10 h-6 bg-white/90 rounded flex items-center justify-center">
                                            <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-black border-b-[4px] border-b-transparent ml-0.5"></div>
                                        </div>
                                    </div>
                                    <p className="text-[10px] font-medium leading-tight line-clamp-2">India D2C Summit & Awards 2023 Trailblazing Brands and Professionals</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <h4 className="text-[15px] font-medium  border-b-2 border-[#e21b22] pb-1 inline-block uppercase ">The Store</h4>
                            <div className="space-y-4">
                                <div className="">
                                    <div className="relative rounded-lg overflow-hidden h-28 mb-2">
                                        <img src="../assets/images/Watch.png" alt="Store" className="w-full h-full object-cover" />
                                        <div className="absolute bottom-2 left-2 w-10 h-6 bg-white/90 rounded flex items-center justify-center">
                                            <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-black border-b-[4px] border-b-transparent ml-0.5"></div>
                                        </div>
                                    </div>
                                    <p className="text-[10px] font-medium leading-tight line-clamp-2">Fastrack Smart onboards Ranveer Singh as brand ambassador</p>
                                </div>
                                <div className="">
                                    <div className="relative rounded-lg overflow-hidden h-28 mb-2">
                                        <img src="../assets/images/Dress.png" alt="Store" className="w-full h-full object-cover" />
                                        <div className="absolute bottom-2 left-2 w-10 h-6  bg-white/90 rounded flex items-center justify-center">
                                            <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-black border-b-[4px] border-b-transparent ml-0.5"></div>
                                        </div>
                                    </div>
                                    <p className="text-[10px] font-medium leading-tight line-clamp-2">Planet Fashion by ABFRL opens 2 outlets in Mumbai</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <h4 className="text-[15px] font-medium border-b-2 border-[#e21b22] pb-1 inline-block uppercase ">IR Studio</h4>
                            <div className="space-y-4">
                                <div className="">
                                    <div className="relative rounded-lg overflow-hidden h-28 mb-2">
                                        <img src="../assets/images/LivingRoom.png" alt="Studio" className="w-full h-full object-cover" />
                                        <div className="absolute bottom-2 left-2 w-10 h-6 bg-white/90 rounded flex items-center justify-center">
                                            <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-black border-b-[4px] border-b-transparent ml-0.5"></div>
                                        </div>
                                    </div>
                                    <p className="text-[10px] font-medium leading-tight line-clamp-2">Zoca Cafe launches outlet in Bengaluru</p>
                                </div>
                                <div className="">
                                    <div className="relative rounded-lg overflow-hidden h-28 mb-2">
                                        <img src="../assets/images/newsImg1.png" alt="Studio" className="w-full h-full object-cover" />
                                        <div className="absolute bottom-2 left-2 w-10 h-6 bg-white/90 rounded flex items-center justify-center">
                                            <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-black border-b-[4px] border-b-transparent ml-0.5"></div>
                                        </div>
                                    </div>
                                    <p className="text-[10px] font-medium leading-tight line-clamp-2">Unwrapping the Archies' reinvention plan</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VideoWall;
