// import React from 'react';
// import { Container, Form, Button } from 'react-bootstrap';

// export default function News() {
//   return (
//     <Container fluid className="bg-light py-5">
//       <Container>
//         <h4>Subscribe to our Newsletter</h4>
//         <Form className="d-flex">
//           <Form.Control type="email" placeholder="Enter email" className="me-2" />
//           <Button variant="dark">Subscribe</Button>
//         </Form>
//       </Container>
//     </Container>
//   );
// }
import React from "react";
 export default function News()
  { 
    return ( <section className="bg-light py-5"> 
    <div className="container text-center"> 
        <h4 className="fw-bold">Subscribe to our Newsletter</h4>
         <p className="text-muted">Get updates on new arrivals and special offers.</p> 
         <div className="d-flex justify-content-center"> 
            <input type="email" placeholder="Enter your email" className="form-control w-50 me-2" /> 
            <button className="btn btn-dark">Subscribe</button> 
            </div> 
            </div>
             </section>
              );
             }

