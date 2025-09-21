import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Explore the World with TravelSite</h1>
      <p className="mb-6">Discover breathtaking destinations and unforgettable journeys.</p>

      {/* Small Banner Image */}
      <img
        src="/img.jpeg"
        alt="Travel Destination"
        className="mx-auto rounded-lg shadow-lg w-64 h-40 object-cover"
      />
    </div>
  );
};

export default HomePage;
