import React from "react";
import Quiz from "./components/Quiz";
import Header from "./components/Header";
import questions from "./data/questions";

export default function App() {
  return (
    <div className="app" data-theme="dark">
      <Header />
      <main className="container" role="main">
        <Quiz questions={questions} />
      </main>
      <footer className="footer" aria-hidden="false">
        <div>Made with care · Woodwalkers Quiz · Spoiler eingeschaltet</div>
      </footer>
    </div>
  );
}
