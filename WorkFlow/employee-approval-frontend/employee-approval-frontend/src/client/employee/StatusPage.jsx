// // src/client/employee/StatusPage.jsx
// import React, { useEffect, useState } from "react";
// import {
//   Container,
//   Row,
//   Col,
//   Card,
//   CardBody,
//   CardTitle,
//   Button,
//   Alert,
// } from "reactstrap";
// import { useNavigate } from "react-router-dom";
// import { getUserBySignUpId } from "../../services/EmployeeFormService";

// const DRAFT_KEY = "registrationDraft";

// function StatusPage() {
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
//       .then((res) => {
//         setUser(res.data);
//       })
//       .catch((err) => {
//         if (err.response && err.response.status === 404) {
//           setError("No registration found for this user. Please register.");
//         } else {
//           console.error(err);
//           setError("Failed to fetch registration details.");
//         }
//       });
//   }, []);

//   const handleView = () => {
//     if (!user) return;
//     navigate("/view", { state: { user } });
//   };

//   const handleUpdate = () => {
//     if (!user) {
//       alert("No data found to update.");
//       return;
//     }

//     const personal = user.personalData || {};
//     const address = user.addressData || {};
//     const bank = user.bankData || {};

//     const draft = {
//       // personal
//       name: personal.name || "",
//       aadhaar: personal.aadhaar || "",
//       caste: personal.caste || "",
//       dob: personal.dob || "",
//       gender: personal.gender || "",
//       language: personal.language || [],
//       mobile: personal.mobile || "",
//       photoBase64: "",

//       // address
//       village: address.village || "",
//       block: address.block || "",
//       district: address.district || "",
//       pinCode: address.pinCode || "",

//       // bank
//       bankName: bank.bankName || "",
//       accountNumber: bank.accountNumber || "",
//       branch: bank.branch || "",
//       ifscCode: bank.ifscCode || "",
//     };

//     localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
//     navigate("/personal-page", { state: { draft } });
//   };

//   const handleStatus = () => {
//     navigate("/employee-status");
//   };

//   if (error) {
//     return (
//       <Container className="mt-5">
//         <Alert color="danger">{error}</Alert>
//         <Button color="primary" onClick={() => navigate("/welcome")}>
//           Go to Registration
//         </Button>
//       </Container>
//     );
//   }

//   if (!user) {
//     return (
//       <Container className="mt-5 text-center">
//         <p>Loading application status...</p>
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
//             <CardBody style={{ padding: 22 }}>
//               <CardTitle tag="h5" className="mb-3">
//                 Application Status
//               </CardTitle>

//               <p className="mb-1">
//                 <strong>SignUp ID:</strong> {signUpId}
//               </p>
//               <p className="mb-1">
//                 <strong>Status:</strong>{" "}
//                 <span className="text-info">{status}</span>
//               </p>
//               <p className="mb-1">
//                 <strong>HR Remarks:</strong> {hrRemarks}
//               </p>
//               <p className="mb-3">
//                 <strong>Admin Remarks:</strong> {adminRemarks}
//               </p>

//               <div className="d-flex flex-column flex-md-row gap-2 mt-3">
//                 <Button color="info" outline onClick={handleView}>
//                   View
//                 </Button>
//                 <Button color="primary" outline onClick={handleUpdate}>
//                   Update
//                 </Button>
//                 <Button color="success" outline onClick={handleStatus}>
//                   Full Status View
//                 </Button>
//               </div>
//             </CardBody>
//           </Card>
//         </Col>
//       </Row>
//     </Container>
//   );
// }

// export default StatusPage;



// // // src/client/employee/StatusPage.jsx
// // import React, { useEffect, useState } from "react";
// // import {
// //   Container,
// //   Row,
// //   Col,
// //   Card,
// //   CardBody,
// //   CardTitle,
// //   Button,
// //   Alert,
// // } from "reactstrap";
// // import { useNavigate } from "react-router-dom";
// // import { getUserBySignUpId, getStatusLogs } from "../../services/EmployeeFormService";

// // const DRAFT_KEY = "registrationDraft";

// // function StatusPage() {
// //   const navigate = useNavigate();

// //   const [signUpId, setSignUpId] = useState(null);
// //   const [user, setUser] = useState(null);
// //   const [error, setError] = useState("");
// //   const [lastAction, setLastAction] = useState(null); // { updatedBy, createdAt }

// //   useEffect(() => {
// //     const idFromLS = localStorage.getItem("signUpId");
// //     if (!idFromLS) {
// //       setError("No logged-in user found. Please login.");
// //       return;
// //     }

// //     const parsedId = Number(idFromLS);
// //     setSignUpId(parsedId);

// //     // 1) Fetch user data
// //     getUserBySignUpId(parsedId)
// //       .then((res) => {
// //         setUser(res.data);
// //       })
// //       .catch((err) => {
// //         if (err.response && err.response.status === 404) {
// //           setError("No registration found for this user. Please register.");
// //         } else {
// //           console.error(err);
// //           setError("Failed to fetch registration details.");
// //         }
// //       });

// //     // 2) Fetch status logs to get LAST updated_by
// //     getStatusLogs(parsedId)
// //       .then((res) => {
// //         const logs = res.data || [];
// //         if (logs.length > 0) {
// //           const last = logs[logs.length - 1]; // already ordered ASC by backend
// //           setLastAction({
// //             updatedBy: last.updatedBy,
// //             createdAt: last.createdAt,
// //           });
// //         }
// //       })
// //       .catch((err) => {
// //         console.error("Failed to fetch status logs", err);
// //       });
// //   }, []);

// //   const handleView = () => {
// //     if (!user) return;
// //     navigate("/view", { state: { user } });
// //   };

// //   const handleUpdate = () => {
// //     if (!user) {
// //       alert("No data found to update.");
// //       return;
// //     }

// //     const personal = user.personalData || {};
// //     const address = user.addressData || {};
// //     const bank = user.bankData || {};

// //     const draft = {
// //       // personal
// //       name: personal.name || "",
// //       aadhaar: personal.aadhaar || "",
// //       caste: personal.caste || "",
// //       dob: personal.dob || "",
// //       gender: personal.gender || "",
// //       language: personal.language || [],
// //       mobile: personal.mobile || "",
// //       photoBase64: "",

// //       // address
// //       village: address.village || "",
// //       block: address.block || "",
// //       district: address.district || "",
// //       pinCode: address.pinCode || "",

// //       // bank
// //       bankName: bank.bankName || "",
// //       accountNumber: bank.accountNumber || "",
// //       branch: bank.branch || "",
// //       ifscCode: bank.ifscCode || "",
// //     };

// //     localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
// //     navigate("/personal-page", { state: { draft } });
// //   };

// //   const handleStatus = () => {
// //     navigate("/employee-status");
// //   };

// //   if (error) {
// //     return (
// //       <Container className="mt-5">
// //         <Alert color="danger">{error}</Alert>
// //         <Button color="primary" onClick={() => navigate("/welcome")}>
// //           Go to Registration
// //         </Button>
// //       </Container>
// //     );
// //   }

// //   if (!user) {
// //     return (
// //       <Container className="mt-5 text-center">
// //         <p>Loading application status...</p>
// //       </Container>
// //     );
// //   }

// //   const status = user.status || "SUBMITTED";
// //   const hrRemarks = user.hrRemarks || "-";
// //   const adminRemarks = user.adminRemarks || "-";

// //   const lastActionText = lastAction
// //     ? `${lastAction.updatedBy} on ${new Date(lastAction.createdAt).toLocaleString()}`
// //     : "-";

// //   return (
// //     <Container className="mt-5">
// //       <Row className="justify-content-center">
// //         <Col md="6">
// //           <Card className="shadow-sm">
// //             <CardBody style={{ padding: 22 }}>
// //               <CardTitle tag="h5" className="mb-3">
// //                 Application Status
// //               </CardTitle>

// //               <p className="mb-1">
// //                 <strong>SignUp ID:</strong> {signUpId}
// //               </p>
// //               <p className="mb-1">
// //                 <strong>Status:</strong>{" "}
// //                 <span className="text-info">{status}</span>
// //               </p>
// //               <p className="mb-1">
// //                 <strong>HR Remarks:</strong> {hrRemarks}
// //               </p>
// //               <p className="mb-1">
// //                 <strong>Admin Remarks:</strong> {adminRemarks}
// //               </p>
// //               <p className="mb-3">
// //                 <strong>Last Update:</strong> {lastActionText}
// //               </p>

// //               <div className="d-flex flex-column flex-md-row gap-2 mt-3">
// //                 <Button color="info" outline onClick={handleView}>
// //                   View
// //                 </Button>
// //                 <Button color="primary" outline onClick={handleUpdate}>
// //                   Update
// //                 </Button>
// //                 <Button color="success" outline onClick={handleStatus}>
// //                   Full Status View
// //                 </Button>
// //               </div>
// //             </CardBody>
// //           </Card>
// //         </Col>
// //       </Row>
// //     </Container>
// //   );
// // }

// // export default StatusPage;
