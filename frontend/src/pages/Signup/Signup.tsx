// src/pages/Signup.tsx
import { Routes, Route, Navigate } from "react-router-dom";
import SignupTypeSelectionWrapper from "./SignupTypeSelectionWrapper";
import SignupFormWrapper from "./SignupFormWrapper";

export default function Signup() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="type" replace />} />
      <Route path="type" element={<SignupTypeSelectionWrapper />} />
      <Route path="form" element={<SignupFormWrapper />} />
    </Routes>
  );
}
