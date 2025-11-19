import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Landing from "./pages/Landing/Landing";
import Diagnosis from "./pages/Diagnosis";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup/Signup";
import Connect from "./pages/Connect";
import Test from "./pages/Test";
import LessonFrame from "./pages/Lesson/LessonFrame";
import Dashboard from "./pages/Dashboard";
import Meeting from "./pages/Meeting";
import CallingScreen from "./pages/Meeting/CallingScreen";
import PatientVideoCall from "./pages/VideoCall/PatientVideoCall";
import GuardianVideoCall from "./pages/VideoCall/GuardianVideoCall";
import Profile from "./pages/Profile";
import SinglePlan from "./pages/SinglePlan/SinglePlan";
import PracticeSession from "./pages/SinglePlan/PracticeSession";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Home />} />
        <Route path="/diagnosis" element={<Diagnosis />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup/*" element={<Signup />} />
        <Route path="/connect" element={<Connect />} />
        <Route path="/single_plan" element={<SinglePlan />} />
        <Route path="/single_plan/practice/:gyoanType?" element={<PracticeSession />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/test" element={<Test />} />
        <Route path="/lesson" element={<LessonFrame />} />
        <Route path="/meeting" element={<Meeting />} />
        <Route path="/meeting/call" element={<CallingScreen />} />
        <Route path="/video-call" element={<PatientVideoCall />} />
        <Route path="/video-call/guardian" element={<GuardianVideoCall />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
