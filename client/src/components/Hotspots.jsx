import React from 'react';

const Hotspots = () => {
    const hotspots = [
        {
            category: "HOTSPOTS",
            title: "Luxury hotspots: Why high-end brands are flocking to...",
            img: "../assets/images/HotspotsImg1.png",

            color: "text-red-600"
        },
        {
            category: "AI",
            title: "5 ways to leverage AI for retail growth",
            img: "../assets/images/HotspotsImg2.png",
            color: "text-red-600"
        },
        {
            category: "SHIPPING",
            title: "Reliance to open 250 Azorte stores by 2024",
            img: "../assets/images/HotspotsImg3.png",
            color: "text-red-600"
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 mt-5 bg-gray-100 p-4">
                    {hotspots.map((item, idx) => (
                <div key={idx} className="bg-white rounded-lg p-3  border border-gray-100 flex gap-4 items-center">
                    <div className="w-25 h-20 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={item.img} alt={item.category} className="w-full h-full object-cover " />
                            </div>
                            <div>
                        <span className={`text-[14px] font-semibold font-black uppercase tracking-tighter ${item.color}`}>{item.category}</span>
                        <h3 className="text-[16px] font-black leading-tight mt-0.5 line-clamp-2 text-[#111111] font-medium ">
                                    {item.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
    );
};

export default Hotspots;
