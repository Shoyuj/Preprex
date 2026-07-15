import { Routes, Route } from "react-router-dom";
import SkillsAssessment from "./pages/SkillsAssessment";
import LandingPage from "./pages/LandingPage";
import Assessment from "./pages/Assessment";
import Dashboard from "./pages/Dashboard";

function App() {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/assessment/skills" element={<SkillsAssessment />} />
        </Routes>
    );
}

export default App;