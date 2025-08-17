import React from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-3">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="mb-0">&copy; {new Date().getFullYear()} CHASING CHAPATERS. All Rights Reserved.</p>
          </div>
          <div className="col-md-6 text-md-end text-center">
            <div className="social-links">
              <a href="#"><i className="bi bi-facebook mx-2"></i></a>
              <a href="#"><i className="bi bi-twitter mx-2"></i></a>
              <a href="#"><i className="bi bi-youtube mx-2"></i></a>
              <a href="#"><i className="bi bi-behance mx-2"></i></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// import React from "react";

// export default function Footer() {
//   return (
//     <footer className="bg-dark text-white py-4 mt-5">
//       <div className="container text-center">
//         <p className="mb-0">&copy; 2025 BOOKSAW. All rights reserved.</p>
//       </div>
//     </footer>
//   );
// }
