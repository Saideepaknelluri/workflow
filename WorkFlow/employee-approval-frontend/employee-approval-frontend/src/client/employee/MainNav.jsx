// // // src/client/employee/MainNav.jsx
// // import React, { useState } from "react";
// // import { NavLink as RRNavLink, useNavigate } from "react-router-dom";
// // import {
// //   Navbar,
// //   NavbarBrand,
// //   Nav,
// //   NavItem,
// //   NavLink,
// //   Container,
// //   UncontrolledDropdown,
// //   DropdownToggle,
// //   DropdownMenu,
// //   DropdownItem,
// //   NavbarToggler,
// //   Collapse,
// // } from "reactstrap";
// // import AccountCircleIcon from "@mui/icons-material/AccountCircle";
// // // import "./topnav.css";

// // // Make sure you have installed: npm install @mui/icons-material @mui/material @emotion/react @emotion/styled

// // export default function MainNav({ isLoggedIn, onLogout, userEmail, role }) {
// //   const navigate = useNavigate();
// //   const [isOpen, setIsOpen] = useState(false);

// //   // const handleLogout = () => {
// //   //   if (typeof onLogout === "function") {
// //   //     onLogout();
// //   //   }
// //   //   navigate("/");
// //   // };


// //   const handleLogout = () => {
// //   localStorage.removeItem("token");
// //   localStorage.removeItem("signUpId");
// //   // redirect to login
// //   navigate("/login");
// // };


// //   const displayName = userEmail || "User";

// //   return (
// //     <Navbar expand="md" className="bg-dark shadow-sm" dark>
// //       <Container fluid className="d-flex justify-content-between align-items-center">
// //         {/* BRAND NAME */}
// //         <NavbarBrand
// //           tag={RRNavLink}
// //           to="/"
// //           className="fw-bold fs-5 text-white"
// //         >
// //           Centre For Good Governance
// //         </NavbarBrand>

// //         {/* TOGGLER (mobile) */}
// //         <NavbarToggler
// //           onClick={() => setIsOpen(!isOpen)}
// //           className="border-0 text-white"
// //         />

// //         <Collapse isOpen={isOpen} navbar className="justify-content-end">
// //           <Nav navbar className="d-flex align-items-center">
// //             {/* BEFORE LOGIN */}
// //             {!isLoggedIn && (
// //               <>
// //                 <NavItem>
// //                   <NavLink
// //                     tag={RRNavLink}
// //                     to="/"
// //                     className="nav-link px-3 text-white"
// //                   >
// //                     Welcome
// //                   </NavLink>
// //                 </NavItem>
// //                 <NavItem>
// //                   <NavLink
// //                     tag={RRNavLink}
// //                     to="/login"
// //                     className="nav-link px-3 text-white"
// //                   >
// //                     Login
// //                   </NavLink>
// //                 </NavItem>
// //               </>
// //             )}

// //             {/* AFTER LOGIN */}
// //             {isLoggedIn && (
// //               <UncontrolledDropdown nav inNavbar>
// //                 <DropdownToggle nav className="p-0 mx-2">
// //                   <AccountCircleIcon
// //                     className="profile-icon"
// //                     style={{
// //                       cursor: "pointer",
// //                       fontSize: 34,
// //                       color: "#f5f5f5",
// //                     }}
// //                   />
// //                 </DropdownToggle>
// //                 <DropdownMenu end>
// //                   <DropdownItem header>
// //                     <div className="fw-semibold">{displayName}</div>
// //                     {role && (
// //                       <div className="text-muted" style={{ fontSize: 12 }}>
// //                         Role: {role}
// //                       </div>
// //                     )}
// //                   </DropdownItem>
// //                   <DropdownItem divider />
// //                   <DropdownItem onClick={handleLogout}>Logout</DropdownItem>
// //                 </DropdownMenu>
// //               </UncontrolledDropdown>
// //             )}
// //           </Nav>
// //         </Collapse>
// //       </Container>
// //     </Navbar>
// //   );
// // }


// // src/client/employee/MainNav.jsx
// // import React, { useState } from "react";
// // import { NavLink as RRNavLink, useNavigate } from "react-router-dom";
// // import {
// //   Navbar,
// //   NavbarBrand,
// //   Nav,
// //   NavItem,
// //   NavLink,
// //   Container,
// //   UncontrolledDropdown,
// //   DropdownToggle,
// //   DropdownMenu,
// //   DropdownItem,
// //   NavbarToggler,
// //   Collapse,
// // } from "reactstrap";
// // import AccountCircleIcon from "@mui/icons-material/AccountCircle";

// // // MainNav receives: isLoggedIn, onLogout(), userEmail, role
// // export default function MainNav({ isLoggedIn, onLogout, userEmail, role }) {
// //   const navigate = useNavigate();
// //   const [isOpen, setIsOpen] = useState(false);

// //   const handleLogout = () => {
// //     // let App.jsx clear token, signUpId, role, userEmail
// //     if (typeof onLogout === "function") {
// //       onLogout();
// //     }
// //     setIsOpen(false);
// //     navigate("/login");
// //   };

// //   const displayName = userEmail || "User";

// //   return (
// //     <Navbar expand="md" className="bg-dark shadow-sm" dark>
// //       <Container fluid className="d-flex justify-content-between align-items-center">
// //         {/* BRAND NAME */}
// //         <NavbarBrand
// //           tag={RRNavLink}
// //           to="/"
// //           className="fw-bold fs-5 text-white"
// //         >
// //           Centre For Good Governance
// //         </NavbarBrand>

// //         {/* TOGGLER (mobile) */}
// //         <NavbarToggler
// //           onClick={() => setIsOpen(!isOpen)}
// //           className="border-0 text-white"
// //         />

// //         <Collapse isOpen={isOpen} navbar className="justify-content-end">
// //           <Nav navbar className="d-flex align-items-center">
// //             {/* BEFORE LOGIN */}
// //             {!isLoggedIn && (
// //               <>
// //                 <NavItem>
// //                   <NavLink
// //                     tag={RRNavLink}
// //                     to="/"
// //                     className="nav-link px-3 text-white"
// //                   >
// //                     Welcome
// //                   </NavLink>
// //                 </NavItem>
// //                 <NavItem>
// //                   <NavLink
// //                     tag={RRNavLink}
// //                     to="/login"
// //                     className="nav-link px-3 text-white"
// //                   >
// //                     Login
// //                   </NavLink>
// //                 </NavItem>
// //               </>
// //             )}

// //             {/* AFTER LOGIN */}
// //             {isLoggedIn && (
// //               <UncontrolledDropdown nav inNavbar>
// //                 <DropdownToggle nav className="p-0 mx-2">
// //                   <AccountCircleIcon
// //                     className="profile-icon"
// //                     style={{
// //                       cursor: "pointer",
// //                       fontSize: 34,
// //                       color: "#f5f5f5",
// //                     }}
// //                   />
// //                 </DropdownToggle>
// //                 <DropdownMenu end>
// //                   <DropdownItem header>
// //                     <div className="fw-semibold">{displayName}</div>
// //                     {role && (
// //                       <div className="text-muted" style={{ fontSize: 12 }}>
// //                         Role: {role}
// //                       </div>
// //                     )}
// //                   </DropdownItem>
// //                   <DropdownItem divider />
// //                   <DropdownItem onClick={handleLogout}>Logout</DropdownItem>
// //                 </DropdownMenu>
// //               </UncontrolledDropdown>
// //             )}
// //           </Nav>
// //         </Collapse>
// //       </Container>
// //     </Navbar>
// //   );
// // }


// // src/client/employee/MainNav.jsx
// import React, { useState } from "react";
// import { NavLink as RRNavLink, useNavigate } from "react-router-dom";
// import {
//   Navbar,
//   NavbarBrand,
//   Nav,
//   NavItem,
//   NavLink,
//   Container,
//   UncontrolledDropdown,
//   DropdownToggle,
//   DropdownMenu,
//   DropdownItem,
//   NavbarToggler,
//   Collapse,
// } from "reactstrap";
// import AccountCircleIcon from "@mui/icons-material/AccountCircle";

// // Make sure you have installed: 
// // npm install @mui/icons-material @mui/material @emotion/react @emotion/styled

// export default function MainNav({ isLoggedIn, onLogout, userEmail, role }) {
//   const navigate = useNavigate();
//   const [isOpen, setIsOpen] = useState(false);

//   const handleLogout = () => {
//     if (typeof onLogout === "function") {
//       onLogout(); // App should clear token, signUpId etc.
//     }
//     navigate("/"); // Go back to landing / login entry
//   };

//   const displayName = userEmail || "User";

//   return (
//     <Navbar expand="md" className="bg-dark shadow-sm" dark >
//       <Container fluid className="d-flex justify-content-between align-items-center">
//         {/* BRAND NAME + LOGO */}
//         <NavbarBrand href="/" className="d-flex align-items-center">
//           <img
//             src="/image-6.jpg"   // logo from public/ folder
//             alt="Employee Registration Logo"
//             style={{ width: 36, height: 36, marginRight: 8, borderRadius: "50%" }}
//           />
//           <span style={{ fontWeight: 700, color: "#fff" }}>
//             CGG Employee Registration
//           </span>
//         </NavbarBrand>

//         {/* TOGGLER (mobile) */}
//         <NavbarToggler
//           onClick={() => setIsOpen(!isOpen)}
//           className="border-0 text-white"
//         />

//         <Collapse isOpen={isOpen} navbar className="justify-content-end">
//           <Nav navbar className="d-flex align-items-center">
//             {/* BEFORE LOGIN */}
//             {!isLoggedIn && (
//               <>
//                 <NavItem>
//                   <NavLink
//                     tag={RRNavLink}
//                     to="/"
//                     className="nav-link px-3 text-white"
//                   >
//                     Welcome
//                   </NavLink>
//                 </NavItem>
//                 <NavItem>
//                   <NavLink
//                     tag={RRNavLink}
//                     to="/login"
//                     className="nav-link px-3 text-white"
//                   >
//                     Login
//                   </NavLink>
//                 </NavItem>
//               </>
//             )}

//             {/* AFTER LOGIN */}
//             {isLoggedIn && (
//               <UncontrolledDropdown nav inNavbar>
//                 <DropdownToggle nav className="p-0 mx-2">
//                   <AccountCircleIcon
//                     className="profile-icon"
//                     style={{
//                       cursor: "pointer",
//                       fontSize: 34,
//                       color: "#f5f5f5",
//                     }}
//                   />
//                 </DropdownToggle>
//                 <DropdownMenu end>
//                   <DropdownItem header>
//                     <div className="fw-semibold">{displayName}</div>
//                     {role && (
//                       <div className="text-muted" style={{ fontSize: 12 }}>
//                         Role: {role}
//                       </div>
//                     )}
//                   </DropdownItem>
//                   <DropdownItem divider />
//                   <DropdownItem onClick={handleLogout}>Logout</DropdownItem>
//                 </DropdownMenu>
//               </UncontrolledDropdown>
//             )}
//           </Nav>
//         </Collapse>
//       </Container>
//     </Navbar>
//   );
// }
