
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
//   Badge,
// } from "reactstrap";
// import { useNavigate } from "react-router-dom";
// import {
//   getUserBySignUpId,
//   getStatusLogs,
// } from "../../services/EmployeeFormService";

// const DRAFT_KEY = "registrationDraft";

// function getStatusColor(status) {
//   switch (status) {
//     case "PENDING_HR":
//       return "warning";
//     case "PENDING_ADMIN":
//       return "primary";
//     case "APPROVED":
//       return "success";
//     case "REJECTED_HR":
//     case "REJECTED_ADMIN":
//       return "danger";
//     default:
//       return "secondary";
//   }
// }

// // One step in the timeline (with small fade + slide animation)
// function TimelineStep({ item, isLast, delayIndex }) {
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     // small delay for fade/slide effect of this item
//     const t = setTimeout(() => setVisible(true), 30);
//     return () => clearTimeout(t);
//   }, []);

//   const animatedStyle = {
//     opacity: visible ? 1 : 0,
//     transform: visible ? "translateX(0)" : "translateX(-12px)",
//     transition: "all 0.35s ease-out",
//   };

//   return (
//     <div
//       className="d-flex"
//       style={{
//         position: "relative",
//         ...animatedStyle,
//       }}
//     >
//       {/* Dot */}
//       <div
//         style={{
//           position: "relative",
//           zIndex: 2,
//           marginRight: "16px",
//           marginTop: "6px",
//         }}
//       >
//         <span
//           style={{
//             display: "inline-block",
//             width: "14px",
//             height: "14px",
//             borderRadius: "50%",
//             border: "3px solid #0d6efd",
//             backgroundColor: isLast ? "#0d6efd" : "#ffffff",
//             boxShadow: isLast
//               ? "0 0 0 4px rgba(13,110,253,0.25), 0 0 10px rgba(13,110,253,0.5)"
//               : "none",
//           }}
//         />
//       </div>

//       {/* Card content */}
//       <div className="flex-grow-1">
//         <div
//           className="rounded-3"
//           style={{
//             backgroundColor: "#f8f9fa",
//             border: "1px solid #e5e5e5",
//             padding: "10px 12px",
//             boxShadow: "0 4px 12px rgba(15,23,42,0.04)",
//           }}
//         >
//           <div className="d-flex justify-content-between align-items-start mb-1">
//             <div>
//               <Badge
//                 color={getStatusColor(item.status)}
//                 pill
//                 className="me-2"
//               >
//                 {item.status}
//               </Badge>
//               <span className="fw-semibold">{item.actionLabel}</span>
//             </div>
//             <small className="text-muted">{item.createdAt}</small>
//           </div>

//           {item.snapshot && item.snapshot.personalData && (
//             <div className="small text-muted">
//               <strong>Name: </strong>
//               {item.snapshot.personalData.name || "N/A"}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// function DashboardPage() {
//   const navigate = useNavigate();

//   const [signUpId, setSignUpId] = useState(null);
//   const [user, setUser] = useState(null);
//   const [error, setError] = useState("");

//   const [logs, setLogs] = useState([]);
//   const [logsError, setLogsError] = useState("");
//   const [shownCount, setShownCount] = useState(0); // 👈 how many steps visible

  

//     useEffect(() => {
//   const user = JSON.parse(localStorage.getItem("user"));
//   if (!user) {
//     navigate("/login");
//     return;
//   }

//   axios.get(`http://localhost:9090/api/applications/user/${user.userId}`)
//     .then(res => {
//       if (res.status === 204) {
//         // ❌ No application → New registration
//         navigate("/welcome");
//       } else {
//         // ✅ Exists → Update flow
//         localStorage.setItem("application", JSON.stringify(res.data));
//         navigate("/dashboard"); // or status page
//       }
//     })
//     .catch(() => navigate("/welcome"));
// }, []);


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
//         <p>Loading your dashboard...</p>
//       </Container>
//     );
//   }

//   const status = user.status || "SUBMITTED";

//   // Build timeline items from logs
//   const timelineItems = logs.map((log) => {
//     let statusFromJson = null;
//     let snapshot = null;
//     try {
//       const parsed = JSON.parse(log.data || "{}");
//       statusFromJson = parsed.status || null;
//       snapshot = parsed.userSnapshot || null;
//     } catch (e) {
//       console.warn("Failed to parse log.data JSON", e);
//     }

//     return {
//       id: log.statusId,
//       status: statusFromJson || "UNKNOWN",
//       actionLabel: log.updatedBy || "UPDATED",
//       createdAt: new Date(log.createdAt).toLocaleString(),
//       snapshot,
//     };
//   });

//   const lastStep =
//     timelineItems.length > 0
//       ? timelineItems[timelineItems.length - 1]
//       : null;

//   const visibleTimeline = timelineItems.slice(0, shownCount);

//   return (
//     <Container className="mt-5">
//       <Row className="justify-content-center">
//         <Col md="8">
//           <Card className="shadow-sm rounded-4">
//             <CardBody style={{ padding: 24 }}>
//               <CardTitle tag="h5" className="mb-3">
//                 Employee Dashboard
//               </CardTitle>

//               <p className="mb-1">
//                 <strong>Employee ID:</strong> Emp_00{signUpId}
//               </p>
//               <p className="mb-1">
//                 <strong>Current Status:</strong>{" "}
//                 <span className="text-info">{status}</span>
//               </p>
//               {lastStep && (
//                 <p className="mb-3 small text-muted">
//                   <strong>Last update:</strong> {lastStep.actionLabel} on{" "}
//                   {lastStep.createdAt}
//                 </p>
//               )}

//               <div className="d-flex flex-column flex-md-row gap-2 mt-2 mb-4">
//                 <Button color="info" outline onClick={handleView}>
//                   View
//                 </Button>
//                 <Button color="primary" outline onClick={handleUpdate}>
//                   Update
//                 </Button>
//                 <Button color="success" outline onClick={handleStatus}>
//                   Detailed Status
//                 </Button>
//               </div>

//               {/* Flow Chart / Timeline */}
//               <hr className="my-3" />

//               <h6 className="mb-2">Application Flow</h6>
//               {logsError && (
//                 <p className="text-danger small mb-2">{logsError}</p>
//               )}

//               {timelineItems.length === 0 ? (
//                 <p className="text-muted small">
//                   No status history yet. Once you submit or HR/Admin takes
//                   action, your application flow will appear here.
//                 </p>
//               ) : (
//                 <div style={{ position: "relative", marginTop: "12px" }}>
//                   {/* vertical line */}
//                   <div
//                     style={{
//                       position: "absolute",
//                       left: "16px",
//                       top: 0,
//                       bottom: 0,
//                       width: "2px",
//                       background:
//                         "linear-gradient(to bottom, #0d6efd, #6c757d)",
//                       opacity: 0.3,
//                     }}
//                   />

//                   <div className="d-flex flex-column gap-3">
//                     {visibleTimeline.map((item, index) => (
//                       <TimelineStep
//                         key={item.id}
//                         item={item}
//                         isLast={index === visibleTimeline.length - 1}
//                         delayIndex={index}
//                       />
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </CardBody>
//           </Card>
//         </Col>
//       </Row>
//     </Container>
//   );
// }

// export default DashboardPage;
