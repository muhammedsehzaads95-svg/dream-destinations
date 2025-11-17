import React from "react";
function destinationsList() {
    const destinations = [
        { name: "Bali, Indonesia", description: "A tropical paradise known for its stunning beaches, vibrant culture, and lush landscapes." },
        { name: "Kyoto, Japan", description: "A city rich in history and tradition, famous for its beautiful temples, gardens, and cherry blossoms." },
        { name: "Santorini, Greece", description: "An iconic island with white-washed buildings, crystal-clear waters, and breathtaking sunsets." },
        { name: "Machu Picchu, Peru", description: "An ancient Incan city set high in the Andes Mountains, offering stunning views and rich history." },
    ];  
    return (
        <section className="destinations-list">
            <h2>Dream Destinations</h2>
            <ul>
                {destinations.map((destination, index) => (
                    <li key={index}>
                        <h3>{destination.name}</h3>
                        <p>{destination.description}</p>
                    </li>   
                ))}
            </ul>
        </section>
    );
}
export default destinationsList;