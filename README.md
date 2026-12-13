# AltFCztery (React + Vite) - Moje Ulubione Gry Komputerowe

Aplikacja internetowa będąca migracją wcześniejszego statycznego portalu do biblioteki **React** z wykorzystaniem narzędzia **Vite** oraz automatycznym wdrażaniem (CI/CD) przez **GitHub Actions** na **GitHub Pages**.

## 🛠️ Wykorzystane technologie

- **React (JSX) & Vite** – podział interfejsu na 8 niezależnych komponentów (`Header`, `Hero`, `GamesSection`, `GameCard`, `Gallery`, `FaqSection`, `ContactForm`, `Footer`), przekazywanie danych przez `props` oraz zarządzanie stanem (`useState`, `useEffect`).
- **CSS3** – responsywne układy Flexbox oraz CSS Grid, zmienne CSS (`:root`), obsługa motywu jasnego i ciemnego.
- **GitHub Actions & GitHub Pages** – automatyczne budowanie i publikacja aplikacji po każdym wypchnięciu zmian na gałąź `main`.

## ⚡ Funkcjonalności aplikacji

1. **Wyszukiwarka i filtrowanie gier (nowa funkcjonalność w React):** Dynamiczne filtrowanie listy gier po gatunku (RPG, Wyścigi, Horror, Akcja, MOBA) oraz wyszukiwanie po nazwie w czasie rzeczywistym (`useState`).
2. **Przełącznik motywu (Dark / Light Mode):** Zapisywanie preferencji w `localStorage`.
3. **Galeria zrzutów ekranu (Lightbox Modal):** Podgląd zdjęć na pełnym ekranie po kliknięciu miniatury.
4. **Rozwijana sekcja FAQ (Akordeon):** Interaktywne rozwijanie odpowiedzi na pytania.
5. **Walidacja formularza kontaktowego:** Sprawdzanie poprawności danych i wyświetlanie komunikatów błędów.
6. **Menu mobilne (Hamburger) oraz przycisk powrotu na górę (Scroll-to-top).**

## 💻 Instrukcja uruchomienia projektu lokalnie

1. Sklonuj repozytorium:

```bash
git clone https://github.com/JuliaGor05/projekt-aplikacje-internetowe-react.git
```

2. Wejdź do katalogu projektu i zainstaluj zależności:

```bash
cd projekt-aplikacje-internetowe-react
npm install
```

3. Uruchom serwer deweloperski:

```bash
npm run dev
```

## 🔗 Linki do projektu

- **Repozytorium GitHub:** https://github.com/JuliaGor05/projekt-aplikacje-internetowe-react
- **Opublikowana strona (GitHub Pages):** https://juliagor05.github.io/projekt-aplikacje-internetowe-react/
