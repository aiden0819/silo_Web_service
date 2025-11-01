import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Connect from "./pages/Connect";
import Test from "./pages/Test";


export default function App() {
return (
<Layout>
<Routes>
<Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
<Route path="/connect" element={<Connect />} />
<Route path="/test" element={<Test />} />
<Route path="*" element={<Navigate to="/signup" replace />} />
</Routes>
</Layout>
);
}