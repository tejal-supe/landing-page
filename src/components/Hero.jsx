import React from "react";

const Hero = () => {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 lg:py-24">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          <div className="mb-12 lg:mb-0">
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
              Transform your business with our solution
            </h1>
            <p className="mt-3 text-xl text-gray-500">
              The all-in-one platform that helps you grow faster and work
              smarter.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button className="bg-indigo-600 text-white px-6 py-3 rounded-md text-lg font-medium hover:bg-indigo-700 transition">
                Get Started
              </button>
              <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-md text-lg font-medium hover:bg-gray-50 transition">
                Learn More
              </button>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=2850&q=80"
              alt="Product screenshot"
              className="rounded-lg shadow-xl ring-1 ring-black ring-opacity-5"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
