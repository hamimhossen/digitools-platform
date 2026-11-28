import React from "react";

const Carts = ({ selectedCards, setSelectedCards }) => {
    console.log(selectedCards);

    let totalPrice = 0;
    selectedCards.forEach((card) => {
        totalPrice = totalPrice + Number(card.price);
    });

    const handleDeleteCard = (card) => {
        const filterCard = selectedCards.filter(
            (select) => select.id != card.id,
        );
        setSelectedCards(filterCard);
    };

    const handleCheckout = () => {
        setSelectedCards([]);
    };

    return (
        <div className="md:px-40 px-6 mb-20">
            <div className="border border-gray-200 rounded-lg p-5 ">
                <h2 className="text-[20px] font-semibold mb-3">Your Cart</h2>
                {selectedCards.map((card) => (
                    <div
                        className="border bg-gray-100 rounded-lg border-none mb-4 p-3 flex items-center"
                        key={card.id}
                    >
                        <div>
                            <img
                                className="mr-3 w-10 h-10 object-cover border border-gray-200 rounded-3xl p-1"
                                src={card.image}
                                alt=""
                            />
                        </div>
                        <div className="flex justify-between items-center w-full">
                            <div>
                                <h2 className="text-[16px] font-semibold mb-1">
                                    {card.cardName}
                                </h2>
                                <p className="text-sm">${card.price}</p>
                            </div>
                            <div className="">
                                <button
                                    className="text-red-600 font-medium text-sm"
                                    onClick={() => handleDeleteCard(card)}
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                <div className="flex justify-between mb-4">
                    <p>Total:</p>
                    <p className="text-lg font-semibold">${totalPrice}</p>
                </div>

                <div>
                    <button
                        className="btn w-full text-white rounded-3xl bg-gradient-to-r from-violet-800 to-fuchsia-800"
                        onClick={handleCheckout}
                    >
                        Proceed To Checkout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Carts;
