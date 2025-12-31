// // // src/client/employee/HRApproval.jsx
// // import React, { useState, useMemo, useEffect } from "react";
// // import { useNavigate } from "react-router-dom";
// // import {
// //   Container,
// //   Row,
// //   Col,
// //   Card,
// //   CardBody,
// //   CardHeader,
// //   Input,
// //   Button,
// //   Table,
// //   Badge,
// //   FormGroup,
// //   Label,
// //   Pagination,
// //   PaginationItem,
// //   PaginationLink,
// //   Alert,
// // } from "reactstrap";
// // import { Typography, Box } from "@mui/material";
// // import { getAllUsers } from "../../services/EmployeeFormService";

// // // Map backend enum status -> UI friendly status
// // const mapBackendToUiStatus = (backendStatus) => {
// //   switch (backendStatus) {
// //     case "PENDING_HR":
// //     case "PENDING_ADMIN":
// //       return "Pending";
// //     case "APPROVED":
// //       return "Approved";
// //     case "REJECTED_HR":
// //     case "REJECTED_ADMIN":
// //       return "Rejected";
// //     default:
// //       return "Pending";
// //   }
// // };

// // export default function HRApproval() {
// //   const navigate = useNavigate();

// //   const [rows, setRows] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   const [search, setSearch] = useState("");
// //   const [filter, setFilter] = useState("Pending");
// //   const [page, setPage] = useState(1);
// //   const [perPage, setPerPage] = useState(5);

// //   useEffect(() => {
// //     setLoading(true);
// //     getAllUsers()
// //       .then((res) => {
// //         const list = Array.isArray(res.data) ? res.data : [];
// //         setRows(list);
// //         setLoading(false);
// //       })
// //       .catch((err) => {
// //         console.error(err);
// //         setError("Failed to fetch registrations for HR.");
// //         setLoading(false);
// //       });
// //   }, []);

// //   const maskAadhaar = (id) =>
// //     id ? `${id.slice(0, 4)} **** ${id.slice(-3)}` : "";

// //   const filteredRows = useMemo(() => {
// //     const q = search.trim().toLowerCase();
// //     return rows.filter((r) => {
// //       const personal = r.personalData || r.personal || {};
// //       const address = r.addressData || r.address || {};
// //       const backendStatus = r.status || "PENDING_HR";
// //       const uiStatus = mapBackendToUiStatus(backendStatus);

// //       const matchesSearch =
// //         !q ||
// //         (personal.name || "").toLowerCase().includes(q) ||
// //         String(r.id || "")
// //           .toLowerCase()
// //           .includes(q) ||
// //         (address.district || "").toLowerCase().includes(q);

// //       const matchesStatus = filter === "All" || uiStatus === filter;
// //       return matchesSearch && matchesStatus;
// //     });
// //   }, [rows, search, filter]);

// //   const pagesCount = Math.max(1, Math.ceil(filteredRows.length / perPage));
// //   const visibleRows = filteredRows.slice(
// //     (page - 1) * perPage,
// //     page * perPage
// //   );

// //   const statusColor = (status) => {
// //     switch (status) {
// //       case "Approved":
// //         return "success";
// //       case "Rejected":
// //         return "danger";
// //       default:
// //         return "warning";
// //     }
// //   };

// //   const handleView = (row) => {
// //     navigate(`/hr/employee/${row.id}`, { state: row });
// //   };

// //   const downloadCSV = () => {
// //     const cols = ["Sl", "ID", "Name", "Aadhaar", "District", "Status"];
// //     const lines = [cols.join(",")];

// //     filteredRows.forEach((r, i) => {
// //       const personal = r.personalData || r.personal || {};
// //       const address = r.addressData || r.address || {};
// //       const backendStatus = r.status || "PENDING_HR";
// //       const uiStatus = mapBackendToUiStatus(backendStatus);

// //       const row = [
// //         i + 1,
// //         r.id,
// //         personal.name || "",
// //         personal.aadhaar || "",
// //         address.district || "",
// //         uiStatus || "",
// //       ];
// //       lines.push(row.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","));
// //     });

// //     const blob = new Blob([lines.join("\n")], {
// //       type: "text/csv;charset=utf-8;",
// //     });
// //     const url = URL.createObjectURL(blob);
// //     const a = document.createElement("a");
// //     a.href = url;
// //     a.download = `approvals-hr-${new Date().toISOString().slice(0, 10)}.csv`;
// //     document.body.appendChild(a);
// //     a.click();
// //     document.body.removeChild(a);
// //     URL.revokeObjectURL(url);
// //   };

// //   if (loading) {
// //     return (
// //       <Container className="py-5 text-center">
// //         <p>Loading HR approvals...</p>
// //       </Container>
// //     );
// //   }

// //   if (error) {
// //     return (
// //       <Container className="py-5">
// //         <Alert color="danger">{error}</Alert>
// //       </Container>
// //     );
// //   }

// //   return (
// //     <Container className="py-3 container-bg">
// //       <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
// //         <Card className="approval-card" style={{ width: "100%", maxWidth: 1100 }}>
// //           <Typography
// //             variant="h4"
// //             fontWeight={700}
// //             mb={3}
// //             textAlign="center"
// //             style={{ marginTop: 16 }}
// //           >
// //             HR Approval Page
// //           </Typography>

// //           <CardHeader>
// //             <Row className="g-2 align-items-center">
// //               <Col sm={6} md={6} lg={6}>
// //                 <FormGroup className="mb-0">
// //                   <Label className="small mb-1">
// //                     Search (name / id / district)
// //                   </Label>
// //                   <Input
// //                     value={search}
// //                     onChange={(e) => {
// //                       setSearch(e.target.value);
// //                       setPage(1);
// //                     }}
// //                     placeholder="Search..."
// //                   />
// //                 </FormGroup>
// //               </Col>

// //               <Col sm={6} md={3} lg={3}>
// //                 <FormGroup className="mb-0">
// //                   <Label className="small mb-1">Status</Label>
// //                   <Input
// //                     type="select"
// //                     value={filter}
// //                     onChange={(e) => {
// //                       setFilter(e.target.value);
// //                       setPage(1);
// //                     }}
// //                   >
// //                     <option>All</option>
// //                     <option>Pending</option>
// //                     <option>Approved</option>
// //                     <option>Rejected</option>
// //                   </Input>
// //                 </FormGroup>
// //               </Col>

// //               <Col md={3} className="text-md-end mt-4 mb-0">
// //                 <Button color="secondary" onClick={downloadCSV}>
// //                   Export CSV
// //                 </Button>
// //               </Col>
// //             </Row>
// //           </CardHeader>

// //           <CardBody>
// //             <div className="table-responsive">
// //               <Table hover bordered className="mb-0">
// //                 <thead className="table-light">
// //                   <tr>
// //                     <th style={{ width: "60px" }}>Sl</th>
// //                     <th>Name</th>
// //                     <th>Aadhaar</th>
// //                     <th>District</th>
// //                     <th style={{ width: "120px" }}>Status</th>
// //                     <th style={{ width: "140px" }}>Actions</th>
// //                   </tr>
// //                 </thead>
// //                 <tbody>
// //                   {visibleRows.length === 0 ? (
// //                     <tr>
// //                       <td colSpan={6} className="text-center py-4">
// //                         <div className="fw-semibold">No records found</div>
// //                         <div className="text-muted">
// //                           Try clearing filters or changing the search.
// //                         </div>
// //                       </td>
// //                     </tr>
// //                   ) : (
// //                     visibleRows.map((row, idx) => {
// //                       const personal = row.personalData || row.personal || {};
// //                       const address = row.addressData || row.address || {};
// //                       const backendStatus = row.status || "PENDING_HR";
// //                       const uiStatus = mapBackendToUiStatus(backendStatus);

// //                       return (
// //                         <tr key={row.id}>
// //                           <td>{(page - 1) * perPage + idx + 1}</td>
// //                           <td>
// //                             <div className="d-flex flex-column">
// //                               <div className="fw-semibold">
// //                                 {personal.name}
// //                               </div>
// //                               <small className="text-muted">{row.id}</small>
// //                             </div>
// //                           </td>
// //                           <td>{maskAadhaar(personal.aadhaar)}</td>
// //                           <td>{address.district}</td>
// //                           <td>
// //                             <Badge
// //                               className="p-2"
// //                               color={statusColor(uiStatus)}
// //                               pill
// //                             >
// //                               {uiStatus}
// //                             </Badge>
// //                           </td>
// //                           <td>
// //                             <div className="d-flex">
// //                               <Button
// //                                 size="md"
// //                                 color="primary"
// //                                 onClick={() => handleView(row)}
// //                               >
// //                                 View
// //                               </Button>
// //                             </div>
// //                           </td>
// //                         </tr>
// //                       );
// //                     })
// //                   )}
// //                 </tbody>
// //               </Table>
// //             </div>

// //             <Row className="mt-3 align-items-center">
// //               <Col md={6}>
// //                 <small className="text-muted">
// //                   Tip: Click View to open the details page.
// //                 </small>
// //               </Col>

// //               <Col md={6} className="text-md-end">
// //                 <div className="d-inline-block">
// //                   <FormGroup className="d-inline-block me-2 mb-0">
// //                     <Label className="small">Rows</Label>
// //                     <Input
// //                       type="select"
// //                       value={perPage}
// //                       onChange={(e) => {
// //                         setPerPage(parseInt(e.target.value, 10));
// //                         setPage(1);
// //                       }}
// //                       style={{
// //                         display: "inline-block",
// //                         width: "90px",
// //                         marginLeft: "8px",
// //                       }}
// //                     >
// //                       <option value={5}>5</option>
// //                       <option value={10}>10</option>
// //                       <option value={25}>25</option>
// //                     </Input>
// //                   </FormGroup>

// //                   <Pagination
// //                     aria-label="Page navigation"
// //                     className="d-inline-block mb-0"
// //                   >
// //                     <PaginationItem disabled={page === 1}>
// //                       <PaginationLink
// //                         previous
// //                         onClick={() => setPage((p) => Math.max(1, p - 1))}
// //                       />
// //                     </PaginationItem>

// //                     {Array.from({ length: pagesCount }).map((_, i) => (
// //                       <PaginationItem active={page === i + 1} key={i}>
// //                         <PaginationLink onClick={() => setPage(i + 1)}>
// //                           {i + 1}
// //                         </PaginationLink>
// //                       </PaginationItem>
// //                     ))}

// //                     <PaginationItem disabled={page === pagesCount}>
// //                       <PaginationLink
// //                         next
// //                         onClick={() =>
// //                           setPage((p) => Math.min(pagesCount, p + 1))
// //                         }
// //                       />
// //                     </PaginationItem>
// //                   </Pagination>
// //                 </div>
// //               </Col>
// //             </Row>
// //           </CardBody>
// //         </Card>
// //       </Box>
// //     </Container>
// //   );
// // }


// // src/client/employee/HRApproval.jsx
// import React, { useState, useMemo, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Container,
//   Row,
//   Col,
//   Card,
//   CardBody,
//   CardHeader,
//   Input,
//   Button,
//   Table,
//   Badge,
//   FormGroup,
//   Label,
//   Pagination,
//   PaginationItem,
//   PaginationLink,
//   Alert,
// } from "reactstrap";
// import { Typography, Box } from "@mui/material";
// import { getAllUsersForHr } from "../../services/EmployeeFormService";

// // Map backend enum status -> UI friendly status
// const mapBackendToUiStatus = (backendStatus) => {
//   switch (backendStatus) {
//     case "PENDING_HR":
//       return "Pending (HR)";
//     case "PENDING_ADMIN":
//       return "Pending (Admin)";
//     case "APPROVED":
//       return "Approved";
//     case "REJECTED_HR":
//       return "Rejected (HR)";
//     case "REJECTED_ADMIN":
//       return "Rejected (Admin)";
//     default:
//       return "Pending";
//   }
// };


// export default function HRApproval() {
//   const navigate = useNavigate();

//   const [rows, setRows] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState("Pending");
//   const [page, setPage] = useState(1);
//   const [perPage, setPerPage] = useState(5);

//   useEffect(() => {
//     setLoading(true);
//     getAllUsersForHr()
//       .then((res) => {
//         const list = Array.isArray(res.data) ? res.data : [];
//         setRows(list);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error(err);
//         setError("Failed to fetch registrations for HR.");
//         setLoading(false);
//       });
//   }, []);

//   const maskAadhaar = (id) =>
//     id ? `${id.slice(0, 4)} **** ${id.slice(-3)}` : "";

//  const filteredRows = useMemo(() => {
//   const q = search.trim().toLowerCase();
//   return rows.filter((r) => {
//     const personal = r.personalData || r.personal || {};
//     const address = r.addressData || r.address || {};
//     const backendStatus = r.status || "PENDING_HR";
//     const uiStatus = mapBackendToUiStatus(backendStatus);

//     const matchesSearch =
//       !q ||
//       (personal.name || "").toLowerCase().includes(q) ||
//       String(r.id || "").toLowerCase().includes(q) ||
//       (address.district || "").toLowerCase().includes(q);

//     // filter dropdown: All / Pending / Approved / Rejected
//     let matchesStatus = true;
//     if (filter === "Pending") {
//       matchesStatus =
//         backendStatus === "PENDING_HR" || backendStatus === "PENDING_ADMIN";
//     } else if (filter === "Approved") {
//       matchesStatus = backendStatus === "APPROVED";
//     } else if (filter === "Rejected") {
//       matchesStatus =
//         backendStatus === "REJECTED_HR" || backendStatus === "REJECTED_ADMIN";
//     } // if filter === "All" → keep matchesStatus = true

//     return matchesSearch && matchesStatus;
//   });
// }, [rows, search, filter]);


//   const pagesCount = Math.max(1, Math.ceil(filteredRows.length / perPage));
//   const visibleRows = filteredRows.slice(
//     (page - 1) * perPage,
//     page * perPage
//   );

//   const statusColor = (status) => {
//     switch (status) {
//       case "Approved":
//         return "success";
//       case "Rejected":
//         return "danger";
//       default:
//         return "warning";
//     }
//   };

//   const handleView = (row) => {
//     navigate(`/hr/employee/${row.id}`, { state: row });
//   };

//   const downloadCSV = () => {
//     const cols = ["Sl", "ID", "Name", "Aadhaar", "District", "Status"];
//     const lines = [cols.join(",")];

//     filteredRows.forEach((r, i) => {
//       const personal = r.personalData || r.personal || {};
//       const address = r.addressData || r.address || {};
//       const backendStatus = r.status || "PENDING_HR";
//       const uiStatus = mapBackendToUiStatus(backendStatus);

//       const row = [
//         i + 1,
//         r.id,
//         personal.name || "",
//         personal.aadhaar || "",
//         address.district || "",
//         uiStatus || "",
//       ];
//       lines.push(row.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","));
//     });

//     const blob = new Blob([lines.join("\n")], {
//       type: "text/csv;charset=utf-8;",
//     });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `approvals-hr-${new Date().toISOString().slice(0, 10)}.csv`;
//     document.body.appendChild(a);
//     a.click();
//     document.body.removeChild(a);
//     URL.revokeObjectURL(url);
//   };

//   if (loading) {
//     return (
//       <Container className="py-5 text-center">
//         <p>Loading HR approvals...</p>
//       </Container>
//     );
//   }

//   if (error) {
//     return (
//       <Container className="py-5">
//         <Alert color="danger">{error}</Alert>
//       </Container>
//     );
//   }

//   return (
//     <Container className="py-3 container-bg">
//       <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
//         <Card className="approval-card" style={{ width: "100%", maxWidth: 1100 }}>
//           <Typography
//             variant="h4"
//             fontWeight={700}
//             mb={3}
//             textAlign="center"
//             style={{ marginTop: 16 }}
//           >
//             HR Approval Page
//           </Typography>

//           <CardHeader>
//             <Row className="g-2 align-items-center">
//               <Col sm={6} md={6} lg={6}>
//                 <FormGroup className="mb-0">
//                   <Label className="small mb-1">
//                     Search (name / id / district)
//                   </Label>
//                   <Input
//                     value={search}
//                     onChange={(e) => {
//                       setSearch(e.target.value);
//                       setPage(1);
//                     }}
//                     placeholder="Search..."
//                   />
//                 </FormGroup>
//               </Col>

//               <Col sm={6} md={3} lg={3}>
//                 <FormGroup className="mb-0">
//                   <Label className="small mb-1">Status</Label>
//                   <Input
//                     type="select"
//                     value={filter}
//                     onChange={(e) => {
//                       setFilter(e.target.value);
//                       setPage(1);
//                     }}
//                   >
//                     <option>All</option>
//                     <option>Pending</option>
//                     <option>Approved</option>
//                     <option>Rejected</option>
//                   </Input>
//                 </FormGroup>
//               </Col>

//               <Col md={3} className="text-md-end mt-4 mb-0">
//                 <Button color="secondary" onClick={downloadCSV}>
//                   Export CSV
//                 </Button>
//               </Col>
//             </Row>
//           </CardHeader>

//           <CardBody>
//             <div className="table-responsive">
//               <Table hover bordered className="mb-0">
//                 <thead className="table-light">
//                   <tr>
//                     <th style={{ width: "60px" }}>Sl</th>
//                     <th>Name</th>
//                     <th>Aadhaar</th>
//                     <th>District</th>
//                     <th style={{ width: "120px" }}>Status</th>
//                     <th style={{ width: "140px" }}>Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {visibleRows.length === 0 ? (
//                     <tr>
//                       <td colSpan={6} className="text-center py-4">
//                         <div className="fw-semibold">No records found</div>
//                         <div className="text-muted">
//                           Try clearing filters or changing the search.
//                         </div>
//                       </td>
//                     </tr>
//                   ) : (
//                     visibleRows.map((row, idx) => {
//                       const personal = row.personalData || row.personal || {};
//                       const address = row.addressData || row.address || {};
//                       const backendStatus = row.status || "PENDING_HR";
//                       const uiStatus = mapBackendToUiStatus(backendStatus);

//                       return (
//                         <tr key={row.id}>
//                           <td>{(page - 1) * perPage + idx + 1}</td>
//                           <td>
//                             <div className="d-flex flex-column">
//                               <div className="fw-semibold">
//                                 {personal.name}
//                               </div>
//                               <small className="text-muted">{row.id}</small>
//                             </div>
//                           </td>
//                           <td>{maskAadhaar(personal.aadhaar)}</td>
//                           <td>{address.district}</td>
//                           <td>
//                             <Badge
//                               className="p-2"
//                               color={statusColor(uiStatus)}
//                               pill
//                             >
//                               {uiStatus}
//                             </Badge>
//                           </td>
//                           <td>
//                             <div className="d-flex">
//                               <Button
//                                 size="md"
//                                 color="primary"
//                                 onClick={() => handleView(row)}
//                               >
//                                 View
//                               </Button>
//                             </div>
//                           </td>
//                         </tr>
//                       );
//                     })
//                   )}
//                 </tbody>
//               </Table>
//             </div>

//             <Row className="mt-3 align-items-center">
//               <Col md={6}>
//                 <small className="text-muted">
//                   Tip: Click View to open the details page.
//                 </small>
//               </Col>

//               <Col md={6} className="text-md-end">
//                 <div className="d-inline-block">
//                   <FormGroup className="d-inline-block me-2 mb-0">
//                     <Label className="small">Rows</Label>
//                     <Input
//                       type="select"
//                       value={perPage}
//                       onChange={(e) => {
//                         setPerPage(parseInt(e.target.value, 10));
//                         setPage(1);
//                       }}
//                       style={{
//                         display: "inline-block",
//                         width: "90px",
//                         marginLeft: "8px",
//                       }}
//                     >
//                       <option value={5}>5</option>
//                       <option value={10}>10</option>
//                       <option value={25}>25</option>
//                     </Input>
//                   </FormGroup>

//                   <Pagination
//                     aria-label="Page navigation"
//                     className="d-inline-block mb-0"
//                   >
//                     <PaginationItem disabled={page === 1}>
//                       <PaginationLink
//                         previous
//                         onClick={() => setPage((p) => Math.max(1, p - 1))}
//                       />
//                     </PaginationItem>

//                     {Array.from({ length: pagesCount }).map((_, i) => (
//                       <PaginationItem active={page === i + 1} key={i}>
//                         <PaginationLink onClick={() => setPage(i + 1)}>
//                           {i + 1}
//                         </PaginationLink>
//                       </PaginationItem>
//                     ))}

//                     <PaginationItem disabled={page === pagesCount}>
//                       <PaginationLink
//                         next
//                         onClick={() =>
//                           setPage((p) => Math.min(pagesCount, p + 1))
//                         }
//                       />
//                     </PaginationItem>
//                   </Pagination>
//                 </div>
//               </Col>
//             </Row>
//           </CardBody>
//         </Card>
//       </Box>
//     </Container>
//   );
// }