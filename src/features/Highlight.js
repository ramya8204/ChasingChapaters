import React from "react";
// optional CSS file

export default function QuoteOfTheDay() {
  return (
    <section className="quote-section text-center py-5" style={{
      background: "linear-gradient(to right, #f9f0e5ff, #eef4f7ff)", // soft nature vibes
      color: "#333",
      borderRadius: "15px",
      margin: "2rem 0",
      padding: "3rem 1rem",
      boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
    }}>
      <h2 className="mb-4" style={{ fontFamily: "'Georgia', serif", fontWeight: "700" }}>
        Quote of the Day
      </h2>
      <p className="quote-text" style={{
        fontSize: "1.5rem",
        fontStyle: "italic",
        lineHeight: "1.8"
      }}>
        "In the quiet whispers of the forest, she found courage;<br/>
        in the dancing sunlight, she discovered joy; <br/>
        and in the rhythm of nature, she remembered who she truly is."
      </p>
      <p className="quote-author mt-3" style={{
        fontWeight: "600",
        fontSize: "1.2rem"
      }}>
        — Anonymous
      </p>
      <button className="btn btn-outline-primary mt-4">Discover More Quotes</button>
    </section>
  );
}
