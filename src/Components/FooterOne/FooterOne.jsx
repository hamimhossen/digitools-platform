import React from "react";

const FooterOne = () => {
    return (
        <div>
            <div className="text-center md:p-18 p-12 bg-gradient-to-r from-violet-800 to-fuchsia-800">
                <h2 className="text-3xl text-white font-medium mb-4">
                    Ready To Transform Your Workflow?
                </h2>
                <p className="text-gray-300 text-xs mb-7">
                    Join thousands of professionals who are already using
                    Digitools to work smarter. <br /> Start your free trial
                    today.
                </p>
                <div className="flex gap-3 justify-center mb-4">
                    <button className="btn rounded-3xl border-none text-violet-600 text-sm">
                        Explore Products
                    </button>
                    <button className="rounded-3xl border px-6 text-gray-200 text-sm border-gray-300">
                        View Pricing
                    </button>
                </div>
                <p className="text-gray-300 text-xs">
                    14-day free trial • No credit card required • Cancel anytime
                </p>
            </div>
        </div>
    );
};

export default FooterOne;
