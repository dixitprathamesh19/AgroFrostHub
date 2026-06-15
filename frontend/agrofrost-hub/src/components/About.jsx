import React from "react";

function About() {
  return (
    <section className="py-12 bg-white" id="about">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">About Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Content */}
          <div>
            <img
              src="/src/assets/aboutcs.jpg"
              alt="About Us"
              className="w-full rounded-lg shadow-lg"
            />
          </div>
          {/* Right Content */}
          <div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Welcome to AgroFrost Hub — a smart and modern cold storage management platform designed to support farmers, customers, and cold storage owners with efficient and reliable storage services.
              Our system helps users easily find, book, and manage cold storage facilities online. AgroFrost Hub aims to reduce manual work, improve storage management, and provide a smooth booking experience through a user-friendly digital platform.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              We focus on improving the preservation of agricultural products by helping farmers access suitable cold storage facilities based on availability, location, price, and storage capacity. The platform also allows cold storage owners to manage bookings, storage details, and customer requests more effectively.
              At AgroFrost Hub, our goal is to bring technology and agriculture together to create a transparent, secure, and efficient storage management system that reduces wastage and supports better agricultural operations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
