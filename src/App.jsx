import './index.css';

import HeroVideo from "./product/HeroVideo";

import TabSection from "./components/TabSection";

function App() {
  return (
    <div className="bg-black text-white">
      <HeroVideo />
      <TabSection /> {/* 👈 This is your new section */}
    </div>
  );
}

export default App;
