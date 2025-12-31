// // src/client/employee/ConfirmationPage.jsx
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
// } from "reactstrap";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   createUser,
//   getUserBySignUpId,
//   updateUserBySignUpId,
// } from "../../services/EmployeeFormService";

// const DRAFT_KEY = "registrationDraft";

// function ConfirmationPage() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const [personalData, setPersonalData] = useState(null);
//   const [addressData, setAddressData] = useState(null);
//   const [bankData, setBankData] = useState(null);
//   const [signUpId, setSignUpId] = useState(null);

//   useEffect(() => {
//     const idFromLS = localStorage.getItem("signUpId");
//     if (idFromLS) {
//       setSignUpId(Number(idFromLS));
//     }

//     // 1️⃣ Prefer navigation state (coming from BankPage)
//     if (
//       location.state?.personalData ||
//       location.state?.addressData ||
//       location.state?.bankData
//     ) {
//       setPersonalData(location.state.personalData || null);
//       setAddressData(location.state.addressData || null);
//       setBankData(location.state.bankData || null);
//       return;
//     }

//     // 2️⃣ Fallback to draft from localStorage
//     const raw = localStorage.getItem(DRAFT_KEY);
//     if (raw) {
//       try {
//         const parsed = JSON.parse(raw);

//         setPersonalData({
//           name: parsed.name,
//           aadhaar: parsed.aadhaar,
//           caste: parsed.caste,
//           dob: parsed.dob,
//           gender: parsed.gender,
//           language: parsed.language,
//           mobile: parsed.mobile,
//           photoBase64: parsed.photoBase64,
//         });

//         setAddressData({
//           village: parsed.village,
//           block: parsed.block,
//           district: parsed.district,
//           pinCode: parsed.pinCode,
//         });

//         setBankData({
//           bankName: parsed.bankName,
//           accountNumber: parsed.accountNumber,
//           branch: parsed.branch,
//           ifscCode: parsed.ifscCode,
//         });
//       } catch (e) {
//         console.error("Invalid draft JSON", e);
//       }
//     }
//   }, [location.state]);

//   // 🔁 Edit button: rebuild draft so all 3 pages get data
//   const handleEdit = () => {
//     const draft = {
//       // personal
//       name: personalData?.name || "",
//       aadhaar: personalData?.aadhaar || "",
//       caste: personalData?.caste || "",
//       dob: personalData?.dob || "",
//       gender: personalData?.gender || "",
//       language: personalData?.language || [],
//       mobile: personalData?.mobile || "",
//       photoBase64: personalData?.photoBase64 || "",

//       // address
//       village: addressData?.village || "",
//       block: addressData?.block || "",
//       district: addressData?.district || "",
//       pinCode: addressData?.pinCode || "",

//       // bank
//       bankName: bankData?.bankName || "",
//       accountNumber: bankData?.accountNumber || "",
//       branch: bankData?.branch || "",
//       ifscCode: bankData?.ifscCode || "",
//     };

//     localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));

//     // Go back to personal page with full draft
//     navigate("/personal-page", { state: { draft } });
//   };

//  const handleFinalSubmit = async () => {
//   const user = JSON.parse(localStorage.getItem("user"));

//   const payload = {
//     userId: user.userId,
//     serviceId: user.services[0].serviceId,
//     dataJson: JSON.stringify({
//       personalData,
//       addressData,
//       bankData
//     })
//   };

//   await axios.post(
//     "http://localhost:9090/api/applications/submit",
//     payload
//   );

//   alert("Application submitted successfully");
//   localStorage.removeItem("registrationDraft");
//   navigate("/dashboard");
// };


//   return (
//     <Container className="mt-5">
//       <Row className="justify-content-center">
//         <Col md="8">
//           <Card className="shadow-lg">
//             <CardBody style={{ padding: 24 }}>
//               <CardTitle tag="h4" className="mb-4">
//                 Registration Summary
//               </CardTitle>

//               <Table bordered responsive>
//                 <tbody>
//                   <tr>
//                     <th>Name</th>
//                     <td>{personalData?.name}</td>
//                   </tr>
//                   <tr>
//                     <th>Aadhaar</th>
//                     <td>{personalData?.aadhaar}</td>
//                   </tr>
//                   <tr>
//                     <th>Gender</th>
//                     <td>{personalData?.gender}</td>
//                   </tr>
//                   <tr>
//                     <th>Mobile</th>
//                     <td>{personalData?.mobile}</td>
//                   </tr>
//                   <tr>
//                     <th>Village</th>
//                     <td>{addressData?.village}</td>
//                   </tr>
//                   <tr>
//                     <th>District / Block / PIN</th>
//                     <td>
//                       {addressData?.district} / {addressData?.block} /{" "}
//                       {addressData?.pinCode}
//                     </td>
//                   </tr>
//                   <tr>
//                     <th>Bank</th>
//                     <td>{bankData?.bankName}</td>
//                   </tr>
//                   <tr>
//                     <th>Account Number</th>
//                     <td>{bankData?.accountNumber}</td>
//                   </tr>
//                   <tr>
//                     <th>IFSC</th>
//                     <td>{bankData?.ifscCode}</td>
//                   </tr>
//                   <tr>
//                     <th>Photo</th>
//                     <td>
//                       {personalData?.photoBase64 ? (
//                         <img
//                           src={personalData.photoBase64}
//                           alt="Photo"
//                           style={{
//                             height: 120,
//                             borderRadius: 6,
//                             objectFit: "cover",
//                           }}
//                         />
//                       ) : (
//                         "No photo uploaded"
//                       )}
//                     </td>
//                   </tr>
//                 </tbody>
//               </Table>

//               <div className="d-flex gap-3 justify-content-end">
//                 <Button color="secondary" outline onClick={handleEdit}>
//                   Edit
//                 </Button>
//                 <Button color="success" onClick={handleFinalSubmit}>
//                   Submit
//                 </Button>
//               </div>
//             </CardBody>
//           </Card>
//         </Col>
//       </Row>
//     </Container>
//   );
// }

// export default ConfirmationPage;
