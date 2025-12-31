// // src/client/employee/EmployeeStatusPage.jsx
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
// import { useNavigate } from "react-router-dom";
// import { getUserBySignUpId } from "../../services/EmployeeFormService";

// function EmployeeStatusPage() {
//   const navigate = useNavigate();
//   const [signUpId, setSignUpId] = useState(null);
//   const [user, setUser] = useState(null);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const idFromLS = localStorage.getItem("signUpId");
//     if (!idFromLS) {
//       setError("No logged-in user found. Please login.");
//       return;
//     }

//     const parsedId = Number(idFromLS);
//     setSignUpId(parsedId);

//     getUserBySignUpId(parsedId)
//       .then((res) => setUser(res.data))
//       .catch((err) => {
//         if (err.response && err.response.status === 404) {
//           setError("No registration found for this user.");
//         } else {
//           console.error(err);
//           setError("Failed to fetch status.");
//         }
//       });
//   }, []);

//   if (error) {
//     return (
//       <Container className="mt-5">
//         <Alert color="danger">{error}</Alert>
//         <Button color="primary" onClick={() => navigate("/dashboard")}>
//           Back to Dashboard
//         </Button>
//       </Container>
//     );
//   }

//   if (!user) {
//     return (
//       <Container className="mt-5 text-center">
//         <p>Loading status...</p>
//       </Container>
//     );
//   }

//   const status = user.status || "Submitted";
//   const hrRemarks = user.hrRemarks || "-";
//   const adminRemarks = user.adminRemarks || "-";

//   return (
//     <Container className="mt-5">
//       <Row className="justify-content-center">
//         <Col md="6">
//           <Card className="shadow-sm">
//             <CardBody>
//               <CardTitle tag="h5" className="mb-3">
//                 Employee Application Status
//               </CardTitle>

//               <Table bordered>
//                 <tbody>
//                   <tr>
//                     <th>SignUp ID</th>
//                     <td>{signUpId}</td>
//                   </tr>
//                   <tr>
//                     <th>Status</th>
//                     <td>{status}</td>
//                   </tr>
//                   <tr>
//                     <th>HR Remarks</th>
//                     <td>{hrRemarks}</td>
//                   </tr>
//                   <tr>
//                     <th>Admin Remarks</th>
//                     <td>{adminRemarks}</td>
//                   </tr>
//                 </tbody>
//               </Table>

//               <div className="d-flex justify-content-end mt-3">
//                 <Button
//                   color="secondary"
//                   onClick={() => navigate("/dashboard")}
//                 >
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
// export default EmployeeStatusPage;
