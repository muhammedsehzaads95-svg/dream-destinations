import React from "react";
function travelGoals() {
    const goals = [
        "Visit at least 30 countries by the age of 40.",
        "Experience diverse cultures and traditions.",
        "Document my travels through photography and writing.",
        "Learn basic phrases in the local languages of the countries I visit.",
        "Try unique and traditional cuisines from around the world.",
    ];
    return (
        <section className="travel-goals">
            <h2>My Travel Goals</h2>
            <ul>
                {goals.map((goal, index) => (
                    <li key={index}>{goal}</li>
                ))}
            </ul>
        </section>
    );
}
export default travelGoals;