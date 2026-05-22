import React from 'react';

const BottomGrid = () => {
    const leadersInk = [
        {
            title: "Top 5 iconic Apple stores across the world by design",
            desc: "From a total of around 522 Apple stores across the world..",
            author: "Arundhati Roy",
            img: "../assets/images/AppleImg.png",
            profile: "../assets/images/AppleProfile1.png"
        },
        {
            title: "Rollercoaster ride of four retail industry IPOs",
            desc: "These companies created a lot of hype when they listed on the..",
            author: "Vikram Seth",
            img: "../assets/images/Trading.png",
            profile: "../assets/images/Ellipse2.png"
        },
        {
            title: "Uniqlo India's Success Mantra: Making headway..",
            desc: "Uniqlo, Asia's largest fashion retailer has managed to hit..",
            author: "Jhumpa Lahiri",
            img: "../assets/images/Dress.png",
            profile: "../assets/images/Ellipse3.png"
        }
    ];

    const research = [
        {
            title: "Human touchpoint is extremely important for us,",
            category: "FASHION",
            img: "../assets/images/HumanTouch.png",
            time: "5 min"
        },
        {
            title: "US denim brand Lee opens outlets in Sikar, Patna..",
            category: "BEAUTY",
            img: "../assets/images/Beauty.png"
        }
    ];

    const PaginationDots = () => (
        <div className="flex justify-center gap-1.5 mt-8">
            <span className="w-2 h-2 rounded-full bg-[#e21b22]" />
            {[...Array(5)].map((_, i) => (
                <span key={i} className="w-2 h-2 rounded-full bg-[#d9d9d9]" />
            ))}
        </div>
    );

    return (
        <div className="py-12 mb-10 ml-10 mr-10 mt-[-60px] text-[#2a2a2a]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                <div className="lg:col-span-8">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-[24px] font-semibold text-[#111111] leading-none">
                            <span className="border-b-[3px] border-[#e21b22] pb-1">Le</span>aders Ink
                        </h2>
                        <a href="#" className="text-[13px] font-medium text-[#888888] flex items-center gap-0.5">
                            See more <span className="text-[16px] leading-none">›</span>
                        </a>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {leadersInk.map((item, idx) => (
                            <div
                                key={idx}
                                className="flex flex-col overflow-hidden rounded-[8px] border border-[#e8e8e8] bg-white"
                            >
                                <div className="relative h-[160px] w-full overflow-hidden">
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="px-4 pt-3.5 pb-4">
                                    <div className="flex gap-2.5 items-start">
                                        <img
                                            src={item.profile}
                                            alt={item.author}
                                            className="w-[34px] h-[34px] rounded-full object-cover flex-shrink-0"
                                        />
                                        <h4 className="font-bold text-[14px] text-[#111111] leading-[1.35]">
                                            {item.title}
                                        </h4>
                                    </div>
                                    <p className="text-[12px] text-[#777777] leading-[1.5] line-clamp-2 mt-2.5">
                                        {item.desc}
                                    </p>
                                    <p className="text-[11px] font-semibold text-[#111111] mt-2.5">
                                        {item.author}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <PaginationDots />
                </div>

                <div className="lg:col-span-4">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-[24px] font-semibold text-[#111111] leading-none">
                            <span className="border-b-[3px] border-[#e21b22] pb-1">Re</span>search
                        </h2>
                        <a href="#" className="text-[13px] font-medium text-[#888888] flex items-center gap-0.5 ">
                            See more <span className="text-[16px] leading-none">›</span>
                        </a>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {research.map((item, idx) => (
                            <div
                                key={idx}
                                className="flex flex-col overflow-hidden rounded-[8px] border border-[#e8e8e8] bg-white"
                            >
                                <div className="relative h-[200px] w-full overflow-hidden">
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover"
                                    />
                                    {item.time && (
                                        <div className="absolute bottom-0 left-0 flex items-center gap-1.5 bg-[#00000055] px-2.5 py-1.5 rounded-tr-[4px]">
                                            <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[8px] border-l-white border-b-[5px] border-b-transparent ml-0.5" />
                                            <span className="text-[10px] font-medium text-white leading-none">
                                                {item.time}
                                            </span>
                                        </div>
                                    )}
                                </div>
                                <div className="px-4 pt-3.5 pb-4 flex flex-col flex-1">
                                    <h4 className="text-[14px] font-medium text-[#666666] leading-[1.4] line-clamp-3 mb-auto">
                                        {item.title}
                                    </h4>
                                    <span className="text-[11px] font-bold text-[#e21b22] uppercase  mt-3">
                                        {item.category}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <PaginationDots />
                </div>

            </div>
        </div>
    );
};

export default BottomGrid;
