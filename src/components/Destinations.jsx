import React from 'react';
import './Destinations.css';

const Destinations = () => {
  const destinations = [
    {
      id: 1,
      name: "Santorini, Greece",
      continent: "Europe",
      attraction: "White-washed buildings & sunset views",
      why: "The stunning blue-domed churches against the white architecture and the breathtaking caldera views make this a photographer's paradise. I'm drawn to the rich history and the world-famous sunsets.",
      image: "🏛️",
      season: "Best: May-October",
      budget: "$$$"
    },
    {
      id: 2,
      name: "Kyoto, Japan",
      continent: "Asia", 
      attraction: "Ancient temples & cherry blossoms",
      why: "The perfect blend of traditional culture and natural beauty fascinates me. I want to experience the serene temples during cherry blossom season and participate in authentic tea ceremonies.",
      image: "🌸",
      season: "Best: March-May, October-November",
      budget: "$$"
    },
    {
      id: 3,
      name: "Machu Picchu, Peru",
      continent: "South America",
      attraction: "Incan citadel in the Andes",
      why: "This ancient wonder represents incredible human achievement and engineering. The mystery surrounding its construction and the breathtaking mountain scenery make it a must-visit for any adventure seeker.",
      image: "⛰️",
      season: "Best: April-October",
      budget: "$$"
    },
    {
      id: 4,
      name: "Safari in Serengeti, Tanzania",
      continent: "Africa",
      attraction: "Wildlife migration & vast plains",
      why: "Witnessing the Great Migration and seeing Africa's Big Five in their natural habitat would be an unforgettable experience. The raw beauty of the African wilderness calls to my adventurous spirit.",
      image: "🦁",
      season: "Best: June-October",
      budget: "$$$"
    }
  ];

  return (
    <section className="destinations">
      <div className="destinations-container">
        <h2 className="destinations-title">My Dream Destinations</h2>
        <p className="destinations-subtitle">Places that call to my adventurous soul</p>
        
        <div className="destinations-grid">
          {destinations.map(destination => (
            <div key={destination.id} className="destination-card">
              <div className="card-header">
                <div className="destination-icon">{destination.image}</div>
                <div className="destination-meta">
                  <span className="budget">{destination.budget}</span>
                  <span className="season">{destination.season}</span>
                </div>
              </div>
              
              <h3 className="destination-name">{destination.name}</h3>
              <div className="destination-continent">{destination.continent}</div>
              
              <div className="destination-info">
                <div className="info-item">
                  <span className="info-label">🏆 Main Attraction</span>
                  <p className="info-value">{destination.attraction}</p>
                </div>
                
                <div className="info-item">
                  <span className="info-label">💭 Why I Want to Visit</span>
                  <p className="info-value">{destination.why}</p>
                </div>
              </div>
              
              <button className="explore-btn">
                Explore {destination.name.split(',')[0]} →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;