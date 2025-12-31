// // src/client/employee/PersonalPage.jsx
// import React, { useState, useEffect } from "react";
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
// } from "reactstrap";
// import { useNavigate, useLocation } from "react-router-dom";
// import {
//   validators,
//   validatePhoto,
//   calculateAge,
// } from "../../utils/Validators";

// const DRAFT_KEY = "registrationDraft";

// // helper: convert File -> base64 string (returns Promise)
// function fileToBase64(file) {
//   return new Promise((resolve, reject) => {
//     if (!file) return resolve(null);
//     const reader = new FileReader();
//     reader.onload = () => resolve(reader.result);
//     reader.onerror = (err) => reject(err);
//     reader.readAsDataURL(file);
//   });
// }

// export default function PersonalPage() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [personalData, setPersonalData] = useState({
//     name: "",
//     aadhaar: "",
//     caste: "",
//     dob: "",
//     gender: "",
//     language: [],
//     mobile: "",
//     photo: null,
//     photoBase64: "",
//   });

//   const [touched, setTouched] = useState({});
//   const [errors, setErrors] = useState({});

//   // === LOAD DATA ON MOUNT ===
//   useEffect(() => {
//     // 1) if came from Welcome or another page with state.draft
//     if (location.state?.draft) {
//       setPersonalData((p) => ({
//         ...p,
//         ...location.state.draft,
//         photo: null, // we never keep File object in state from navigation
//       }));
//       return;
//     }

//     // 2) fallback: load from registrationDraft in localStorage
//     const raw = localStorage.getItem(DRAFT_KEY);
//     if (raw) {
//       try {
//         const parsed = JSON.parse(raw) || {};
//         setPersonalData((prev) => ({
//           ...prev,
//           name: parsed.name || prev.name,
//           aadhaar: parsed.aadhaar || prev.aadhaar,
//           caste: parsed.caste || prev.caste,
//           dob: parsed.dob || prev.dob,
//           gender: parsed.gender || prev.gender,
//           language: parsed.language || prev.language || [],
//           mobile: parsed.mobile || prev.mobile,
//           photoBase64: parsed.photoBase64 || prev.photoBase64 || "",
//         }));
//       } catch {
//         // ignore invalid JSON
//       }
//     }
//   }, [location.state]);

//   // === VALIDATION ===
//   const validateField = (name, value) => {
//     switch (name) {
//       case "name":
//         return validators.name(value) ? "" : "Enter a valid name.";
//       case "aadhaar":
//         return validators.aadhaar(value)
//           ? ""
//           : "Aadhaar must be 12 digits.";
//       case "dob":
//         return validators.dob(value) ? "" : "Enter a valid date.";
//       case "mobile":
//         return validators.mobile(value)
//           ? ""
//           : "Mobile must be 10 digits.";
//       case "gender":
//         return validators.gender(value) ? "" : "Select gender.";
//       case "language":
//         return validators.languages(value)
//           ? ""
//           : "Select at least one language.";
//       case "photo": {
//         const v = validatePhoto(value);
//         return v.ok ? "" : v.message;
//       }
//       default:
//         return "";
//     }
//   };

//   const validateAll = () => {
//     const next = {
//       name: validateField("name", personalData.name),
//       aadhaar: validateField("aadhaar", personalData.aadhaar),
//       dob: validateField("dob", personalData.dob),
//       mobile: validateField("mobile", personalData.mobile),
//       gender: validateField("gender", personalData.gender),
//       language: validateField("language", personalData.language),
//       photo: validateField("photo", personalData.photo),
//     };

//     Object.keys(next).forEach((k) => {
//       if (!next[k]) delete next[k];
//     });

//     setErrors(next);
//     return Object.keys(next).length === 0;
//   };

//   // === HANDLERS ===
//   const handleChange = (e) => {
//     const { name, value, type, files } = e.target;

//     if (type === "file") {
//       const file = files[0] || null;
//       setPersonalData((prev) => ({ ...prev, photo: file }));
//       if (touched.photo) {
//         setErrors((prev) => ({
//           ...prev,
//           photo: validateField("photo", file),
//         }));
//       }
//       return;
//     }

//     setPersonalData((prev) => ({ ...prev, [name]: value }));

//     if (touched[name]) {
//       setErrors((prev) => ({
//         ...prev,
//         [name]: validateField(name, value),
//       }));
//     }
//   };

//   const handleCheckboxChange = (e) => {
//     const { value, checked } = e.target;
//     setPersonalData((prev) => {
//       const nextLang = checked
//         ? [...prev.language, value]
//         : prev.language.filter((l) => l !== value);

//       if (touched.language) {
//         setErrors((p) => ({
//           ...p,
//           language: validateField("language", nextLang),
//         }));
//       }

//       return { ...prev, language: nextLang };
//     });
//   };

//   const handleBlur = (e) => {
//     const { name } = e.target;
//     setTouched((prev) => ({ ...prev, [name]: true }));
//     setErrors((prev) => ({
//       ...prev,
//       [name]: validateField(name, personalData[name]),
//     }));
//   };

//   // === SAVE DRAFT (FIXED: MERGE with existing draft) ===
//   const saveDraft = async (data) => {
//     // 1) Load existing draft so we don't lose address/bank
//     let current = {};
//     const raw = localStorage.getItem(DRAFT_KEY);
//     if (raw) {
//       try {
//         current = JSON.parse(raw) || {};
//       } catch {
//         current = {};
//       }
//     }

//     // 2) handle photo base64
//     let photoBase64 = data.photoBase64 || current.photoBase64 || "";
//     if (data.photo instanceof File) {
//       try {
//         photoBase64 = await fileToBase64(data.photo);
//       } catch (err) {
//         console.warn("Photo conversion failed", err);
//       }
//     }

//     // 3) build new draft – keep existing address/bank fields
//     const toSave = {
//       ...current, // keep village, district, bankName, etc.
//       // overwrite personal section only:
//       name: data.name,
//       aadhaar: data.aadhaar,
//       caste: data.caste,
//       dob: data.dob,
//       gender: data.gender,
//       language: data.language,
//       mobile: data.mobile,
//       photoBase64,
//       // never store File object
//       photo: undefined,
//       updatedAt: new Date().toISOString(),
//     };

//     localStorage.setItem(DRAFT_KEY, JSON.stringify(toSave));

//     // keep base64 in local state so preview shows
//     setPersonalData((p) => ({ ...p, photoBase64 }));
//   };

//   // === SAVE & CONTINUE ===
//   const onSaveContinue = async () => {
//     setTouched({
//       name: true,
//       aadhaar: true,
//       dob: true,
//       mobile: true,
//       gender: true,
//       language: true,
//       photo: true,
//     });

//     if (!validateAll()) return;

//     await saveDraft(personalData);

//     // go to address page
//     navigate("/address-page", { state: { personalData } });
//   };

//   const age = calculateAge(personalData.dob);

//   const isSaveDisabled = !(
//     validators.name(personalData.name) &&
//     validators.aadhaar(personalData.aadhaar) &&
//     validators.dob(personalData.dob) &&
//     validators.mobile(personalData.mobile) &&
//     validators.gender(personalData.gender) &&
//     validators.languages(personalData.language) &&
//     validatePhoto(personalData.photo).ok
//   );

//   // === UI ===
//   return (
//     <Container className="mt-4">
//       <Row className="justify-content-center">
//         <Col md="7">
//           <Card className="shadow-sm" style={{ borderRadius: 10 }}>
//             <CardBody style={{ padding: 22 }}>
//               <CardTitle
//                 tag="h5"
//                 className="mb-3 text-primary"
//                 style={{ fontSize: 18 }}
//               >
//                 Personal Details
//               </CardTitle>

//               <Form onSubmit={(e) => e.preventDefault()}>
//                 {/* Name */}
//                 <FormGroup className="mb-2">
//                   <Label className="fw-normal small">
//                     Name of the Employee
//                   </Label>
//                   <Input
//                     name="name"
//                     value={personalData.name}
//                     onChange={handleChange}
//                     onBlur={handleBlur}
//                     invalid={touched.name && !!errors.name}
//                     bsSize="sm"
//                   />
//                   <FormFeedback>{errors.name}</FormFeedback>
//                 </FormGroup>

//                 {/* Aadhaar */}
//                 <FormGroup className="mb-2">
//                   <Label className="fw-normal small">Aadhaar Number</Label>
//                   <Input
//                     name="aadhaar"
//                     maxLength="12"
//                     value={personalData.aadhaar}
//                     onChange={handleChange}
//                     onBlur={handleBlur}
//                     invalid={touched.aadhaar && !!errors.aadhaar}
//                     bsSize="sm"
//                   />
//                   <FormFeedback>{errors.aadhaar}</FormFeedback>
//                 </FormGroup>

//                 {/* Caste */}
//                 <FormGroup className="mb-2">
//                   <Label className="fw-normal small">Caste</Label>
//                   <Input
//                     type="select"
//                     name="caste"
//                     value={personalData.caste}
//                     onChange={handleChange}
//                     bsSize="sm"
//                   >
//                     <option value="">Select</option>
//                     <option>SC</option>
//                     <option>ST</option>
//                     <option>OBC</option>
//                     <option>General</option>
//                     <option>Others</option>
//                   </Input>
//                 </FormGroup>

//                 {/* DOB */}
//                 <FormGroup className="mb-2">
//                   <Label className="fw-normal small">Date of Birth</Label>
//                   <Input
//                     type="date"
//                     name="dob"
//                     value={personalData.dob}
//                     onChange={handleChange}
//                     onBlur={handleBlur}
//                     invalid={touched.dob && !!errors.dob}
//                     bsSize="sm"
//                   />
//                   <FormFeedback>{errors.dob}</FormFeedback>
//                   {personalData.dob && (
//                     <div className="small text-muted mt-1">
//                       Age: {age ?? "—"} years
//                     </div>
//                   )}
//                 </FormGroup>

//                 {/* Gender */}
//                 <FormGroup className="mb-2">
//                   <Label className="fw-normal small">Gender</Label>
//                   <div className="d-flex gap-3 small">
//                     {["Male", "Female", "Other"].map((g) => (
//                       <label
//                         key={g}
//                         className="d-flex align-items-center gap-1"
//                       >
//                         <Input
//                           type="radio"
//                           name="gender"
//                           value={g}
//                           checked={personalData.gender === g}
//                           onChange={handleChange}
//                           onBlur={handleBlur}
//                         />{" "}
//                         {g}
//                       </label>
//                     ))}
//                   </div>
//                   {touched.gender && errors.gender && (
//                     <div className="text-danger small mt-1">
//                       {errors.gender}
//                     </div>
//                   )}
//                 </FormGroup>

//                 {/* Languages */}
//                 <FormGroup className="mb-2">
//                   <Label className="fw-normal small">Language</Label>
//                   <div className="d-flex gap-3 small">
//                     {["Telugu", "English", "Hindi"].map((lang) => (
//                       <label
//                         key={lang}
//                         className="d-flex align-items-center gap-1"
//                       >
//                         <Input
//                           type="checkbox"
//                           value={lang}
//                           checked={personalData.language.includes(lang)}
//                           onChange={handleCheckboxChange}
//                           onBlur={() =>
//                             setTouched((t) => ({ ...t, language: true }))
//                           }
//                         />{" "}
//                         {lang}
//                       </label>
//                     ))}
//                   </div>
//                   {touched.language && errors.language && (
//                     <div className="text-danger small mt-1">
//                       {errors.language}
//                     </div>
//                   )}
//                 </FormGroup>

//                 {/* Mobile */}
//                 <FormGroup className="mb-2">
//                   <Label className="fw-normal small">Mobile Number</Label>
//                   <Input
//                     name="mobile"
//                     maxLength="10"
//                     value={personalData.mobile}
//                     onChange={handleChange}
//                     onBlur={handleBlur}
//                     invalid={touched.mobile && !!errors.mobile}
//                     bsSize="sm"
//                   />
//                   <FormFeedback>{errors.mobile}</FormFeedback>
//                 </FormGroup>

//                 {/* Photo */}
//                 <FormGroup className="mb-3">
//                   <Label className="fw-normal small">
//                     Photo (Max 2MB)
//                   </Label>
//                   <Input
//                     type="file"
//                     name="photo"
//                     accept="image/*"
//                     onChange={handleChange}
//                     onBlur={() => {
//                       setTouched((t) => ({ ...t, photo: true }));
//                       setErrors((e) => ({
//                         ...e,
//                         photo: validateField("photo", personalData.photo),
//                       }));
//                     }}
//                     bsSize="sm"
//                   />
//                   {touched.photo && errors.photo && (
//                     <div className="text-danger small mt-1">
//                       {errors.photo}
//                     </div>
//                   )}

//                   {personalData.photoBase64 && (
//                     <div className="mt-2">
//                       <img
//                         src={personalData.photoBase64}
//                         alt="preview"
//                         style={{
//                           height: 90,
//                           borderRadius: 6,
//                           objectFit: "cover",
//                         }}
//                       />
//                     </div>
//                   )}
//                 </FormGroup>

//                 {/* Buttons */}
//                 <Row className="gx-3">
//                   <Col xs="12" md="6" className="d-grid">
//                     <Button
//                       color="secondary"
//                       outline
//                       size="sm"
//                       className="py-2"
//                       onClick={() => navigate("/dashboard")}
//                     >
//                       Back
//                     </Button>
//                   </Col>

//                   <Col xs="12" md="6" className="d-grid">
//                     <Button
//                       color="primary"
//                       size="sm"
//                       className="py-2"
//                       onClick={onSaveContinue}
//                       disabled={isSaveDisabled}
//                     >
//                       Save &amp; Continue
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
