import React, { use, useState } from "react";
import Products from "../Products/Products";
import Carts from "../Carts/Carts";
import Navbar from "../Navbar/Navbar";

const Cards = ({ fetchPromise, selectedCards, setSelectedCards }) => {
    const cards = use(fetchPromise);
    console.log(cards);

    const [selected, setSelected] = useState("products");

    return (
        <div>
            <div className="md:px-40 px-6 flex flex-col justify-center mb-15">
                <h2 className="text-center text-3xl font-bold mb-4">
                    Premium Digital Tools
                </h2>
                <p className="text-center mb-4 text-gray-500">
                    Choose from our curated collection of premium digital
                    products designed <br /> to boost your productivity and
                    creativity.
                </p>
                <div className="flex justify-center">
                    <button
                        className={`btn rounded-4xl border-none ${selected == "products" ? "bg-gradient-to-r from-violet-800 to-fuchsia-800 text-white" : "btn"}`}
                        onClick={() => setSelected("products")}
                    >
                        Products
                    </button>
                    <button
                        className={`btn rounded-4xl border-none ${selected == "cart" ? "bg-gradient-to-r from-violet-800 to-fuchsia-800 text-white" : "btn"}`}
                        onClick={() => setSelected("cart")}
                    >
                        Cart ({selectedCards.length})
                    </button>
                </div>
            </div>

            {selected === "products" ? (
                <Products
                    cards={cards}
                    selectedCards={selectedCards}
                    setSelectedCards={setSelectedCards}
                ></Products>
            ) : (
                <Carts
                    cards={cards}
                    selectedCards={selectedCards}
                    setSelectedCards={setSelectedCards}
                ></Carts>
            )}
        </div>
    );
};

export default Cards;
