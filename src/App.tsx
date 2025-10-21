import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import FortuneForm from "@/pages/FortuneForm";
import ZiweiResult from "@/pages/ZiweiResult";
import BaziResult from "@/pages/BaziResult";
import { useTheme } from "@/hooks/useTheme";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fortune-form" element={<FortuneForm />} />
        <Route path="/ziwei-result" element={<ZiweiResult />} />
        <Route path="/bazi-result" element={<BaziResult />} />
      </Routes>
    </div>
  );
}
