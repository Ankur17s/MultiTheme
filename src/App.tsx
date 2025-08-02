import Header from "./components/Header";
import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
import { Routes, Route } from "react-router";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "./redux/store";

const App = () => {
  const theme = useSelector((state: RootState) => state.theme.currentTheme);

  useEffect(() => {
    document.body.className = "";
    switch (theme) {
      case "Theme 1":
        document.body.classList.add("theme-one");
        break;
      case "Theme 2":
        document.body.classList.add("theme-two");
        break;
      case "Theme 3":
        document.body.classList.add("theme-three");
        break;
    }
  }, [theme]);
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
};

export default App;
