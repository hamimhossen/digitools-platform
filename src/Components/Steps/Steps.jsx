import React from "react";
import user from "../../assets/user.png";
import pack from "../../assets/package.png";
import rocket from "../../assets/rocket.png";
const Steps = () => {
    return (
        <div className="bg-gray-100 py-20 mb-17">
            <h2 className="text-center text-3xl font-bold mb-3">
                Get Started In 3 Steps
            </h2>
            <p className="text-center text-xs mb-7 text-gray-500">
                Start using premium digital tools in minutes, not hours.
            </p>
            <div className="flex md:flex-row flex-col md:px-40 px-6 justify-between">
                <div className="card md:w-74 bg-base-100 card-md shadow-sm p-3 md:mb-0 mb-5">
                    <p className="self-end bg-violet-600 text-center rounded-full flex justify-center w-7 h-7 text-sm text-white items-center mb-3">
                        01
                    </p>
                    <div>
                        <img
                            className="bg-violet-200 rounded-full p-2 m-auto"
                            src={user}
                            alt=""
                        />
                    </div>
                    <div className="card-body">
                        <h2 className="text-center text-xl font-semibold">
                            Create Account
                        </h2>
                        <p className="text-center text-xs text-gray-500">
                            Sign up for free in seconds. No credit card <br />{" "}
                            required to get started.
                        </p>
                    </div>
                </div>
                <div className="card md:w-74 bg-base-100 card-md shadow-sm p-3 md:mb-0 mb-5">
                    <p className="self-end bg-violet-600 text-center rounded-full flex justify-center w-7 h-7 text-sm text-white items-center mb-3">
                        02
                    </p>
                    <div>
                        <img
                            className="bg-violet-200 rounded-full p-2 m-auto"
                            src={pack}
                            alt=""
                        />
                    </div>
                    <div className="card-body">
                        <h2 className="text-center text-xl font-semibold">
                            Choose Products
                        </h2>
                        <p className="text-center text-xs text-gray-500">
                            Browse our catalog and select the tools <br /> that
                            fit your needs.
                        </p>
                    </div>
                </div>
                <div className="card md:w-74 bg-base-100 card-md shadow-sm p-3">
                    <p className="self-end bg-violet-600 text-center rounded-full flex justify-center w-7 h-7 text-sm text-white items-center mb-3">
                        03
                    </p>
                    <div>
                        <img
                            className="bg-violet-200 rounded-full p-2 m-auto"
                            src={rocket}
                            alt=""
                        />
                    </div>
                    <div className="card-body">
                        <h2 className="text-center text-xl font-semibold">
                            Create Account
                        </h2>
                        <p className="text-center text-xs text-gray-500">
                            Download and start using your premium <br /> tools
                            immediately.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Steps;
