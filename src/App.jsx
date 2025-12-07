import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CodePage from "./pages/CodePage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/CodePage" element={<CodePage />} />
    </Routes>
  );
}
