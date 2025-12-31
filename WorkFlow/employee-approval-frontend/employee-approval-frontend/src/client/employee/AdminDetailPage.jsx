// // src/client/employee/AdminDetailPage.jsx
// import React, { useEffect, useState } from "react";
// import { useLocation, useParams, useNavigate } from "react-router-dom";
// import {
//   Container,
//   Row,
//   Col,
//   Card,
//   CardBody,
//   Button,
//   FormGroup,
//   Label,
// } from "reactstrap";
// import { toast } from "react-toastify";
// import {
//   getUserById,
//   adminApprove,
//   adminReject,
//   adminSendBackToHr,
// } from "../../services/EmployeeFormService";

// export default function AdminDetailPage() {
//   const location = useLocation();
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [employee, setEmployee] = useState(null);
//   const [remarks, setRemarks] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (location?.state) {
//       setEmployee(location.state);
//       setLoading(false);
//       return;
//     }

//     if (id) {
//       getUserById(id)
//         .then((res) => {
//           setEmployee(res.data);
//           setLoading(false);
//         })
//         .catch((err) => {
//           console.error(err);
//           setLoading(false);
//         });
//     } else {
//       setLoading(false);
//     }
//   }, [location, id]);

//   if (loading) {
//     return (
//       <Container className="py-4 text-center">
//         <p>Loading employee details...</p>
//       </Container>
//     );
//   }

//   if (!employee) {
//     return (
//       <Container className="py-4">
//         <Row>
//           <Col>
//             <Card body className="border-0">
//               <h5 className="text-danger">Employee not found.</h5>
//               <Button color="link" onClick={() => navigate(-1)}>
//                 ← Back
//               </Button>
//             </Card>
//           </Col>
//         </Row>
//       </Container>
//     );
//   }

//   const personal = employee.personalData || employee.personal || {};
//   const address = employee.addressData || employee.address || {};
//   const bank = employee.bankData || employee.bank || {};

//   const handleApprove = async () => {
//     try {
//       if (!employee?.signUpId) {
//         toast.error("Missing signUpId for this employee");
//         return;
//       }

//       await adminApprove(employee.signUpId, remarks || "");
//       toast.success("Approved");
//       navigate(-1);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to approve. Please try again.");
//     }
//   };

//   const handleReject = async () => {
//     try {
//       if (!employee?.signUpId) {
//         toast.error("Missing signUpId for this employee");
//         return;
//       }

//       await adminReject(employee.signUpId, remarks || "");
//       toast.error("Rejected");
//       navigate(-1);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to reject. Please try again.");
//     }
//   };

//   const handleSendBack = async () => {
//     try {
//       if (!employee?.signUpId) {
//         toast.error("Missing signUpId for this employee");
//         return;
//       }

//       await adminSendBackToHr(employee.signUpId, remarks || "");
//       toast.warning("Sent back to HR");
//       navigate(-1);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to send back to HR. Please try again.");
//     }
//   };

//   return (
//     <div style={{ background: "#dad3d3ff" }}>
//       <Container className="py-4">
//         <Row className="mb-2">
//           <Col>
//             <Button color="secondary" onClick={() => navigate(-1)}>
//               ← Back
//             </Button>
//           </Col>
//         </Row>
//         <Row>
//           <Col>
//             <h4 className="mb-3">ADMIN — Employee Details</h4>
//           </Col>
//         </Row>

//         <Row>
//           <Col>
//             <Card className="mb-3">
//               <CardBody>
//                 <h6>Personal Details</h6>
//                 <hr />
//                 <p>
//                   <strong>Name:</strong> {personal.name || "—"}
//                 </p>
//                 <p>
//                   <strong>Aadhaar:</strong> {personal.aadhaar || "—"}
//                 </p>
//                 <p>
//                   <strong>Caste:</strong> {personal.caste || "—"}
//                 </p>
//                 <p>
//                   <strong>DOB:</strong> {personal.dob || "—"}
//                 </p>
//                 <p>
//                   <strong>Gender:</strong> {personal.gender || "—"}
//                 </p>
//                 <p>
//                   <strong>Languages:</strong>{" "}
//                   {Array.isArray(personal.language)
//                     ? personal.language.join(", ")
//                     : Object.keys(personal.languages || {})
//                         .filter((k) => personal.languages?.[k])
//                         .join(", ") || "—"}
//                 </p>
//                 <p>
//                   <strong>Mobile:</strong> {personal.mobile || "—"}
//                 </p>
//               </CardBody>
//             </Card>

//             <Card className="mb-3">
//               <CardBody>
//                 <h6>Address Details</h6>
//                 <hr />
//                 <p>
//                   <strong>Village:</strong> {address.village || "—"}
//                 </p>
//                 <p>
//                   <strong>Block:</strong> {address.block || "—"}
//                 </p>
//                 <p>
//                   <strong>District:</strong> {address.district || "—"}
//                 </p>
//                 <p>
//                   <strong>Pin:</strong> {address.pinCode || address.pin || "—"}
//                 </p>
//               </CardBody>
//             </Card>

//             <Card>
//               <CardBody>
//                 <h6>Bank Details</h6>
//                 <hr />
//                 <p>
//                   <strong>Bank:</strong> {bank.bankName || "—"}
//                 </p>
//                 <p>
//                   <strong>Branch:</strong> {bank.branch || "—"}
//                 </p>
//                 <p>
//                   <strong>Account:</strong>{" "}
//                   {bank.accountNumber || bank.accountNo || "—"}
//                 </p>
//                 <p>
//                   <strong>IFSC:</strong> {bank.ifscCode || bank.ifsc || "—"}
//                 </p>
//               </CardBody>
//             </Card>
//           </Col>

//           <Card className="my-3">
//             <CardBody>
//               <h6>Actions</h6>
//               <hr />
//               <FormGroup>
//                 <Label>
//                   <strong>Remarks</strong>
//                 </Label>
//                 <textarea
//                   className="form-control"
//                   rows="3"
//                   placeholder="Enter remarks for action"
//                   value={remarks}
//                   onChange={(e) => setRemarks(e.target.value)}
//                 />
//               </FormGroup>

//               <div className="ms-auto justify-content-end d-flex gap-2 mt-3">
//                 <Button color="success" onClick={handleApprove}>
//                   Approve
//                 </Button>
//                 <Button color="danger" onClick={handleReject}>
//                   Reject
//                 </Button>
//                 <Button color="warning" onClick={handleSendBack}>
//                   Send Back to HR
//                 </Button>
//               </div>
//             </CardBody>
//           </Card>
//         </Row>
//       </Container>
//     </div>
//   );
// }
