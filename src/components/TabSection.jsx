import { useEffect, useRef, useState } from "react";
import { FaBluetooth, FaBatteryFull, FaVolumeUp } from "react-icons/fa";

const TabSection = () => {
  const [activeTab, setActiveTab] = useState("product");
  const imgRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false); // Reset fade-in when tab changes
  }, [activeTab]);

  useEffect(() => {
    if (activeTab !== "product") return;
    const observer = new window.IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (imgRef.current) observer.observe(imgRef.current);
    return () => {
      if (imgRef.current) observer.unobserve(imgRef.current);
    };
  }, [activeTab]);

  return (
    <section className="bg-black text-white px-4 py-12 pt-20 overflow-hidden">
      {/* Tab Buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-8 pt-5">
        {["product", "features", "testimonials"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`uppercase px-4 py-2 rounded-full text-sm font-semibold transition ${
              activeTab === tab
                ? "bg-green-500 text-black"
                : "bg-gray-800 hover:bg-gray-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content Wrapper */}
      <div className="max-w-screen-xl mx-auto">
        {/* PRODUCT Tab */}
        {activeTab === "product" && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: AirPods Image */}
            <div className="flex justify-center mb-2">
              <img
                ref={imgRef}
                src="airpodspro.png"
                alt="AirPods Pro 2"
                className={`w-full max-w-sm md:max-w-md lg:max-w-lg object-contain fade-in${
                  visible ? " visible" : ""
                }`}
              />
            </div>

            {/* Right: Product Info */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                AirPods <span className="text-green-500">Pro 2</span>
              </h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Experience next-level sound with AirPods Pro (2nd Generation) –
                engineered for premium audio, unbeatable comfort, and advanced
                noise control. Featuring Active Noise Cancellation to block out
                distractions and Transparency Mode to stay connected with your
                surroundings, these earbuds adapt to your world seamlessly.
                <br />
                <br />
                With the H2 chip, enjoy richer sound quality and smarter noise
                cancellation, while Personalized Spatial Audio creates an
                immersive listening experience like never before. The adaptive EQ
                tunes music to your ears in real time for crystal-clear detail
                and powerful bass.
                <br />
                <br />
                Designed for comfort, AirPods Pro include four sizes of soft
                silicone tips for a perfect fit and all-day wear. The MagSafe
                Charging Case offers up to 30 hours of total listening time,
                supports Precision Finding via Find My, and is dust, sweat, and
                water-resistant.
              </p>

              {/* Price */}
              <div className="text-3xl font-semibold mb-8">$215</div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-green-500 text-black px-6 py-3 rounded-full font-semibold hover:bg-green-400 transition">
                  Add to Cart
                </button>
                <button className="border border-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition">
                  Buy Now
                </button>
              </div>
            </div>
          </section>
        )}

        {/* FEATURES Tab */}
        {activeTab === "features" && (
          <section className="w-full bg-black text-white mb-14 px-4 py-16 sm:px-6 md:px-12">
            <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-start gap-12">
              {/* Left: Features List */}
              <div className="md:w-1/2">
                <h2 className="text-3xl md:text-4xl font-semibold mb-8">
                  Features
                </h2>
                <ul className="space-y-6 text-lg leading-relaxed">
                  <li>Active Noise Cancellation & Transparency Mode</li>
                  <li>H2 chip for superior sound and efficiency</li>
                  <li>Personalized Spatial Audio with dynamic head tracking</li>
                  <li>Up to 6 hours of listening time (30 hours with case)</li>
                  <li>
                    MagSafe wireless charging case with speaker and lanyard loop
                  </li>
                  <li>IP54-rated sweat, dust & water resistance</li>
                  <li>Color Options: White</li>
                  <li>
                    Compatibility: Works with all Apple devices and
                    Bluetooth-enabled devices
                  </li>
                </ul>
              </div>

              {/* Right: Image */}
              <div className="md:w-1/2 flex justify-center">
                <img
                  src="/opencase.png"
                  alt="Product visual"
                  className="w-full sm:w-[300px] md:w-[280px] lg:w-[350px] rounded-lg shadow-lg mt-12 ml-1"
                />
              </div>
            </div>
          </section>
        )}

        {/* TESTIMONIALS Tab */}
        {activeTab === "testimonials" && (
          <section className="min-h-[73vh] flex flex-col justify-start items-center px-4 py-16 sm:px-6 md:px-12">
            <div className="w-full max-w-screen-md space-y-6">
              <div className="border border-white p-4 sm:p-6 rounded-lg flex flex-col justify-start">
                <p className="italic text-white">
                  “These AirPods are a game-changer. The sound quality is unreal
                  and the noise cancellation is top-tier.”
                </p>
                <div className="mt-2 text-sm text-gray-400">
                  — Alex M., Music Producer
                </div>
              </div>
              <div className="border border-white p-4 sm:p-6 rounded-lg flex flex-col justify-start">
                <p className="italic text-white">
                  “Perfect for travel and work. I can’t imagine commuting without
                  them anymore.”
                </p>
                <div className="mt-2 text-sm text-gray-400">
                  — Lina R., UX Designer
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </section>
  );
};

export default TabSection;
