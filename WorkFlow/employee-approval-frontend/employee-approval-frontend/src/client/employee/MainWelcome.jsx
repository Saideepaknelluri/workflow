// // src/client/employee/MainWelcome.jsx
// import React, { useState, useEffect } from "react";
// import { Button } from "reactstrap";
// import { Link, useNavigate } from "react-router-dom";

// export default function MainWelcome({ isLoggedIn, role }) {
//   const navigate = useNavigate();

//   const slides = [
//     { url: "/image-1.jpg", title: "Welcome" },
//     { url: "/image-2.jpg", title: "Welcome" },
//     { url: "/image-3.jpg", title: "Welcome" },
//     { url: "/image-4.jpg", title: "Welcome" },
//     { url: "/image-5.jpg", title: "Welcome" },
//   ];

//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isFading, setIsFading] = useState(false);

//   // 🔁 AUTO SLIDE EFFECT (every 3 seconds)
//   useEffect(() => {
//     const intervalId = setInterval(() => {
//       setCurrentIndex((prev) =>
//         prev === slides.length - 1 ? 0 : prev + 1
//       );
//     }, 3000); // 3000ms = 3 seconds

//     // cleanup when component unmounts
//     return () => clearInterval(intervalId);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []); // run once on mount

//   const sliderWrapperStyles = {
//     width: "100%",
//     maxWidth: "1200px",
//     margin: "30px auto",
//     padding: "20px",
//     borderRadius: "15px",
//     boxSizing: "border-box",
//   };

//  const sliderStyles = {
//   position: "relative",
//   width: "100%",
//   height: "65vh",      // responsive height
//   minHeight: "350px",  // avoid too small slider
//   maxHeight: "520px",
//   overflow: "hidden",
//   borderRadius: "10px",
//   backgroundColor: "#000", // helps avoid white bars
// };


//   const slideStyle = {
//   width: "100%",
//   height: "100%",
//   borderRadius: "10px",
//   backgroundColor: "#000",
//   backgroundPosition: "center",
//   backgroundRepeat: "no-repeat",
//   backgroundSize: "contain",  // ⬅ FULL IMAGE, NO CROPPING
//   backgroundImage: `url(${slides[currentIndex].url})`,
// };


//   const leftArrowStyles = {
//     position: "absolute",
//     top: "50%",
//     transform: "translate(0, -50%)",
//     left: "3%",
//     fontSize: "clamp(24px, 4vw, 40px)",
//     color: "#fff",
//     zIndex: 1,
//     cursor: "pointer",
//     userSelect: "none",
//   };

//   const rightArrowStyles = {
//     position: "absolute",
//     top: "50%",
//     transform: "translate(0, -50%)",
//     right: "3%",
//     fontSize: "clamp(24px, 4vw, 40px)",
//     color: "#fff",
//     zIndex: 1,
//     cursor: "pointer",
//     userSelect: "none",
//   };

//   const dotsContainerStyles = {
//     display: "flex",
//     justifyContent: "center",
//     marginTop: "10px",
//     gap: "4px",
//     flexWrap: "wrap",
//   };

//   const dotStyles = (isActive) => ({
//     margin: "0 4px",
//     cursor: "pointer",
//     fontSize: "18px",
//     color: isActive ? "#000" : "#888",
//     lineHeight: "1",
//   });

//   const changeSlideWithFade = (getNewIndex) => {
//     setIsFading(true);
//     setTimeout(() => {
//       setCurrentIndex((prev) => getNewIndex(prev));
//       setIsFading(false);
//     }, 300);
//   };

//   const goToPrev = () => {
//     changeSlideWithFade((prev) =>
//       prev === 0 ? slides.length - 1 : prev - 1
//     );
//   };

//   const goToNext = () => {
//     changeSlideWithFade((prev) =>
//       prev === slides.length - 1 ? 0 : prev + 1
//     );
//   };

//   const goToSlide = (index) => {
//     changeSlideWithFade(() => index);
//   };

//   // Decide which button to show when logged in
//   const renderLoggedInButtons = () => {
//     if (role === "EMPLOYEE") {
//       return (
//         <Button color="primary" onClick={() => navigate("/dashboard")}>
//           Go to Employee Dashboard
//         </Button>
//       );
//     }
//     if (role === "HR") {
//       return (
//         <Button color="primary" onClick={() => navigate("/hr")}>
//           Go to HR Approval
//         </Button>
//       );
//     }
//     if (role === "ADMIN") {
//       return (
//         <Button
//           color="primary"
//           onClick={() => navigate("/admin/approval-board")}
//         >
//           Go to Admin Approval Board
//         </Button>
//       );
//     }
//     return null;
//   };

//   return (
//     <div style={{ backgroundColor: "#fff", paddingTop: "90px" }}>
//       <div style={sliderWrapperStyles}>
//         <div style={sliderStyles}>
//           <div style={leftArrowStyles} onClick={goToPrev}>
//             &lt;
//           </div>

//           <div style={rightArrowStyles} onClick={goToNext}>
//             &gt;
//           </div>

//           <div
//             style={{
//               ...slideStyle,
//               opacity: isFading ? 0 : 1,
//               transition: "opacity 0.6s ease-in-out",
//             }}
//           />
//         </div>

//         <div style={dotsContainerStyles}>
//           {slides.map((_, index) => (
//             <span
//               key={index}
//               style={dotStyles(index === currentIndex)}
//               onClick={() => goToSlide(index)}
//             >
//               •
//             </span>
//           ))}
//         </div>

//         <div className="d-flex justify-content-center mt-3 gap-3">
//           {!isLoggedIn ? (
//             <>
//               <Link to="/login">
//                 <Button color="primary">Login</Button>
//               </Link>
//               <Link to="/login">
//                 <Button color="secondary">Register as Employee</Button>
//               </Link>
//             </>
//           ) : (
//             renderLoggedInButtons()
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }



