import React, { useState } from 'react';
import { Element } from 'react-scroll';
import Header from './features/Header';
import HeroSlider from './features/Slide';
import ProductSection from './features/Product';
import Newsletter from './features/News';
import Footer from './features/Footer';
import Highlight from './features/Highlight';
import Hero from './features/Hero';
import products from './data/Products';
import BestSellingBooks from './features/BestSellingBooks';

export default function App() {
  const [search, setSearch] = useState('');

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Header onSearch={setSearch} />
      <Element name="home">
        <HeroSlider />
      </Element>
      <Element name="featured">
        <ProductSection title="Featured" items={filtered.slice(0,4)} />
        <ProductSection  items={filtered.slice(5,9)} />
      </Element>
      <Element name ="Best Selling Book">
        <BestSellingBooks title="Best Selling Book" />
      </Element>
      <Element name="popular">
        <ProductSection title="Popular" items={filtered.slice(9,13)} />
      </Element>
      <Element name = "Author reccomend">
        <Hero title ="Author Recommended" />
      </Element>
      
      <Element name="offers">
        <ProductSection title="Special Offers" items={filtered.slice(7,11)} cta="Get Offer" />
      </Element>
      <Element name="Quote Of The Day">
        <Highlight />
      </Element>
      <Newsletter />
      <Footer />
    </>
  );
}

// // src/App.js
// import React, { useState } from 'react';
// import Header from './features/Header';
// import Hero from './features/Hero';
// import Slide from './features/Slide';
// import Product from './features/Product';
// import BestSellingBooks from './features/BestSellingBooks';
// import News from './features/News';
// import Highlight from './features/Highlight';
// import Footer from './features/Footer';
// import products from './data/Products';
// import './App.css';


// export default function App() {
//   const [search, setSearch] = useState('');

//   const filtered = products.filter(p =>
//     p.title.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <>
//       <Header onSearch={setSearch} />

//       {/* First hero section with single book + story */}
//       <Hero />

//       <Highlight />
//       {/* Existing hero slider */}
//       <Slide />

//       {/* Featured Products */}
//       <Product title="Featured" items={filtered.slice(0, 4)} />

//       {/* Best Selling Books section */}
//       <BestSellingBooks books={filtered.slice(0, 4)} />

//       {/* Popular Products */}
//       <Product title="Popular" items={filtered.slice(4, 8)} />

//       {/* Special Offers */}
//       <Product title="Special Offers" items={filtered.slice(8, 12)} cta="Get Offer" />
      
//       {/* Newsletter */}
//       <News />

//       {/* Footer */}
//       <Footer />
//     </>
//   );
// }





// import React, { useState } from 'react';
// import Header from './features/Header';
// import Hero from './features/Hero';
// import Slide from './features/Slide';
// import Product from './features/Product';
// import BestSellingBooks from './features/BestSellingBooks';
// import News from './features/News';
// import Highlight from './features/Highlight';
// import Footer from './features/Footer';
// import products from './data/Products';
// import './App.css';

// export default function App() {
//   const [search, setSearch] = useState('');

//   const filtered = products.filter(p =>
//     p.title.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <>
//       <Header onSearch={setSearch} />
//       <Slide />
//       <Product title="Featured" items={filtered.slice(0, 4)} />
//       <Product  items={filtered.slice(8,12)} />
//       <BestSellingBooks />
//       <Product title="Popular" items={filtered.slice(9,13)} />
      
//       <Hero />
//       <Product title="Special Offers" items={filtered.slice(2,6)} cta="Get Offer" />
//       <Highlight />s
//       <News />
//       <Footer />
      
//     </>
//   );
// }
