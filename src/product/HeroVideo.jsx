import { useRef, useEffect } from "react";
import heroVideo from "./hero.mp4";
import "../App.css";

const HeroVideo = () => {
  const videoRef = useRef(null);
  let lastScrollY = window.scrollY;
  let reverseInterval = null;

  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      video.muted = true;
      video.play();
    }

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (!video) return;

      if (currentScrollY > lastScrollY) {
        clearInterval(reverseInterval);
        video.play();
      } else {
        video.pause();
        clearInterval(reverseInterval);
        reverseInterval = setInterval(() => {
          if (video.currentTime > 0.1) {
            video.currentTime -= 0.04;
          } else {
            clearInterval(reverseInterval);
          }
        }, 40);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(reverseInterval);
    };
  }, []);

  return (
    <div className="hero-container">
      <video
        ref={videoRef}
        src={heroVideo}
        autoPlay
        loop
        playsInline
        className="hero-video"
      />
      <div className="hero-overlay">
        <h1 className="hero-heading">AIRPODS PRO 2</h1>
      </div>
    </div>
  );
};

export default HeroVideo;
