// import React from 'react';
// import { Link } from 'react-scroll';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import './slide.css';

// export default function Slide() {
//   return (
//     <section className="hero-section py-5" style={{ backgroundColor: '#f8f9fa' }}>
//       <div className="container">
//         <div className="row align-items-center">
//           {/* Text Content */}
//           <div className="col-lg-6 mb-4 mb-lg-0">
//             <h1 className="hero-title">
//               Find Your <span className="highlight">Next Book</span> Here
//             </h1>
//             <p className="hero-subtext">
//               Browse our collection of top-rated books, curated by readers just like you.
//             </p>
//             <div className="mt-4">
//               <Link
//                 to="popular"
//                 smooth={true}
//                 duration={500}
//                 className="btn btn-primary me-3"
//               >
//                 Explore Popular
//               </Link>
//               <Link
//                 to="offers"
//                 smooth={true}
//                 duration={500}
//                 className="btn btn-outline-dark"
//               >
//                 View Offers
//               </Link>
//             </div>
//           </div>

//           {/* Image */}
//           <div className="col-lg-6 text-center">
//             <img
//               src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
//               alt="Books"
//               className="img-fluid hero-image rounded shadow"
//             />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";

// export default function HeroSlider() {
//   return (
//     <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
//       <div className="carousel-inner">
//         <div className="carousel-item active">
//           <img src="https://images.unsplash.com/photo-1507842217343-583bb7270b66" className="d-block w-100" alt="Slide 1" />
//           <div className="carousel-caption d-none d-md-block">
//             <h5>Life Of The Wild</h5>
//             <p>Explore nature through books and fashion.</p>
//           </div>
//         </div>
//         <div className="carousel-item">
//           <img src="https://images.unsplash.com/photo-1519744346364-34d3b82c78c9" className="d-block w-100" alt="Slide 2" />
//           <div className="carousel-caption d-none d-md-block">
//             <h5>Casual Trends</h5>
//             <p>Stay stylish with our latest collection.</p>
//           </div>
//         </div>
//       </div>
//       <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
//         <span className="carousel-control-prev-icon" aria-hidden="true"></span>
//       </button>
//       <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
//         <span className="carousel-control-next-icon" aria-hidden="true"></span>
//       </button>
//     </div>
//   );
// }

import React from "react";

import "./slide.css"; // we'll add background styling here

export default function Slide() {
  return (
    <div
      id="heroCarousel"
      className="carousel slide"
      data-bs-ride="carousel"
      data-bs-interval="5000" // auto slide every 5s
    >
      <div className="carousel-inner">
        
        {/* Slide 1 */}
        <div className="carousel-item active">
          <div className="hero-slide">
            <div className="container py-5">
              <div className="row align-items-center">
                {/* Left side text */}
                <div className="col-md-6">
                  <h2 className="fw-bold hero-title">Verity</h2>
                  <p className="hero-text">
                    This isn't your typical Colleen Hoover romance. Beneath the surface of a seemingly perfect family,
                     a struggling writer uncovers a chilling manuscript that unravels a dark and twisted truth.
                  </p>
                  <button className="btn btn-primary me-2">Read More</button>
                  <button className="btn btn-outline-secondary">Buy Now</button>
                </div>
                {/* Right side image */}
                <div className="col-md-6 text-center">
                  <img
                    src="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSq-slKS2XbvHbPQX-gDZPZGgFuabiEnmIQSS8bA0ROZ6nWIKJ0NuBXVn1l4p5daLphrt0GUuS2UG6QDDfbkGinVQE9en62tYRg4m14z08BOjr2BOkkgIHlyg"
                    className="img-fluid rounded shadow hero-img"
                    alt="Life Of The Wild"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <div className="hero-slide">
            <div className="container py-5">
              <div className="row align-items-center">
                {/* Left side text */}
                <div className="col-md-6">
                  <h2 className="fw-bold hero-title">Birds <br/>
                                                     Gonna Be <br />
                                                     Happy                            
                  </h2>
                  <p className="hero-text">
                    A heartwarming tale celebrating freedom, joy, and the simple beauty of life 
                        through the eyes of cheerful birds.
                  </p>
                  <button className="btn btn-primary me-2">Read More</button>
                  <button className="btn btn-outline-secondary">Buy Now</button>
                </div>
                {/* Right side image */}
                <div className="col-md-6 text-center">
                  <img
                    src="https://themewagon.github.io/booksaw/images/main-banner2.jpg"
                    className="img-fluid rounded shadow hero-img"
                    alt="Casual Trends"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Carousel controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#heroCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#heroCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
      </button>
    </div>
  );
}
