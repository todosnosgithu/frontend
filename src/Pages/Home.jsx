// Home.jsx atualizado
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import Hero from "./Componentes/Hero"
import HeroSection from "./Componentes/HeroSection";
import Stats from "./Componentes/Stats"
import Area from "./Componentes/Area"
import Testemunho from "./Componentes/Testemunho"


function useAnimarAoScroll(seletor = ".animar") {
  useEffect(() => {
    const elementos = document.querySelectorAll(seletor);
    if (elementos.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("ativo");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px",
      },
    );
    elementos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [seletor]);
}

function Home() {
  useAnimarAoScroll();
  
   return (
    <div className="conta">
      {/* HEADER PRINCIPAL */}
      <HeroSection/>
      <Stats/>
      <Area/>
      <Testemunho/>
      {/* CTA FINAL */}
      <Hero />
    </div>
  );
}

export default Home;
