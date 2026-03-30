import React from "react";
import "./styles.css";

export default function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>nuxt-blog</h1>
        <p>Nuxt Blog: Nuxt.js content blog with SSR, SEO, categories, and RSS feed</p>
      </header>
      <main>
        <p>This project uses React for the frontend and connects to a backend API.</p>
      </main>
    </div>
  );
}
