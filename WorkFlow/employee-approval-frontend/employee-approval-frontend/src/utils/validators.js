// // src/utils/Validators.js

// export const validators = {
//   // Aadhaar: exactly 12 numeric digits
//   aadhaar: (v) => /^\d{12}$/.test((v || "").toString().trim()),

//   // Mobile: exactly 10 numeric digits
//   mobile: (v) => /^\d{10}$/.test((v || "").toString().trim()),

//   // Pin code: 6 digits
//   pin: (v) => /^\d{6}$/.test((v || "").toString().trim()),

//   // IFSC: 4 letters, 0, 6 alphanumeric (case-insensitive)
//   ifsc: (v) =>
//     /^[A-Za-z]{4}0[A-Za-z0-9]{6}$/.test((v || "").toString().toUpperCase()),

//   // Name: at least 2 characters, letters, spaces, dots or hyphens allowed
//   name: (v) =>
//     typeof v === "string" &&
//     v.trim().length >= 2 &&
//     /^[A-Za-z .'-]{2,}$/.test(v.trim()),

//   // DOB: ISO date string (YYYY-MM-DD) and not in the future and reasonable range
//   dob: (v) => {
//     if (!v) return false;
//     const d = new Date(v);
//     if (Number.isNaN(d.getTime())) return false;
//     const today = new Date();
//     if (d > today) return false;
//     const age = calculateAge(v);
//     if (age === null || age < 0 || age > 120) return false;
//     return true;
//   },

//   // Languages: array with at least one selected
//   languages: (arr) => Array.isArray(arr) && arr.length > 0,

//   // Gender: one of expected values
//   gender: (v) => ["Male", "Female", "Other"].includes(v),

//   // Simple non-empty validator for location fields
//   location: (v) => typeof v === "string" && v.trim().length > 0,

//   // Account number: 6-20 digits (adjust if your bank rules differ)
//   accountNumber: (v) => /^\d{6,20}$/.test((v || "").toString().trim()),
// };

// // Validate photo helper retained if you used earlier (optional)
// export function validatePhoto(file, maxBytes = 2 * 1024 * 1024) {
//   if (!file) return { ok: true, message: "" };
//   if (!(file instanceof File)) return { ok: false, message: "Invalid file." };
//   if (!file.type || !file.type.startsWith("image/"))
//     return { ok: false, message: "Photo must be an image file." };
//   if (file.size > maxBytes)
//     return { ok: false, message: `Photo must be ≤ ${maxBytes / (1024 * 1024)} MB.` };
//   return { ok: true, message: "" };
// }

// export function calculateAge(dobString) {
//   if (!dobString) return null;
//   const d = new Date(dobString);
//   if (Number.isNaN(d.getTime())) return null;
//   const today = new Date();
//   let age = today.getFullYear() - d.getFullYear();
//   const m = today.getMonth() - d.getMonth();
//   if (m < 0 || (m === 0 && today.getDate() < d.getDate())) age--;
//   return age;
// }
