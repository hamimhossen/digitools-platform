import { useState } from "react";

//import Cards from "../Cards/Cards";
const Card = ({ card, selectedCards, setSelectedCards }) => {
    console.log(card);

    //const [isSelected, setIsSelected] = useState(false);
    const isSelected = selectedCards.some((item) => item.id === card.id);

    const handleAddedCard = () => {
        // console.log(card);
        // setIsSelected(true);
        setSelectedCards([...selectedCards, card]);
    };
    return (
        <div>
            <div className="card bg-base-100 shadow-sm">
                <div className="card-body">
                    <span
                        className={`badge badge-xs badge-warning font-semibold border-none self-end ${
                            card.tagType == "new"
                                ? "bg-green-200 text-green-600"
                                : card.tagType == "popular"
                                  ? "bg-purple-200 text-purple-600"
                                  : card.tagType == "best-seller"
                                    ? "bg-yellow-200 text-yellow-600"
                                    : card.tagType == "limited"
                                      ? "bg-blue-200 text-blue-600"
                                      : "badge-warning"
                        }`}
                    >
                        {card.tag}
                    </span>
                    <img
                        className="w-10 h-10 object-cover border border-gray-200 rounded-3xl p-1"
                        src={card.image}
                        alt={card.cardName}
                    />
                    <div className="">
                        <h2 className="text-2xl font-semibold mb-2">
                            {card.cardName}
                        </h2>
                        <p className="text-gray-500 mb-2">{card.description}</p>
                        <span className="text-xl font-semibold">
                            ${card.price}
                        </span>
                    </div>
                    <ul className="mt-2 flex flex-col gap-2 text-xs">
                        {card.features.map((feature, ind) => (
                            <li key={ind} className="text-gray-500">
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
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-3">
                        <button
                            className={`btn  font-normal rounded-3xl btn-block ${isSelected == true ? "text-white bg-green-400 font-normal" : "text-white bg-gradient-to-r from-violet-800 to-fuchsia-800"}`}
                            onClick={handleAddedCard}
                            disabled={isSelected === true ? true : false}
                        >
                            {isSelected === true ? "Added Card" : "Buy Now"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Card;
