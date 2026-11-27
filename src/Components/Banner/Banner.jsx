import React from "react";
import bannerPng from "../../assets/banner.png";
import playPng from "../../assets/Play.png";
const Banner = () => {
    return (
        <div>
            <div className="flex justify-between items-center px-40 my-13">
                <div>
                    <h2 className="border btn btn-xs text-sm rounded-2xl p-3 bg-[#E1E7FF] text-[#9514FA] mb-3">
                        New: AI-Powered Tools Available
                    </h2>
                    <h1 className="text-6xl font-semibold mb-4">
                        Supercharge Your <br /> Digital Workflow
                    </h1>
                    <p className="text-[15px] mb-4.5">
                        Access premium AI tools, design assets, templates, and
                        productivity <br /> software—all in one place. Start
                        creating faster today. <br /> Explore Products
                    </p>
                    <button className="btn text-white bg-gradient-to-r from-violet-800 to-fuchsia-800 rounded-4xl font-normal mr-3">
                        Explore Products
                    </button>
                    <button className="btn btn-ghost hover:bg-violet-800 hover:text-white border-violet-700 text-violet-800 font-semibold rounded-4xl ">
                        <img src={playPng} alt="" /> Watch Demo
                    </button>
                </div>

                <div>
                    <img className="h-130" src={bannerPng} alt="" />
                </div>
            </div>
        </div>
    );
};

export default Banner;
