import Hero from '../components/Hero.jsx';
import Section from '../components/Section.jsx';
import Card from '../components/Card.jsx';
import ImageGrid from '../components/ImageGrid.jsx';
import WorldMap from '../components/WorldMap.jsx';
import { hero, highlights, gallery } from '../data.js';
import { useState, useRef } from "react";


export default function Home() {
  const [isMuted, setIsMuted] = useState(true);
    const videoRef = useRef(null);

    const toggleMute = () => {
      if (videoRef.current) {
        videoRef.current.muted = !videoRef.current.muted;
        setIsMuted(videoRef.current.muted);
      }
    };
  return (
    <div className="home-page">
      <Hero {...hero} />

      <Section id="research" title="My research"
        lead="I study how the climate of the Western Himalaya has changed over the past several centuries and what that implies for the future. From the annual growth rings of Himalayan conifers, I reconstruct long records of precipitation and drought that extend well beyond the instrumental period. These archives show how Western Disturbances, ocean–atmosphere modes such as El Niño, and long-term warming shape water availability in this mountain region. My recent work shows that the spring of 2022 was the driest in nearly four centuries in the Western Himalaya. Alongside fieldwork, I use climate models to test how well they reproduce droughts and extremes, linking the past and the future of Himalayan hydroclimate.">
        <div className="grid">
          {highlights.map(h => (
            <div key={h.id} className="card-home span-feature">
              <Card img={h.img} title={h.title} desc={h.desc} />
            </div>
          ))}
        </div>
      </Section>

        <Section id="audio" title="Press play for river sounds">
            <div className="video-section">
            <div className="video-wrapper">
              <video
                ref={videoRef}
                src="/videos/MountainRiver.mp4"
                autoPlay
                loop
                muted={isMuted}
                playsInline
                className="river-video"
              />
              <div className="video-overlay">
                <button className="mute-btn" onClick={toggleMute}>
                  {isMuted ? "🔇 Unmute" : "🔊 Mute"}
                </button>
              </div>
            </div>
            </div>
          </Section>

      <Section id="contributions" title="Recent contributions" lead="From the laptop screen to the field.">
        <ImageGrid items={gallery} />
      </Section>

      <Section id="travel" title="Field sites and collaborations" lead="Where I have sampled trees and where I collaborate.">
        <WorldMap points={[
          { id: 'p1', lat: 32.75, lng: 76.75, label: 'Lahaul–Spiti field sites (2023)' },
          { id: 'p2', lat: 34.20, lng: 74.35, label: 'Kashmir field sites (2024)' },
          { id: 'p4', lat: 30.49, lng: 79.22, label: 'Tungnath field sites (2024)' },
          { id: 'p3', lat: 35.93, lng: -84.31, label: 'Collaboration: Oak Ridge National Laboratory, USA' },
        ]} />
      </Section>

    </div>
  );
}

