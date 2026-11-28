import { Suspense, useState } from "react";
import "./App.css";
import Badge from "./Components/Badge/Badge";
import Banner from "./Components/Banner/Banner";
import Cards from "./Components/Cards/Cards";
import Navbar from "./Components/Navbar/Navbar";
import Steps from "./Components/Steps/Steps";
import PricingCard from "./Components/PricingCard/PricingCard";
import FooterOne from "./Components/FooterOne/FooterOne";
import Footer from "./Components/Footer/Footer";

const fetchPromise = fetch("/data.json").then((res) => res.json());
function App() {
    const [selectedCards, setSelectedCards] = useState([]);

    return (
        <>
            <Navbar
                selectedCards={selectedCards}
                setSelectedCards={setSelectedCards}
            ></Navbar>
            <Banner></Banner>
            <Badge></Badge>
            <Suspense fallback={<h2>Loading...</h2>}>
                <Cards
                    fetchPromise={fetchPromise}
                    selectedCards={selectedCards}
                    setSelectedCards={setSelectedCards}
                ></Cards>
            </Suspense>
            <Steps></Steps>
            <PricingCard></PricingCard>
            <FooterOne></FooterOne>
            <Footer></Footer>
        </>
    );
}

export default App;
