import React from "react";

const PricingCard = () => {
    return (
        <div>
            <div className="mb-18">
                <h2 className="text-center text-3xl md:px-0 px-6 font-bold mb-3">
                    Simple, Transparent Pricing
                </h2>
                <p className="text-center md:px-0 px-6 text-xs text-gray-500 mb-7">
                    Choose the plan that fits your needs. Upgrade or downgrade
                    anytime.
                </p>
                <div className="grid md:grid-cols-3 grid-cols-1 md:px-40 px-6 gap-6">
                    <div className="card bg-gray-100 shadow-sm">
                        <div className="card-body">
                            <div className="mb-2">
                                <h2 className="text-2xl font-semibold mb-1">
                                    Starter
                                </h2>
                                <p className="text-gray-500">
                                    Perfect for getting started
                                </p>
                            </div>
                            <p className="text-xs">
                                <span className="font-bold text-2xl mb-0">
                                    $0
                                </span>
                                /Month
                            </p>
                            <ul className="mt-3 flex flex-col gap-2 text-xs text-gray-500">
                                <li>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-4 me-2 inline-block text-success"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                    <span>Access to 10 free tools</span>
                                </li>
                                <li>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-4 me-2 inline-block text-success"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                    <span>Basic templates</span>
                                </li>
                                <li>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-4 me-2 inline-block text-success"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                    <span>Community Support</span>
                                </li>
                                <li>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-4 me-2 inline-block text-success"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                    <span>1 Project per month</span>
                                </li>
                            </ul>
                            <div className="mt-6">
                                <button className="btn text-white bg-gradient-to-r from-violet-800 to-fuchsia-800 btn-block rounded-3xl font-normal">
                                    Get Started Free
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="card bg-gradient-to-r from-violet-800 to-fuchsia-800 shadow-sm">
                        <div className="card-body">
                            <span className="badge badge-xs font-medium py-3 rounded-2xl bg-amber-100 border-none badge-warning self-center absolute -top-3">
                                Most Popular
                            </span>
                            <div className="mb-2 text-white">
                                <h2 className="text-2xl font-semibold mb-1 text-gray-300">
                                    Pro
                                </h2>
                                <p className="text-gray-300">
                                    Best for Professionals
                                </p>
                            </div>
                            <p className="text-xs text-white">
                                <span className="font-bold text-2xl">$29</span>
                                /Month
                            </p>
                            <ul className="mt-3 flex flex-col gap-2 text-xs text-gray-300 ">
                                <li>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-4 me-2 inline-block text-white"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                    <span>Access to all premium tools</span>
                                </li>
                                <li>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-4 me-2 inline-block text-white"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                    <span>Unlimited templates</span>
                                </li>
                                <li>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-4 me-2 inline-block text-white"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                    <span>Priority Support</span>
                                </li>
                                <li>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-4 me-2 inline-block text-white"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                    <span>Unlimited Projects</span>
                                </li>
                            </ul>
                            <div className="mt-6">
                                <button className="btn text-violet-800 bg-white btn-block rounded-3xl font-medium border-none">
                                    Start Pro Trial
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="card bg-gray-100 shadow-sm">
                        <div className="card-body">
                            <div className="mb-2">
                                <h2 className="text-2xl font-semibold mb-1 ">
                                    EnterPrice
                                </h2>
                                <p className="text-gray-500">
                                    For teams and businesses
                                </p>
                            </div>
                            <p className="text-xs">
                                <span className="font-bold text-2xl">$99</span>
                                /Month
                            </p>
                            <ul className="mt-3 flex flex-col gap-2 text-xs text-gray-500">
                                <li>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-4 me-2 inline-block text-success"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                    <span>Everything in pro</span>
                                </li>
                                <li>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-4 me-2 inline-block text-success"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                    <span>Team collaboration</span>
                                </li>
                                <li>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-4 me-2 inline-block text-success"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                    <span>Custom integrated</span>
                                </li>
                                <li>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-4 me-2 inline-block text-success"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                    <span>Dedicated support</span>
                                </li>
                            </ul>
                            <div className="mt-6">
                                <button className="btn text-white bg-gradient-to-r from-violet-800 to-fuchsia-800 btn-block rounded-3xl font-normal">
                                    Contact Sales
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PricingCard;
