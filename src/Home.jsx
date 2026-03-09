import React from "react";

function Home() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Welcome to Tee~Bee</h1>
      <p className="mb-4">
        This is the home page of your React app. Explore our content and see
        what we offer.
      </p>
      <ul className="list-disc list-inside">
        <li>Check our Work</li>
        <li>Learn About Us</li>
        <li>Get in Touch</li>
      </ul>
    </div>
  );
}

export default Home;
