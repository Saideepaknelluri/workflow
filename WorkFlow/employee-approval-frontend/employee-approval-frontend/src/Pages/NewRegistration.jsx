import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Stepper,
  Step,
  StepLabel,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useSelector } from 'react-redux';

const steps = ["Personal Info", "Address", "Bank Info"];

export default function NewRegistration({
  existingData = null,
  applicationId = null,
  isResubmit = false
}) {
  const navigate = useNavigate();
  const user = useSelector(state => state.user.user) || JSON.parse(localStorage.getItem("user"));

  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState(
    existingData || {
      personal: { firstName: "", lastName: "", dob: "", gender: "", aadhaar: "", pan: "" },
      address: { addressLine1: "", city: "", state: "", postalCode: "", country: "India" },
      bank: { bankName: "", accountNumber: "", ifsc: "" }
    }
  );

  const [errors, setErrors] = useState({});

  const handleChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
  };

  const validateStep = (step) => {
    const err = {};
    if (step === 0) {
      const p = formData.personal;
      if (!p.firstName) err.firstName = 'First name is required';
      if (!p.lastName) err.lastName = 'Last name is required';
      if (!p.dob) err.dob = 'Date of birth is required';
      else if (new Date(p.dob) > new Date()) err.dob = 'Date of birth cannot be in the future';
      if (!p.gender) err.gender = 'Gender is required';
      if (!p.aadhaar) err.aadhaar = 'Aadhaar is required';
      else if (!/^[0-9]{12}$/.test(p.aadhaar)) err.aadhaar = 'Aadhaar must be 12 digits';
      if (!p.pan) err.pan = 'PAN is required';
      else if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(p.pan.toUpperCase())) err.pan = 'PAN must be in format AAAAANNNN(A)';
    }

    if (step === 1) {
      const a = formData.address;
      if (!a.addressLine1) err.addressLine1 = 'Address line is required';
      if (!a.city) err.city = 'City is required';
      if (!a.state) err.state = 'State is required';
      if (!a.postalCode) err.postalCode = 'Postal code is required';
      else if (!/^[0-9]{5,6}$/.test(a.postalCode)) err.postalCode = 'Invalid postal code';
    }

    if (step === 2) {
      const b = formData.bank;
      if (!b.bankName) err.bankName = 'Bank name is required';
      if (!b.accountNumber) err.accountNumber = 'Account number is required';
      else if (!/^[0-9]{6,20}$/.test(b.accountNumber)) err.accountNumber = 'Invalid account number';
      if (!b.ifsc) err.ifsc = 'IFSC is required';
      else if (!/^[A-Za-z]{4}0[A-Za-z0-9]{6}$/.test(b.ifsc)) err.ifsc = 'Invalid IFSC format';
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(activeStep)) return;
    activeStep < steps.length - 1 ? setActiveStep(s => s + 1) : handleSubmit();
  };

  const handleBack = () => setActiveStep(s => s - 1);

  const handleSubmit = async () => {
    // final validation
    if (!validateStep(2)) {
      alert('Please fix validation errors before submitting');
      return;
    }

    try {
      if (isResubmit) {
        // 🔥 PUT — not POST
        await axios.put(
          `http://localhost:9090/api/applications/${applicationId}/resubmit`,
          { data: formData }
        );
      } else {
        await axios.post(
          "http://localhost:9090/api/applications",
          {
            userId: user.userId,
            serviceId: 1,
            referenceNo: `EMPREG-${Date.now()}`,
            data: formData
          }
        );
      }

      navigate("/application-dashboard");
    } catch {
      alert("Submission failed");
    }
  };

  return (
    <Box display="flex" justifyContent="center" p={4}>
      <Paper sx={{ p: 4, width: 650 }}>
        <Typography variant="h5" textAlign="center" mb={3}>
          {isResubmit ? "Update Application" : "New Registration"}
        </Typography>

        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map(s => (
            <Step key={s}><StepLabel>{s}</StepLabel></Step>
          ))}
        </Stepper>

        <Box mt={3} display="flex" flexDirection="column" gap={2}>
          {activeStep === 0 && (
            <>
              <TextField
                label="First Name"
                value={formData.personal.firstName}
                onChange={e => handleChange('personal','firstName',e.target.value)}
                error={Boolean(errors.firstName)}
                helperText={errors.firstName}
                fullWidth
              />

              <TextField
                label="Last Name"
                value={formData.personal.lastName}
                onChange={e => handleChange('personal','lastName',e.target.value)}
                error={Boolean(errors.lastName)}
                helperText={errors.lastName}
                fullWidth
              />

              <TextField
                label="Date of Birth"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={formData.personal.dob}
                onChange={e => handleChange('personal','dob',e.target.value)}
                error={Boolean(errors.dob)}
                helperText={errors.dob}
                fullWidth
              />

              <FormControl error={Boolean(errors.gender)} fullWidth>
                <InputLabel id="gender-label">Gender</InputLabel>
                <Select
                  labelId="gender-label"
                  label="Gender"
                  value={formData.personal.gender}
                  onChange={e => handleChange('personal','gender',e.target.value)}
                >
                  <MenuItem value="">Select</MenuItem>
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </Select>
                {errors.gender && <FormHelperText>{errors.gender}</FormHelperText>}
              </FormControl>

              <TextField
                label="Aadhaar"
                value={formData.personal.aadhaar}
                onChange={e => handleChange('personal','aadhaar',e.target.value)}
                error={Boolean(errors.aadhaar)}
                helperText={errors.aadhaar}
                fullWidth
              />

              <TextField
                label="PAN"
                value={formData.personal.pan}
                onChange={e => handleChange('personal','pan',e.target.value.toUpperCase())}
                error={Boolean(errors.pan)}
                helperText={errors.pan}
                fullWidth
              />
            </>
          )}

          {activeStep === 1 && (
            <>
              <TextField
                label="Address Line 1"
                value={formData.address.addressLine1}
                onChange={e => handleChange('address','addressLine1',e.target.value)}
                error={Boolean(errors.addressLine1)}
                helperText={errors.addressLine1}
                fullWidth
              />

              <TextField
                label="City"
                value={formData.address.city}
                onChange={e => handleChange('address','city',e.target.value)}
                error={Boolean(errors.city)}
                helperText={errors.city}
                fullWidth
              />

              <TextField
                label="State"
                value={formData.address.state}
                onChange={e => handleChange('address','state',e.target.value)}
                error={Boolean(errors.state)}
                helperText={errors.state}
                fullWidth
              />

              <TextField
                label="Postal Code"
                value={formData.address.postalCode}
                onChange={e => handleChange('address','postalCode',e.target.value)}
                error={Boolean(errors.postalCode)}
                helperText={errors.postalCode}
                fullWidth
              />
            </>
          )}

          {activeStep === 2 && (
            <>
              <TextField
                label="Bank Name"
                value={formData.bank.bankName}
                onChange={e => handleChange('bank','bankName',e.target.value)}
                error={Boolean(errors.bankName)}
                helperText={errors.bankName}
                fullWidth
              />

              <TextField
                label="Account Number"
                value={formData.bank.accountNumber}
                onChange={e => handleChange('bank','accountNumber',e.target.value)}
                error={Boolean(errors.accountNumber)}
                helperText={errors.accountNumber}
                fullWidth
              />

              <TextField
                label="IFSC"
                value={formData.bank.ifsc}
                onChange={e => handleChange('bank','ifsc',e.target.value.toUpperCase())}
                error={Boolean(errors.ifsc)}
                helperText={errors.ifsc}
                fullWidth
              />
            </>
          )}
        </Box>

        <Box mt={3} display="flex" justifyContent="space-between">
          <Button disabled={activeStep === 0} onClick={handleBack}>Back</Button>
          <Button variant="contained" onClick={handleNext}>
            {activeStep === steps.length - 1 ? "Submit" : "Next"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
