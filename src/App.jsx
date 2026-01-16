import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Leads from "./pages/Leads";
import LeadDetails from "./pages/LeadDetails";
import navbar from "./components/navbar";

export default function App() {
  const user = localStorage.getItem("user");

  return (
    <BrowserRouter>
      {user && <Navbar />}
      <Routes>
        <Route path="/" element={user ? <Navigate to="/leads" /> : <Login />} />
        <Route path="/leads" element={user ? <Leads /> : <Navigate to="/" />} />
        <Route path="/leads/:id" element={user ? <LeadDetails /> : <Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
