import { Routes, Route } from "react-router-dom";
import useSpotlight from "./hooks/useSpotlight";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Projects from "./Pages/Projects";
import Cybersecurity from "./Pages/Cybersecurity";
import Skills from "./Pages/Skills";
import Contact from "./Pages/Contact";

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  useSpotlight();
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
        <Route path="/projects" element={<PageWrapper><Projects /></PageWrapper>} />
        <Route path="/cybersecurity" element={<PageWrapper><Cybersecurity /></PageWrapper>} />
        <Route path="/skills" element={<PageWrapper><Skills /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
        <Route path="*" element={<PageWrapper><main className="page-container content-page"><h1>Page not found.</h1></main></PageWrapper>} />
      </Routes>
    </>
  );
}