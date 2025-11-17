import React from "react";
import Header from "./components/Header";
import AboutMyTravelDreams from "./components/AboutMyTravelDreams";
import DestinationsList from "./components/DestinationsList";
import TravelGoals from "./components/TravelGoals";

function App() {
    return (
        <div className="app">
            <Header />
            <main>
                <AboutMyTravelDreams />
                <DestinationsList />
                <TravelGoals />
            </main>
        </div>
    );
}

export default App;