import { useState } from "react";
import "./App.css";
import MainRoutes from "./components/MainRoutes";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollButton from "./components/ScrollButton";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <MainRoutes />
      <div className="fixed bottom-4 right-4 z-50">
        <ScrollButton />
      </div>

      <Footer />
    </>
  );
}

export default App;
