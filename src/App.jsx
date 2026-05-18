import { useState } from 'react'
import MovieSection from './components/movieSection';
import './App.css'

function App() {
  
  return (
    <div className="bg-dark text-light min-vh-100">
      
      <nav className="navbar navbar-expand-lg navbar-dark bg-black shadow-sm px-4 py-3">
        <div className="container-fluid">
          <a className="navbar-brand fw-bold fs-3 text-warning" href="#">
            MovieMatch
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-3">
              <li className="nav-item">
                <a className="nav-link active" href="#home">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#features">
                  Features
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#movies">
                  Movies
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">
                  About
                </a>
              </li>
              <li className="nav-item">
                <button className="btn btn-warning fw-semibold px-4">
                  Get Started
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="container py-5 d-flex align-items-center"
        style={{ minHeight: "90vh" }}
      >
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <span className="badge bg-warning text-dark px-3 py-2 mb-3 fs-6">
              AI Powered Recommendation
            </span>

            <h1 className="display-3 fw-bold mb-4">
              Discover Movies You’ll Love Instantly
            </h1>

            <p className="lead text-secondary mb-4">
              Get personalized movie recommendations based on your mood,
              interests, and watch history using our intelligent recommendation
              engine.
            </p>

            <div className="d-flex gap-3 flex-wrap">
              <button className="btn btn-warning btn-lg px-4 fw-bold">
                Explore Movies
              </button>

              <button className="btn btn-outline-light btn-lg px-4">
                Watch Demo
              </button>
            </div>
          </div>

          <div className="col-lg-6 text-center">
            <img
              src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1200&auto=format&fit=crop"
              alt="Movie Banner"
              className="img-fluid rounded-4 shadow-lg"
              style={{ maxHeight: "550px", objectFit: "cover" }}
            />
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="container mb-5">
        <div className="bg-black rounded-4 p-4 shadow-lg border border-secondary-subtle">
          <div className="row g-3 align-items-center">
            <div className="col-md-8">
              <input
                type="text"
                className="form-control form-control-lg bg-dark text-light border-secondary"
                placeholder="Search movies, genres, actors..."
              />
            </div>

            <div className="col-md-4 d-grid">
              <button className="btn btn-warning btn-lg fw-bold">
                Find Recommendations
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold display-5">Why Choose MovieMatch?</h2>
          <p className="text-secondary fs-5 mt-3">
            Smart recommendations with a beautiful and seamless experience.
          </p>
        </div>

        <div className="row g-4">
          {[
            {
              title: "AI Recommendations",
              desc: "Advanced AI suggests movies based on your viewing habits.",
              icon: "🎯",
            },
            {
              title: "Trending Movies",
              desc: "Explore trending and top-rated movies worldwide.",
              icon: "🔥",
            },
            {
              title: "Watchlist",
              desc: "Save your favorite movies and watch later anytime.",
              icon: "❤️",
            },
          ].map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="card bg-black text-light border border-secondary h-100 rounded-4 shadow-lg p-3">
                <div className="card-body text-center">
                  <div className="display-4 mb-3">{item.icon}</div>
                  <h4 className="fw-bold mb-3">{item.title}</h4>
                  <p className="text-secondary">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Movies */}
      <section id="movies" className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <div>
            <h2 className="fw-bold display-6">Popular Movies</h2>
            <p className="text-secondary mb-0">
              Trending recommendations for you.
            </p>
          </div>

          <button className="btn btn-outline-warning px-4">
            View All
          </button>
        </div>

        <MovieSection/>
        
      </section>

      {/* About Section */}
      <section id="about" className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1574267432553-4b4628081c31?q=80&w=1200&auto=format&fit=crop"
              alt="Cinema"
              className="img-fluid rounded-4 shadow-lg"
            />
          </div>

          <div className="col-lg-6">
            <h2 className="display-5 fw-bold mb-4">
              Built for Movie Lovers
            </h2>

            <p className="text-secondary fs-5 mb-4">
              MovieMatch helps users discover movies faster using recommendation
              algorithms, trending data, and user preferences.
            </p>

            <div className="d-flex flex-column gap-3">
              <div className="d-flex align-items-center gap-3">
                <span className="fs-3">✔️</span>
                <span>Personalized AI recommendation engine</span>
              </div>

              <div className="d-flex align-items-center gap-3">
                <span className="fs-3">✔️</span>
                <span>Responsive UI with Bootstrap & Material UI</span>
              </div>

              <div className="d-flex align-items-center gap-3">
                <span className="fs-3">✔️</span>
                <span>Fast and modern React architecture</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-5">
        <div className="bg-warning text-dark rounded-4 p-5 text-center shadow-lg">
          <h2 className="display-5 fw-bold mb-3">
            Ready to Find Your Next Favorite Movie?
          </h2>

          <p className="fs-5 mb-4">
            Join thousands of users discovering amazing movies every day.
          </p>

          <button className="btn btn-dark btn-lg px-5 fw-bold">
            Start Watching
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-top border-secondary py-4 mt-5">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <div>
            <h4 className="text-warning fw-bold mb-1">MovieMatch</h4>
            <p className="text-secondary mb-0">
              Smart Movie Recommendation System
            </p>
          </div>

          <div className="d-flex gap-4">
            <a href="#" className="text-decoration-none text-light">
              Privacy
            </a>
            <a href="#" className="text-decoration-none text-light">
              Terms
            </a>
            <a href="#" className="text-decoration-none text-light">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}


export default App
