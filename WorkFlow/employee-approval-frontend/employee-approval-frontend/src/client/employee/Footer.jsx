// // src/client/employee/Footer.jsx
// import React from "react";
// import { Container, Row, Col, Nav, NavItem, NavLink } from "reactstrap";
// import { Link } from "react-router-dom";

// const Footer = ({ company = "Centre for Good Governance", isLoggedIn }) => {
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className="mt-5" style={{ background: "#0b2a4a", color: "#e6f2ff" }}>
//       <Container className="py-5">
//         <Row className="gy-4">

//           {/* Project Info */}
//           <Col md="4">
//             <h4 className="fw-semibold mb-3" style={{ letterSpacing: 0.5 }}>
//               {company}
//             </h4>
//             <p className="text-light" style={{ fontSize: "0.92rem", lineHeight: "1.6" }}>
//               Employee Registration Form with Approval Workflow for capturing
//               employee personal, address and bank details and routing them through
//               HR and Admin approvals at CGG.
//             </p>
//           </Col>

//           {/* Quick Links */}
//           <Col md="4">
//             <h6 className="fw-bold mb-3">Quick Links</h6>
//             <Nav vertical className="gap-2">

//               <NavItem>
//                 <NavLink
//                   tag={Link}
//                   to="/"
//                   className="px-0 py-1 text-light text-decoration-none"
//                 >
//                   Home
//                 </NavLink>
//               </NavItem>

//               {isLoggedIn ? (
//                 <NavItem>
//                   <NavLink
//                     tag={Link}
//                     to="/dashboard"
//                     className="px-0 py-1 text-light text-decoration-none"
//                   >
//                     Dashboard
//                   </NavLink>
//                 </NavItem>
//               ) : (
//                 <NavItem>
//                   <NavLink
//                     tag={Link}
//                     to="/login"
//                     className="px-0 py-1 text-light text-decoration-none"
//                   >
//                     Login
//                   </NavLink>
//                 </NavItem>
//               )}

//             </Nav>
//           </Col>

//           {/* Contact */}
//           <Col md="4">
//             <h6 className="fw-bold mb-3">Contact us</h6>

//             <p className="text-light mb-2" style={{ fontSize: "0.92rem" }}>
//               Email:{" "}
//               <a
//                 href="mailto:help@cggempreg.com"
//                 className="text-decoration-none"
//                 style={{ color: "#cfe8ff" }}
//               >
//                 help@cggempreg.com
//               </a>
//             </p>

//             <p className="text-light" style={{ fontSize: "0.92rem" }}>
//               Phone:{" "}
//               <a
//                 href="tel:+916302673988"
//                 className="text-decoration-none"
//                 style={{ color: "#cfe8ff" }}
//               >
//                 +91 63026 73988
//               </a>
//             </p>
//           </Col>

//         </Row>
//       </Container>

//       <div style={{ background: "#061b2a" }}>
//         <Container className="py-3">
//           <div className="text-center text-light small">
//             © {currentYear} {company}. All rights reserved.
//           </div>
//         </Container>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
