import React from "react";
import { FiShoppingCart } from "react-icons/fi";

const Navbar = ({ selectedCards, setSelectedCards }) => {
    return (
        <div>
            <div className="navbar bg-base-100 md:px-40 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div
                            tabIndex={0}
                            role="button"
                            className="btn btn-ghost lg:hidden"
                        >
                            <svg
                                aria-label="Menu"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                {" "}
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16"
                                />{" "}
                            </svg>
                        </div>
                        <ul
                            tabIndex={-1}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-40 p-2 shadow"
                        >
                            <li>
                                <a href="/">Products</a>
                            </li>
                            <li>
                                <a href="features">Features</a>
                            </li>
                            <li>
                                <a href="pricing">Pricing</a>
                            </li>
                            <li>
                                <a href="testimonials">Testimonials</a>
                            </li>
                            <li>
                                <a href="faq">FAQ</a>
                            </li>
                        </ul>
                    </div>
                    <a className=" text-2xl font-bold text-[#9514FA]">
                        DigiTools
                    </a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        <li>
                            <a href="/">Products</a>
                        </li>
                        <li>
                            <a href="features">Features</a>
                        </li>
                        <li>
                            <a href="pricing">Pricing</a>
                        </li>
                        <li>
                            <a href="testimonials">Testimonials</a>
                        </li>
                        <li>
                            <a href="faq">FAQ</a>
                        </li>
                    </ul>
                </div>
                <div className="navbar-end flex gap-5">
                    <div className="relative">
                        <FiShoppingCart className="text-2xl" />

                        <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                            {selectedCards.length}
                        </span>
                    </div>
                    <ul>
                        <li>Login</li>
                    </ul>
                    <button className="btn btn-xs bg-gradient-to-r from-violet-800 to-fuchsia-800 text-white p-4 rounded-4xl">
                        Get Started
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
