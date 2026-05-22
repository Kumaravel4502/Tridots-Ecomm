import React from 'react';

const MiddleGrid = () => {
    const items = [
        { title: "Fashion brand icons: Shailesh Chaturvedi of Arvind Fashions", img: "../assets/images/Hero3.png" },
        { title: "DLF creating new retail space in Delhi for France's Galeries Lafayette", img: "../assets/images/MG1.png" },
        { title: "PE firm Carlyle offloads entire, Carlyle through its special-purpose", img: "../assets/images/MG2.png" },
        { title: "How AI is enhancing stores, How AI is enhancing stores", img: "../assets/images/MG3.png" },
        { title: "Shilpa Shetty Kundra invests, Kisankonnect is at Rs 120 crore", img: "../assets/images/MG4.png" }
    ];

    const TrendingData = ["Rahul Gandhi In Manipur", "Meta", "E-Commerce", "Fashion", "Live Cricket Score", "Adipurush", "Sushant Singh Rajputdeath Case", "Myntra Launches", "E-Commerce", "Live Cricket Score"]

    return (
        <section className="mb-12 ml-10 mr-10">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 border-b border-gray-100 pb-10">
                {items.map((item, idx) => (
                    <div key={idx} className=" group">
                        <div className="relative h-[130px] overflow-hidden mb-3 rounded-md border border-[#ebebeb]">
                            <img src={item.img} alt={item.title} className="w-full h-full object-cover " />
                            <div className="absolute left-2 bottom-2 w-6 h-6 bg-white/95 border border-[#d8d8d8] flex items-center justify-center rounded-sm">
                                <span className="text-[10px] text-[#8a8a8a] font-bold">||</span>
                            </div>
                        </div>
                        <h4 className="font-semibold text-[14px] text-[#2f2f2f] ">
                            {item.title}
                        </h4>
                    </div>
                ))}
            </div>

            <div className="mt-3">
                <div className="flex items-center justify-between mb-5">
                    <h3 className="text-[22px] font-bold text-[#111111]">
                        <span className="border-b-2 border-[#e21b22] pb-1">Tr</span>ending
                    </h3>
                </div>

                <div className="flex items-center gap-2 pb-2">
                    <div className="flex gap-2 flex-grow">
                        {TrendingData.map((tag, idx) => (
                            <div key={idx} className="whitespace-nowrap px-4 py-2 border border-gray-200 rounded-md text-[13px] text-gray-600 font-medium ">
                                {tag}
                            </div>
                        ))}
                    </div>

                    <div className="flex gap-1 ml-4 shadow-sm h-[38px]">
                        <button className="p-2 border border-gray-200 rounded-l-md  flex items-center justify-center w-10">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button className="p-2 border border-gray-200 rounded-r-md  flex items-center justify-center w-10">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MiddleGrid;
