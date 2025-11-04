import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Diagnosis from "./pages/Diagnosis";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Connect from "./pages/Connect";
import Test from "./pages/Test";


export default function App() {
return (
<Layout>
<Routes>
<Route path="/" element={<Landing />} />
<Route path="/diagnosis" element={<Diagnosis />} />
<Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
<Route path="/connect" element={<Connect />} />
<Route path="/test" element={<Test />} />
<Route path="*" element={<Navigate to="/" replace />} />
</Routes>
</Layout>
);
}