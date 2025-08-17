// import React from "react";


// export default function BestSellingBooks() {
//   const books = [
//     { title: "To Kill a Mockingbird", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRTv6fAUapk4mQPqd0eriMssOX_xJIkVluN5eWAHhW7iuBK1tpyweswryI3tqIunSVJXo2cqbuzS4zrruEUAodTdBLQU8jQmbMQcwB2cubnrvZxFzqJXznQe0Oc" },
//     { title: "Pride and Prejudice", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTEXjUfQO6ZJeR68JbrZfAhnlq7DqiJllhXAGT-cnWXb-ClG66TxHsNvWjzK-gS49PKGr63eJXRa7YFHeUVTt5BTQYBYzPkN4nR4KIVLJtXUx8kD3i_4cPt" },
//     { title: "Verity", author: "Collen Holler", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSq-slKS2XbvHbPQX-gDZPZGgFuabiEnmIQSS8bA0ROZ6nWIKJ0NuBXVn1l4p5daLphrt0GUuS2UG6QDDfbkGinVQE9en62tYRg4m14z08BOjr2BOkkgIHlyg"},
// ];


//   return (
//     <section id="bestselling" className="container my-5">
//       <h2 className="mb-4">Best Selling Books</h2>
//       <div className="row">
//         {books.map((book, index) => (
//           <div className="col-md-3 col-sm-6 mb-4" key={index}>
//             <div className="card h-100 shadow-sm">
//               <img
//                 src={book.image}
//                 className="card-img-top"
//                 alt={book.title}
//                 style={{ height: "250px", objectFit: "cover" }}
//               />
//               <div className="card-body">
//                 <h5 className="card-title">{book.title}</h5>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }
import React, { useState, useEffect } from "react";

export default function BestSellingBooks() {
  const books = [
    { 
      title: "To Kill a Mockingbird", 
      author: "Harper Lee",
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRTv6fAUapk4mQPqd0eriMssOX_xJIkVluN5eWAHhW7iuBK1tpyweswryI3tqIunSVJXo2cqbuzS4zrruEUAodTdBLQU8jQmbMQcwB2cubnrvZxFzqJXznQe0Oc",
      description: "A novel about the serious issues of rape and racial inequality, seen through the eyes of young Scout Finch in the Deep South."
    },
    { 
      title: "Pride and Prejudice", 
      author: "Jane Austen",
      image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQZkZMRX3RGSAqFSmfhvo1yc-yQINbE5QS5-XzYFnyFz6LqRdJ4OiPIgXJqjB5XQylcTruOTC4O6mQfsY8U_zMeN-fqbR8LruX8UhEkg6QcsKjGRU_OuywntQ",
      description: "A classic romance exploring the themes of love, reputation, and class in early 19th century England."
    },
    { 
      title: "Verity", 
      author: "Colleen Hoover", 
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSq-slKS2XbvHbPQX-gDZPZGgFuabiEnmIQSS8bA0ROZ6nWIKJ0NuBXVn1l4p5daLphrt0GUuS2UG6QDDfbkGinVQE9en62tYRg4m14z08BOjr2BOkkgIHlyg",
      description: "A thrilling romance and mystery that follows Lowen Ashleigh as she uncovers dark secrets about bestselling author Verity Crawford."
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Change book every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % books.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const book = books[currentIndex];

  return (
    <section id="bestselling" className="container my-5">
       <h2 className="mb-4">Best Selling Books</h2>
    <section className="container my-5">
      <div className="row align-items-center">
        {/* Left side: Book info */}
        <div className="col-md-6">
          <h3>{book.title}</h3>
          {book.author && <p className="text-muted">by {book.author}</p>}
          <p>{book.description}</p>
          <button className="btn btn-primary">Read More</button>
        </div>

        {/* Right side: Book image */}
        <div className="col-md-6 text-center">
          <img
            src={book.image}
            alt={book.title}
            className="img-fluid rounded shadow"
            style={{ maxHeight: "400px" }}
          />
        </div>
      </div>
    </section>
    </section>
  );
}
