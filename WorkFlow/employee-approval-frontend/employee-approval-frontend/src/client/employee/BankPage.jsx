// // src/employee/BankPage.jsx
// import React, { useState, useEffect } from "react";
// import {
//   Container, Row, Col, Card, CardBody, CardTitle, Button, Form,
//   FormGroup, Label, Input, FormFeedback
// } from "reactstrap";
// import { useNavigate, useLocation } from "react-router-dom";
// import { validators } from "../../utils/Validators";

// const DRAFT_KEY = "registrationDraft";

//  function BankPage() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [bankData, setBankData] = useState({
//     bankName: "", accountNumber: "", branch: "", ifscCode: ""
//   });
//   const [touched, setTouched] = useState({});
//   const [errors, setErrors] = useState({});

//   useEffect(() => {
//     if (location.state?.bankData) {
//       setBankData((p) => ({ ...p, ...location.state.bankData }));
//       return;
//     }
//     const raw = localStorage.getItem(DRAFT_KEY);
//     if (raw) {
//       try {
//         const parsed = JSON.parse(raw) || {};
//         setBankData({
//           bankName: parsed.bankName || "",
//           accountNumber: parsed.accountNumber || "",
//           branch: parsed.branch || "",
//           ifscCode: parsed.ifscCode || ""
//         });
//       } catch {}
//     }
//   }, [location.state]);

//   const validateField = (name, value) => {
//     switch (name) {
//       case "bankName": return validators.location(value) ? "" : "Enter bank name.";
//       case "accountNumber": return validators.accountNumber(value) ? "" : "Account must be 6–20 digits.";
//       case "branch": return validators.location(value) ? "" : "Enter branch.";
//       case "ifscCode": return validators.ifsc(value) ? "" : "Enter valid IFSC.";
//       default: return "";
//     }
//   };

//   const validateAll = () => {
//     const next = {
//       bankName: validateField("bankName", bankData.bankName),
//       accountNumber: validateField("accountNumber", bankData.accountNumber),
//       branch: validateField("branch", bankData.branch),
//       ifscCode: validateField("ifscCode", bankData.ifscCode),
//     };
//     Object.keys(next).forEach(k => { if (!next[k]) delete next[k]; });
//     setErrors(next);
//     return Object.keys(next).length === 0;
//   };

//   const handleChange = e => {
//     const { name, value } = e.target;
//     const v = name === "ifscCode" ? (value || "").toUpperCase() : value;
//     setBankData(prev => ({ ...prev, [name]: v }));
//     if (touched[name]) setErrors(prev => ({ ...prev, [name]: validateField(name, v) }));
//   };

//   const handleBlur = e => {
//     const { name } = e.target;
//     setTouched(prev => ({ ...prev, [name]: true }));
//     setErrors(prev => ({ ...prev, [name]: validateField(name, bankData[name]) }));
//   };

//   const saveBankToDraft = (data) => {
//     // merge into registrationDraft
//     const raw = localStorage.getItem(DRAFT_KEY);
//     let current = {};
//     if (raw) {
//       try { current = JSON.parse(raw) || {}; } catch {}
//     }
//     const toSave = { ...current, bankName: data.bankName, accountNumber: data.accountNumber, branch: data.branch, ifscCode: data.ifscCode, updatedAt: new Date().toISOString() };
//     localStorage.setItem(DRAFT_KEY, JSON.stringify(toSave));
//   };

//   // Clear ALL forms (user requested: clear three forms' data)
//   const clearForm = () => {
//     // remove the unified draft entirely
//     localStorage.removeItem(DRAFT_KEY);
//     // reset UI states
//     setBankData({ bankName: "", accountNumber: "", branch: "", ifscCode: "" });
//     setTouched({});
//     setErrors({});
//     // optionally navigate to Welcome or stay — we stay here
//   };

//   // On this page Submit moves to Confirmation page (final submit happens on Confirmation)
//   const handleContinueToConfirmation = () => {
//     setTouched({ bankName: true, accountNumber: true, branch: true, ifscCode: true });
//     if (!validateAll()) return;
//     saveBankToDraft(bankData);
//     // navigate to confirmation page with state (we pass current objects)
//     const raw = localStorage.getItem(DRAFT_KEY);
//     let current = {};
//     if (raw) {
//       try { current = JSON.parse(raw) || {}; } catch {}
//     }
//     const personal = {
//       name: current.name, aadhaar: current.aadhaar, caste: current.caste, dob: current.dob,
//       gender: current.gender, language: current.language, mobile: current.mobile, photoBase64: current.photoBase64
//     };
//     const address = {
//       village: current.village, block: current.block, district: current.district, pinCode: current.pinCode
//     };
//     navigate("/confirmation-page", { state: { personalData: personal, addressData: address, bankData }});
//   };

//   return (
//     <Container className="mt-4">
//       <Row className="justify-content-center">
//         <Col md="7">
//           <Card className="shadow-sm" style={{ borderRadius: 10 }}>
//             <CardBody style={{ padding: 22 }}>
//               <CardTitle tag="h5" className="mb-3 text-primary">Bank Details</CardTitle>

//               <Form onSubmit={(e) => e.preventDefault()}>
//                 <FormGroup className="mb-2">
//                   <Label className="fw-normal small">Bank Name</Label>
//                   <Input name="bankName" value={bankData.bankName} onChange={handleChange} onBlur={handleBlur} invalid={touched.bankName && !!errors.bankName} bsSize="sm"/>
//                   <FormFeedback>{errors.bankName}</FormFeedback>
//                 </FormGroup>

//                 <FormGroup className="mb-2">
//                   <Label className="fw-normal small">Account Number</Label>
//                   <Input name="accountNumber" value={bankData.accountNumber} onChange={handleChange} onBlur={handleBlur} invalid={touched.accountNumber && !!errors.accountNumber} bsSize="sm"/>
//                   <FormFeedback>{errors.accountNumber}</FormFeedback>
//                 </FormGroup>

//                 <FormGroup className="mb-2">
//                   <Label className="fw-normal small">Branch</Label>
//                   <Input name="branch" value={bankData.branch} onChange={handleChange} onBlur={handleBlur} invalid={touched.branch && !!errors.branch} bsSize="sm"/>
//                   <FormFeedback>{errors.branch}</FormFeedback>
//                 </FormGroup>

//                 <FormGroup className="mb-3">
//                   <Label className="fw-normal small">IFSC Code</Label>
//                   <Input name="ifscCode" maxLength="11" value={bankData.ifscCode} onChange={handleChange} onBlur={handleBlur} invalid={touched.ifscCode && !!errors.ifscCode} bsSize="sm"/>
//                   <FormFeedback>{errors.ifscCode}</FormFeedback>
//                 </FormGroup>

//                 <Row className="gx-2">
//                   <Col xs="12" md="4" className="d-grid">
//                     <Button color="secondary" outline size="sm" onClick={() => navigate("/address-page")}>Back</Button>
//                   </Col>

//                   <Col xs="12" md="4" className="d-grid">
//                     <Button color="warning" outline size="sm" onClick={clearForm}>Clear Form</Button>
//                   </Col>

//                   <Col xs="12" md="4" className="d-grid">
//                     <Button color="primary" size="sm" onClick={handleContinueToConfirmation}>Save & Review</Button>
//                   </Col>
//                 </Row>

//               </Form>
//             </CardBody>
//           </Card>
//         </Col>
//       </Row>
//     </Container>
//   );
// }
// export  default BankPage