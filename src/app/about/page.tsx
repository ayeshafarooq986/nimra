import React from 'react';

const AboutPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">About TravelSite</h1>
      <p className="mb-4">
        TravelSite is your gateway to amazing destinations, cultural experiences,
        and unforgettable adventures. Our mission is to make your travel dreams come true!
      </p>

      {/* Small Image */}
      <img
        src="/image.jpeg"
        alt="About Travel"
        className="mx-auto rounded-lg shadow-md w-40 h-40 object-cover"
      />
    </div>
  );
};

export default AboutPage;
