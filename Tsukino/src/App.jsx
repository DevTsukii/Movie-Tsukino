// src/App.jsx
import { Provider } from "react-redux";
import { store } from "@/store/store";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/sections/Hero";

function App() {
  return (
    <Provider store={store}>
      <div className="min-h-screen overflow-x-hidden bg-background">
        <Navbar />
        <Hero /> {/* This IS your home page */}
      </div>
    </Provider>
  );
}

export default App;
