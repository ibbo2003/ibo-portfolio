"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  useEffect(() => {
    gsap.from(".about-title", {
      scrollTrigger: {
        trigger: ".about",
        start: "top 80%",
      },
      y: 50,
      opacity: 0,
      duration: 1,
    });

    gsap.from(".about-text", {
      scrollTrigger: {
        trigger: ".about",
        start: "top 80%",
      },
      y: 30,
      opacity: 0,
      duration: 1,
      delay: 0.2,
    });
  }, []);

  return (
    <section className="about">
      <h2 className="about-title">About Me</h2>
      <p className="about-text">
        I build modern and interactive web experiences.
      </p>
    </section>
  );
}