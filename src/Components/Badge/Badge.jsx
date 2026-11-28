import React from "react";

const Badge = () => {
    return (
        <div>
            <div className="flex justify-center items-center md:gap-30 gap-5 bg-gradient-to-r from-violet-800 to-fuchsia-800 py-7 mb-18">
                <div className="text-center text-white">
                    <p className="text-4xl font-semibold mb-2">50K+</p>
                    <p className="text-gray-300">Active Users</p>
                </div>
                <span className="h-12 w-px bg-white/40"></span>
                <div className="text-center text-white">
                    <p className="text-4xl font-semibold mb-2">200+</p>
                    <p className="text-gray-300">Premium Tools</p>
                </div>
                <span className="h-12 w-px bg-white/40"></span>
                <div className="text-center text-white">
                    <p className="text-4xl font-semibold mb-2">4.9</p>
                    <p className="text-gray-300">Rating</p>
                </div>
            </div>
        </div>
    );
};

export default Badge;
