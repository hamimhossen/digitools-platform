import React from "react";
import Card from "../Card/Card";

const Products = ({ cards, selectedCards, setSelectedCards }) => {
    console.log(cards);
    return (
        <div>
            <div className="grid md:grid-cols-3 grid-cols-1 md:px-40 px-6 gap-6 mb-20">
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
