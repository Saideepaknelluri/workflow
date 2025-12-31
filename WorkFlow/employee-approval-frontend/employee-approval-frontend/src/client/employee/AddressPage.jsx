// // src/employee/AddressPage.jsx
// import React, { useState, useEffect, useRef } from "react";
// import {
//   Container,
//   Row,
//   Col,
//   Card,
//   CardBody,
//   CardTitle,
//   Button,
//   Form,
//   FormGroup,
//   Label,
//   Input,
//   FormFeedback,
//   Spinner,
// } from "reactstrap";
// import { useNavigate, useLocation } from "react-router-dom";
// import { validators } from "../../utils/Validators"; // as you specified

// const DRAFT_KEY = "registrationDraft";

// /**
//  * AddressPage with PIN -> District/Block autocomplete using
//  * https://api.postalpincode.in/pincode/{pincode}
//  *
//  * Notes:
//  * - API is public and CORS-friendly in most environments.
//  * - We debounce user typing to avoid excessive calls.
//  */
//  function AddressPage() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [addressData, setAddressData] = useState({
//     village: "",
//     block: "",
//     district: "",
//     pinCode: "",
//   });

//   const [touched, setTouched] = useState({});
//   const [errors, setErrors] = useState({});

//   // pin lookup UI state
//   const [pinLoading, setPinLoading] = useState(false);
//   const [pinError, setPinError] = useState("");
//   const [districtOptions, setDistrictOptions] = useState([]);
//   const [blockOptions, setBlockOptions] = useState([]);

//   // debounce ref
//   const debounceRef = useRef(null);

//   useEffect(() => {
//     // load existing draft if any (support flat or nested)
//     if (location.state?.addressData) {
//       setAddressData((p) => ({ ...p, ...location.state.addressData }));
//       return;
//     }
//     const raw = localStorage.getItem(DRAFT_KEY);
//     if (raw) {
//       try {
//         const parsed = JSON.parse(raw) || {};
//         const merged = parsed.address || parsed;
//         setAddressData((prev) => ({
//           ...prev,
//           village: merged.village || prev.village,
//           block: merged.block || prev.block,
//           district: merged.district || prev.district,
//           pinCode: merged.pinCode || prev.pinCode,
//         }));
//       } catch (err) {
//         // ignore invalid stored draft
//       }
//     }
//   }, [location.state]);

//   // validate functions
//   const validateField = (name, value) => {
//     switch (name) {
//       case "village":
//         return validators.location(value) ? "" : "Enter village.";
//       case "block":
//         return validators.location(value) ? "" : "Select block.";
//       case "district":
//         return validators.location(value) ? "" : "Select district.";
//       case "pinCode":
//         return validators.pin(value) ? "" : "Pin code must be 6 digits.";
//       default:
//         return "";
//     }
//   };

//   const validateAll = () => {
//     const next = {
//       village: validateField("village", addressData.village),
//       block: validateField("block", addressData.block),
//       district: validateField("district", addressData.district),
//       pinCode: validateField("pinCode", addressData.pinCode),
//     };
//     Object.keys(next).forEach((k) => {
//       if (!next[k]) delete next[k];
//     });
//     setErrors(next);
//     return Object.keys(next).length === 0;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setAddressData((prev) => ({ ...prev, [name]: value }));

//     if (touched[name]) {
//       setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
//     }

//     if (name === "pinCode") {
//       setPinError("");
//       setDistrictOptions([]);
//       setBlockOptions([]);

//       // debounce lookup; only when 6 digits valid
//       if (debounceRef.current) clearTimeout(debounceRef.current);
//       debounceRef.current = setTimeout(() => {
//         if (validators.pin(value)) {
//           lookupPin(value);
//         }
//       }, 600);
//     }
//   };

//   const handleBlur = (e) => {
//     const { name } = e.target;
//     setTouched((prev) => ({ ...prev, [name]: true }));
//     setErrors((prev) => ({ ...prev, [name]: validateField(name, addressData[name]) }));
//   };

//   // Call public PIN API and extract district/block suggestions
//   const lookupPin = async (pin) => {
//     setPinLoading(true);
//     setPinError("");
//     try {
//       const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
//       const json = await res.json();
//       // API returns an array; check first item
//       const first = Array.isArray(json) && json[0];
//       if (!first || first.Status !== "Success" || !Array.isArray(first.PostOffice) || first.PostOffice.length === 0) {
//         setPinError("No data found for this PIN.");
//         setPinLoading(false);
//         return;
//       }

//       // extract unique districts and blocks/taluks from returned PostOffice list
//       const posts = first.PostOffice;
//       const districts = Array.from(new Set(posts.map((p) => p.District).filter(Boolean)));
//       // Block field in API is sometimes 'Block' or 'Taluk' or empty; fallback to 'Division' or 'Name'
//       const blocks = Array.from(
//         new Set(
//           posts.map((p) => p.Block || p.Taluk || p.Division || p.Name).filter(Boolean)
//         )
//       );

//       setDistrictOptions(districts);
//       setBlockOptions(blocks);

//       // If UI fields are empty or different, auto-fill them with the first suggestion (but do not overwrite user-edits)
//       setAddressData((prev) => {
//         const next = { ...prev };
//         if ((!prev.district || prev.district.trim() === "") && districts[0]) next.district = districts[0];
//         if ((!prev.block || prev.block.trim() === "") && blocks[0]) next.block = blocks[0];
//         return next;
//       });
//     } catch (err) {
//       setPinError("Failed to lookup PIN. Try again.");
//     } finally {
//       setPinLoading(false);
//     }
//   };

//   // Save unified draft (merge personal + address + bank if present)
//   const saveDraftToLocal = (addr) => {
//     const raw = localStorage.getItem(DRAFT_KEY);
//     let current = {};
//     if (raw) {
//       try {
//         current = JSON.parse(raw) || {};
//       } catch (err) {
//         current = {};
//       }
//     }

//     const toSave = {
//       ...current,
//       village: addr.village,
//       block: addr.block,
//       district: addr.district,
//       pinCode: addr.pinCode,
//       updatedAt: new Date().toISOString(),
//     };

//     localStorage.setItem(DRAFT_KEY, JSON.stringify(toSave));
//   };

//   const onSaveContinue = () => {
//     setTouched({ village: true, block: true, district: true, pinCode: true });
//     if (!validateAll()) return;
//     saveDraftToLocal(addressData);
//     navigate("/bank-page", { state: { addressData } });
//   };

//   const isDisabled =
//     !validators.location(addressData.village) ||
//     !validators.location(addressData.block) ||
//     !validators.location(addressData.district) ||
//     !validators.pin(addressData.pinCode);

//   return (
//     <Container className="mt-4">
//       <Row className="justify-content-center">
//         <Col md="7">
//           <Card className="shadow-sm" style={{ borderRadius: 10 }}>
//             <CardBody style={{ padding: 24 }}>
//               <CardTitle tag="h5" className="mb-3 text-primary" style={{ fontSize: 18, fontWeight: 600 }}>
//                 Address Details
//               </CardTitle>

//               <Form onSubmit={(e) => e.preventDefault()}>
//                 {/* Village */}
//                 <FormGroup className="mb-2">
//                   <Label className="fw-normal small">Village</Label>
//                   <Input
//                     type="text"
//                     name="village"
//                     value={addressData.village}
//                     onChange={handleChange}
//                     onBlur={handleBlur}
//                     invalid={touched.village && !!errors.village}
//                     bsSize="sm"
//                     placeholder="Enter village"
//                   />
//                   <FormFeedback>{errors.village}</FormFeedback>
//                 </FormGroup>

//                 {/* PIN code + lookup */}
//                 <FormGroup className="mb-2">
//                   <Label className="fw-normal small">Pin Code</Label>
//                   <div className="d-flex align-items-center gap-2">
//                     <Input
//                       type="text"
//                       name="pinCode"
//                       maxLength="6"
//                       value={addressData.pinCode}
//                       onChange={handleChange}
//                       onBlur={handleBlur}
//                       invalid={touched.pinCode && !!errors.pinCode}
//                       bsSize="sm"
//                       placeholder="6 digit pin code"
//                     />
//                     <div style={{ minWidth: 92 }}>
//                       {pinLoading ? (
//                         <div className="d-flex align-items-center gap-2" style={{ fontSize: 13 }}>
//                           <Spinner size="sm" /> <span>Lookup</span>
//                         </div>
//                       ) : pinError ? (
//                         <div className="text-danger small" style={{ fontSize: 12 }}>{pinError}</div>
//                       ) : districtOptions.length > 0 ? (
//                         <div className="text-success small" style={{ fontSize: 12 }}>Auto-filled</div>
//                       ) : (
//                         <div className="text-muted small" style={{ fontSize: 12 }}>Enter PIN</div>
//                       )}
//                     </div>
//                   </div>
//                   <FormFeedback>{errors.pinCode}</FormFeedback>
//                 </FormGroup>

//                 {/* District */}
//                 <FormGroup className="mb-2">
//                   <Label className="fw-normal small">District</Label>
//                   <Input
//                     type="select"
//                     name="district"
//                     value={addressData.district}
//                     onChange={handleChange}
//                     onBlur={handleBlur}
//                     invalid={touched.district && !!errors.district}
//                     bsSize="sm"
//                   >
//                     <option value="">{districtOptions.length ? "Select district (auto-populated)" : "Select district"}</option>
//                     {districtOptions.map((d) => (
//                       <option key={d} value={d}>
//                         {d}
//                       </option>
//                     ))}
//                     {/* Allow fallback: if no options from API, keep existing value */}
//                     {!districtOptions.length && addressData.district && (
//                       <option value={addressData.district}>{addressData.district}</option>
//                     )}
//                   </Input>
//                   <FormFeedback>{errors.district}</FormFeedback>
//                 </FormGroup>

//                 {/* Block */}
//                 <FormGroup className="mb-2">
//                   <Label className="fw-normal small">Block</Label>
//                   <Input
//                     type="select"
//                     name="block"
//                     value={addressData.block}
//                     onChange={handleChange}
//                     onBlur={handleBlur}
//                     invalid={touched.block && !!errors.block}
//                     bsSize="sm"
//                   >
//                     <option value="">{blockOptions.length ? "Select block (auto-populated)" : "Select block"}</option>
//                     {blockOptions.map((b) => (
//                       <option key={b} value={b}>
//                         {b}
//                       </option>
//                     ))}
//                     {!blockOptions.length && addressData.block && (
//                       <option value={addressData.block}>{addressData.block}</option>
//                     )}
//                   </Input>
//                   <FormFeedback>{errors.block}</FormFeedback>
//                 </FormGroup>

//                 {/* Buttons */}
//                 <Row className="gx-3">
//                   <Col xs="12" md="6" className="d-grid">
//                     <Button
//                       color="secondary"
//                       outline
//                       className="py-2"
//                       onClick={() => navigate("/personal-page")}
//                       size="sm"
//                       style={{ fontSize: 14 }}
//                     >
//                       Back
//                     </Button>
//                   </Col>

//                   <Col xs="12" md="6" className="d-grid">
//                     <Button
//                       color="primary"
//                       className="py-2"
//                       onClick={onSaveContinue}
//                       disabled={isDisabled}
//                       size="sm"
//                       style={{ fontSize: 14 }}
//                     >
//                       Save & Continue
//                     </Button>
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
// export default AddressPage