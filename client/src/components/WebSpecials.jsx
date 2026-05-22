import React from "react";

const WebSpecials = () => {
    const bulletins = [
        "Cinema Industry welcomes lowering GST rates",
        "Patanjali Ayurved to sell 7% stake in Patanjali",
        "Select Citywalk opens 4 new stores in June",
        "Govt imposes import restrictions on certain gold",
        "Joom Marketplace offers a global window for sellers",
    ];

    const bulletins2 = [
        "B2B managed marketplace The Yarn",
        "Sequoia Capital exits Go Fashion",
        "B2B managed marketplace The Yarn",
        "Sequoia Capital exits Go Fashion",

    ];



    return (
        <section className="mb-8 ml-10">
            <h2 className="text-[32px] font-semibold text-[#2a2a2a] leading-none mb-10">
                <span className="border-b-2 border-[#e21b22] pb-1">W</span>ebSpecials
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 ">
                <div className="lg:col-span-4">
                    <div className="relative overflow-hidden rounded-md h-[200px] min-h-[250px] border border-[#e8e8e8]">
                        <img
                            src="../assets/images/RahulGandhiImage.png"
                            alt="Web Special"
                            className="w-[507px] h-[252px] object-cover"
                        />
                        <div className="absolute inset-0 flex flex-col justify-end p-4">
                            <h3 className="text-[18px] font-semibold text-white leading-[1.15]">
                                Rahul Gandhi In Manipur: Chopper Ride After Women Protesters
                                Surround Car
                            </h3>
                            <p className="text-[#d7d7d7] text-[12px] mt-1 mb-[-10px]">Rahul Gandhi</p>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-4 bg-white rounded-md border border-[#ececec] h-[200px] min-h-[255px] p-2">
                    <ul className="divide-y divide-[#ececec]">
                        {bulletins.map((item, idx) => (
                            <li key={idx} className="flex gap-3px-4 py-3">
                                <span className="text-[#d22] font-bold text-[14px] pr-2">◦</span>
                                <span className="text-[16px] font-medium text-[#2f2f2f]">
                                    {item}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="lg:col-span-4 h-[200px] min-h-[255px] w-[430px]">
                    <div className=" rounded-md overflow-hidden relative h-full flex flex-col items-center justify-center border border-[#e8e8e8]">
                        <span className="absolute top-2 right-4 text-[10px] text-[#9d9d9d] font-medium">
                            - Advertisement -
                        </span>
                        <img src="../assets/images/scooter.png" alt="Scooter Ad" className="w-[400px] h-full object-cover" />

                    </div>
                </div>
            </div>
            <hr className=" mt-5 mb-4 border-gray-200"  />
 <div className="lg:col-span-4 bg-white rounded-md w-[870px] ">
                    <ul className="flex justify-between items-center">
                        {bulletins2.map((item, idx) => (
                            <li key={idx} className="flex gap-3px-4 py-3">
                                <span className="text-[#d22] font-bold text-[14px] pr-2">◦</span>
                                <span className="text-[16px] font-medium text-[#2f2f2f]">
                                    {item}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
        </section>
    );
};

export default WebSpecials;
