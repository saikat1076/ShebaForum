
import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="bg-base-200">
      <div className="container mx-auto">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Left Content */}
          <div className="space-y-6">
            <div className="badge badge-primary badge-outline p-4 font-semibold">
              Welcome to ShebaForum
            </div>

            <h1 className="text-4xl font-extrabold leading-tight text-base-content md:text-5xl lg:text-6xl">
              Find the Right
              <span className="text-primary"> Service </span>
              at the Right Time.
            </h1>

            <p className="max-w-lg text-base-content/70 text-lg leading-relaxed">
              Connect with trusted service providers, share your
              experiences, ask questions, and get the help you need.
              Your community for reliable services starts here.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link to="/services" className="btn btn-primary btn-lg">
                Explore Services
              </Link>

              <Link
                to="/about"
                className="btn btn-outline btn-primary btn-lg"
              >
                Learn More
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-6">
              <div>
                <h3 className="text-3xl font-bold text-primary">500+</h3>
                <p className="text-sm text-base-content/60">
                  Happy Members
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-primary">100+</h3>
                <p className="text-sm text-base-content/60">
                  Service Providers
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-primary">24/7</h3>
                <p className="text-sm text-base-content/60">
                  Community Support
                </p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div>
            <div className="h-32 w-32 rounded-full  blur-xl"></div>

            <div className="card bg-base-200">
              <div className="card-body items-center text-center p-8">

                <div className="rounded-full bg-primary/10 p-6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-24 w-24 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>

                <h2 className="card-title mt-4 text-2xl">
                  A Community That Cares
                </h2>

                <p className="text-base-content/60">
                  Ask questions, exchange knowledge, and discover
                  trusted services from your community.
                </p>

                <div className="mt-5 w-full space-y-3">
                  <div className="flex items-center gap-3 rounded-xl bg-base-200 p-3">
                    <span className="badge badge-success badge-lg">✓</span>
                    <span className="font-medium">Trusted Community</span>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl bg-base-200 p-3">
                    <span className="badge badge-success badge-lg">✓</span>
                    <span className="font-medium">Helpful Discussions</span>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl bg-base-200 p-3">
                    <span className="badge badge-success badge-lg">✓</span>
                    <span className="font-medium">Reliable Services</span>
                  </div>
                </div>

              </div>
            </div>

            <div className="absolute -bottom-5 -right-5 -z-0 h-28 w-28 rounded-full bg-secondary/20 blur-2xl"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Home;
