import "./App.css";
import Badge from "./Components/Badge/Badge";
import Banner from "./Components/Banner/Banner";
import Cards from "./Components/Cards/Cards";
import Navbar from "./Components/Navbar/Navbar";

const fetchPromise = fetch("/data.json").then((res) => res.json());
function App() {
    return (
        <>
            <Navbar></Navbar>
            <Banner></Banner>
            <Badge></Badge>
            <Cards fetchPromise={fetchPromise}></Cards>
        </>
    );
}

export default App;
