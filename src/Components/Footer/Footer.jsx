import React from "react";
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoFacebook } from "react-icons/io";
import { TbBrandInstagramFilled } from "react-icons/tb";

const Footer = () => {
    return (
        <div>
            <div className="bg-[#101727] md:px-40 px-6">
                <div className="flex md:flex-row flex-col justify-between py-16">
                    <div>
                        <h2 className="text-3xl font-medium mb-3 text-white">
                            DigiTools
                        </h2>
                        <p className="text-[14px] text-gray-400 md:mb-0 mb-4">
                            Premium digital tools for creators, <br />{" "}
                            professionals, and businesses. Work smarter <br />{" "}
                            with our suite of powerful tools.
                        </p>
                    </div>
                    <div>
                        <h2 className="text-lg text-gray-200 mb-1">Product</h2>
                        <ul className="text-gray-400 text-[14px] md:mb-0 mb-4">
                            <li className="mb-1">Features</li>
                            <li className="mb-1">Pricing</li>
                            <li className="mb-1">Templates</li>
                            <li className="mb-1">Integrations</li>
                        </ul>
                    </div>
                    <div>
                        <h2 className="text-lg text-gray-200 mb-1">Company</h2>
                        <ul className="text-gray-400 text-[14px] md:mb-0 mb-4">
                            <li className="mb-1">About</li>
                            <li className="mb-1">Blog</li>
                            <li className="mb-1">Careers</li>
                            <li className="mb-1">Press</li>
                        </ul>
                    </div>
                    <div>
                        <h2 className="text-lg text-gray-200 mb-1">
                            Resources
                        </h2>
                        <ul className="text-gray-400 text-[14px] md:mb-0 mb-4">
                            <li className="mb-1">Documentation</li>
                            <li className="mb-1">Help Center</li>
                            <li className="mb-1">Community</li>
                            <li className="mb-1">Contact</li>
                        </ul>
                    </div>
                    <div className="flex flex-col">
                        <h2 className="text-lg text-gray-200 mb-2">
                            Social Links
                        </h2>
                        <div className="flex gap-2">
                            <div className="bg-white p-1 rounded-full">
                                <TbBrandInstagramFilled />
                            </div>
                            <div className="bg-white p-1 rounded-full">
                                <IoLogoFacebook />
                            </div>
                            <div className="bg-white p-1 rounded-full">
                                <FaXTwitter />
                            </div>
                        </div>
                    </div>
                </div>
                <h2 className="border-t border-gray-700 pb-7"></h2>
                <div className="flex justify-between pb-9">
                    <p className="text-gray-500 text-[14px]">
                        © 2026 Digitools. All rights reserved.
                    </p>
                    <ul className="text-gray-500 text-[14px] flex gap-6">
                        <li>Privacy Policy</li>
                        <li>Terms of Service</li>
                        <li>Cookies</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Footer;
