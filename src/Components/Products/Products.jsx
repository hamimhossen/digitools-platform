import React from "react";
import Card from "../Card/Card";

const Products = ({ cards, selectedCards, setSelectedCards }) => {
    console.log(cards);
    return (
        <div>
            <div className="grid grid-cols-3 px-40 gap-6 mb-20">
                {cards.map((card, ind) => (
                    <Card
                        key={ind}
                        card={card}
                        selectedCards={selectedCards}
                        setSelectedCards={setSelectedCards}
                    ></Card>
                ))}
            </div>
        </div>
    );
};

export default Products;
