// import React from 'react';
// import { Container, Row, Col, Card, Button } from 'react-bootstrap';
// import './Product.css'; // new CSS file

// export default function Product({ title, items, cta = "Buy Now" }) {
//   return (
//     <Container className="my-5" id={title.toLowerCase()}>
//       <h2 className="mb-4">{title}</h2>
//       <Row>
//         {items.map((item, idx) => (
//           <Col md={3} key={idx} className="mb-4">
//             <Card className="h-100 shadow-sm product-card">
//               <div className="img-container">
//                 <Card.Img variant="top" src={item.image} />
//               </div>
//               <Card.Body>
//                 <Card.Title>{item.title}</Card.Title>
//                 <Card.Text>{item.author}</Card.Text>
//                 <Button variant="primary">{cta}</Button>
//               </Card.Body>
//             </Card>
//           </Col>
//         ))}
//       </Row>
//     </Container>
//   );
// }
import React from "react";

export default function Product({ title, items, cta }) {
  return (
    <section className="py-5">
      <div className="container">
        <h2 className="fw-bold mb-4 text-center">{title}</h2>
        <div className="row g-4">
          {items.map((p, i) => (
            <div className="col-md-3" key={i}>
              <div className="card shadow-sm h-100">
                <img src={p.image} className="card-img-top" alt={p.title} />
                <div className="card-body text-center">
                  <h5 className="card-title">{p.title}</h5>
                  <p className="text-primary fw-bold">${p.price}</p>
                  <a href="#" className="btn btn-outline-dark btn-sm">
                    {cta || "Add to Cart"}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
