import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import GamesSection from './components/GamesSection';
import Gallery from './components/Gallery';
import FaqSection from './components/FaqSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { gamesList, galleryImages, faqItems } from './data/gamesData';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <>
      <Header isDark={isDark} onToggleTheme={() => setIsDark(!isDark)} />

      <main>
        <Hero
          title="Moje Ulubione Gry Komputerowe"
          description="Witaj w świecie gier komputerowych! Gaming to jedno z moich największych hobby. Uwielbiam zarówno wciągające gry z głęboką fabułą, jak i dynamiczne wyścigi, mroczne survival horrory oraz rywalizację w grach sieciowych. Oto zestawienie tytułów, w które grałam i które wywarły na mnie największe wrażenie."
          ctaText="Zobacz Moje Ulubione Tytuły"
        />

        <GamesSection games={gamesList} />
        <Gallery images={galleryImages} />
        <FaqSection items={faqItems} />
        <ContactForm />
      </main>

      <Footer authorText="© 2026 AltFCztery - Projekt React & Vite (Aplikacje Internetowe)" />
    </>
  );
}