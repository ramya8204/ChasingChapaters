// src/features/HeroBook.js
// import React from 'react';


// export default function Hero() {
//   return (
//     <section className="hero-book">
//       <div className="carousel-item active">
//            <div className="hero-slide">
//              <div className="container py-5">
//               <div className="row align-items-center">
//                  {/* Left side text */}
//                 <div className="col-md-6">
//                   <h2 className="fw-bold hero-title">Life Of The Wild</h2>
//                   <p className="hero-text">
//             A journey through forgotten tales and hidden worlds — 
//             dive into the magic of storytelling today.</p>
//           <button className="btn btn-primary me-2">Read More</button>
//         </div>
//         <div className="hero-image">
//             <div className="col-md-6 text-center"></div>
//           <img src="https://themewagon.github.io/booksaw/images/main-banner1.jpg" alt="The Whispering Pages" />
        
//         </div>
//       </div>
//       </div>
//       </div>
//       </div>
//     </section>
//   );
// }

// import React from 'react';

// export default function Hero() {
//   return (
//     <section className="hero-book">
//       <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="5000">
//         <div className="carousel-inner">
//           <div className="carousel-item active">
//             <div className="hero-slide">
//               <div className="container py-5">
//                 <div className="row align-items-center">
//                   {/* Left side text */}S
//                   <div className="col-md-6">
//                     <h2 className="fw-bold hero-title">Life Of The Wild</h2>
//                     <p className="hero-text">
//                       A journey through forgotten tales and hidden worlds —
//                       dive into the magic of storytelling today.
//                     </p>
//                     <button className="btn btn-primary me-2">Read More</button>
//                   </div>
                  
//                   {/* Right side image */}
//                   <div className="col-md-6 text-center">
//                     <img
//                       src="https://themewagon.github.io/booksaw/images/main-banner1.jpg"
//                       alt="The Whispering Pages"
//                       className="img-fluid rounded shadow"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React from 'react';
import './slide.css';

export default function Hero() {
  return (
    <section className="hero-book">
        <section id="bestselling" className="container my-5">
       <h2 className="mb-4">Author Recommended</h2>
      <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="5000">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div className="hero-slide">
              <div className="container py-5">
                <div className="row align-items-center">
                  
                  {/* Left side text */}
                  <div className="col-md-6">
                    <h2 className="fw-bold hero-title">Life Of The Wild</h2>
                    <p className="hero-text">
                      A journey through forgotten tales and hidden worlds — dive into the magic of storytelling today.
                    </p>
                    <button className="btn btn-primary me-2">Read More</button>
                  </div>

                  {/* Right side image */}
                  <div className="col-md-6 text-center">
                    <img
                      src="https://themewagon.github.io/booksaw/images/main-banner1.jpg"
                      alt="Life Of The Wild"
                      className="img-fluid rounded shadow"
                    />
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </section>
  );
}
