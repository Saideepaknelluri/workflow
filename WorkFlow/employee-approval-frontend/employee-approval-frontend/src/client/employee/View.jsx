// // src/client/employee/View.jsx
// import React, { useEffect, useState } from "react";
// import {
//   Container,
//   Row,
//   Col,
//   Card,
//   CardBody,
//   CardTitle,
//   Button,
//   Table,
//   Alert,
// } from "reactstrap";
// import { useLocation, useNavigate } from "react-router-dom";
// import { getUserBySignUpId } from "../../services/EmployeeFormService";

// function View() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const [user, setUser] = useState(location.state?.user || null);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     if (user) return; // already passed from Dashboard

//     const idFromLS = localStorage.getItem("signUpId");
//     if (!idFromLS) {
//       setError("No logged-in user found.");
//       return;
//     }

//     const signUpId = Number(idFromLS);

//     getUserBySignUpId(signUpId)
//       .then((res) => {
//         setUser(res.data);
//       })
//       .catch((err) => {
//         console.error(err);
//         setError("Failed to fetch application details.");
//       });
//   }, [user]);

//   const handleBack = () => {
//     navigate("/dashboard");
//   };

//   if (error) {
//     return (
//       <Container className="mt-5">
//         <Alert color="danger">{error}</Alert>
//         <Button color="primary" onClick={handleBack}>
//           Back to Dashboard
//         </Button>
//       </Container>
//     );
//   }

//   if (!user) {
//     return (
//       <Container className="mt-5 text-center">
//         <p>Loading application...</p>
//       </Container>
//     );
//   }

//   const personal = user.personalData || {};
//   const address = user.addressData || {};
//   const bank = user.bankData || {};

//   return (
//     <Container className="mt-5">
//       <Row className="justify-content-center">
//         <Col md="8">
//           <Card className="shadow-lg">
//             <CardBody style={{ padding: 24 }}>
//               <CardTitle tag="h4" className="mb-4">
//                 Application Details
//               </CardTitle>

//               <Table bordered responsive>
//                 <tbody>
//                   <tr>
//                     <th style={{ width: 200 }}>Name</th>
//                     <td>{personal.name || "N/A"}</td>
//                   </tr>
//                   <tr>
//                     <th>Aadhaar</th>
//                     <td>{personal.aadhaar || "N/A"}</td>
//                   </tr>
//                   <tr>
//                     <th>Gender</th>
//                     <td>{personal.gender || "N/A"}</td>
//                   </tr>
//                   <tr>
//                     <th>Mobile</th>
//                     <td>{personal.mobile || "N/A"}</td>
//                   </tr>
//                   <tr>
//                     <th>Village</th>
//                     <td>{address.village || "N/A"}</td>
//                   </tr>
//                   <tr>
//                     <th>District / Block / PIN</th>
//                     <td>
//                       {address.district || "N/A"} / {address.block || "N/A"} /{" "}
//                       {address.pinCode || "N/A"}
//                     </td>
//                   </tr>
//                   <tr>
//                     <th>Bank</th>
//                     <td>{bank.bankName || "N/A"}</td>
//                   </tr>
//                   <tr>
//                     <th>Account Number</th>
//                     <td>{bank.accountNumber || "N/A"}</td>
//                   </tr>
//                   <tr>
//                     <th>IFSC</th>
//                     <td>{bank.ifscCode || "N/A"}</td>
//                   </tr>
//                   <tr>
//                     <th>Photo</th>
//                     <td>
//                       {/* we only stored filename in DB, not base64 yet */}
//                       {personal.photo ? (
//                         <span>{personal.photo}</span>
//                       ) : (
//                         "No photo available"
//                       )}
//                     </td>
//                   </tr>
//                 </tbody>
//               </Table>

//               <div className="d-flex justify-content-end">
//                 <Button color="secondary" onClick={handleBack}>
//                   Back to Dashboard
//                 </Button>
//               </div>
//             </CardBody>
//           </Card>
//         </Col>
//       </Row>
//     </Container>
//   );
// }
// export default View