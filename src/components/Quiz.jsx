import React, { useState, useCallback, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/*
  Features:
  - Multiple question types: mcq, tf, short
  - Keyboard navigation (1-4 choose, Enter next, Arrow keys)
  - Accessible (aria, focus states)
  - Reduced-motion support via prefers-reduced-motion
  - Progress, score, explanations (spoiler), final evaluation
*/

const POINTS_PER = 5;

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = () => setReduced(mq.matches);
    mq.addEventListener?.("change", handler);
    return () => mq.removeEventListener?.("change", handler);
  }, []);
  return reduced;
}

export default function Quiz({ questions }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showAnswer, setShowAnswer] = useState(false);
  const [completed, setCompleted] = useState(false);
  const reduced = useReducedMotion();

  const current = questions[index];

  const totalScore = useMemo(() => {
    return questions.reduce((sum, q, i) => {
      const ans = answers[i];
      if (!ans) return sum;
      if (q.type === "short") {
        // Short answers: accept substring match (case-insensitive) for core keywords
        const key = q.accept?.map(k => k.toLowerCase()) || [];
        const value = (ans.text || "").toLowerCase();
        const matched = key.some(k => value.includes(k));
        return sum + (matched ? POINTS_PER : 0);
      } else {
        return sum + (ans.choice === q.answer ? POINTS_PER : 0);
      }
    }, 0);
  }, [answers, questions]);

  const handleSelect = useCallback((choice) => {
    setAnswers((prev) => ({ ...prev, [index]: { choice } }));
    setShowAnswer(true);
  }, [index]);

  const handleShort = useCallback((text) => {
    setAnswers((prev) => ({ ...prev, [index]: { text } }));
    setShowAnswer(true);
  }, [index]);

  const next = useCallback(() => {
    const nextIndex = index + 1;
    setShowAnswer(false);
    if (nextIndex >= questions.length) {
      setCompleted(true);
    } else {
      setIndex(nextIndex);
    }
  }, [index, questions.length]);

  const prev = useCallback(() => {
    setShowAnswer(false);
    setIndex(Math.max(0, index - 1));
  }, [index]);

  const restart = useCallback(() => {
    setIndex(0);
    setAnswers({});
    setShowAnswer(false);
    setCompleted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // keyboard shortcuts
  useEffect(() => {
    function onKey(e) {
      if (completed) return;
      if (e.key >= "1" && e.key <= "4" && current?.choices) {
        const idx = Number(e.key) - 1;
        const choice = current.choices[idx];
        if (choice) handleSelect(choice);
      } else if (e.key === "Enter") {
        if (showAnswer) next();
      } else if (e.key === "ArrowRight") {
        if (showAnswer) next();
      } else if (e.key === "ArrowLeft") {
        prev();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [completed, current, handleSelect, showAnswer, next, prev]);

  if (!questions || questions.length === 0) {
    return <div role="status">Keine Fragen vorhanden.</div>;
  }

  if (completed) {
    const percent = Math.round((totalScore / (questions.length * POINTS_PER)) * 100);
    let title = "Neuling der Wälder";
    if (percent >= 95) title = "Meister der Woodwalker";
    else if (percent >= 80) title = "Wächter der Wälder";
    else if (percent >= 60) title = "Erfahrener Woodwalker";
    else if (percent >= 40) title = "Neugieriger Wanderer";

    return (
      <motion.section
        className="result"
        initial={{ opacity: reduced ? 1 : 0 }}
        animate={{ opacity: 1 }}
        role="region"
        aria-labelledby="result-heading"
      >
        <h2 id="result-heading">{title}</h2>
        <p className="large">{totalScore} / {questions.length * POINTS_PER} pts — {percent}%</p>
        <div className="card explanation">
          <h3>Auswertung</h3>
          <ol>
            <li>95–100% — Meister der Woodwalker: Du kennst die Serie in- und auswendig.</li>
            <li>80–94% — Wächter der Wälder: Sehr tiefes Wissen, Spoiler kein Problem.</li>
            <li>60–79% — Erfahrener Woodwalker: Gute Kenntnis — kleine Lücken.</li>
            <li>40–59% — Neugieriger Wanderer: Solide Grundlagen, noch viel zu entdecken.</li>
            <li>0–39% — Neuling der Wälder: Zeit zum Nachlesen — tolle Geschichten warten.</li>
          </ol>
        </div>

        <div className="actions">
          <button onClick={restart} className="btn primary">Quiz neu starten</button>
          <a className="btn ghost" href="#breakdown" onClick={(e)=>{e.preventDefault(); document.getElementById('breakdown').scrollIntoView({behavior:'smooth'})}}>Antworten ansehen</a>
        </div>

        <section id="breakdown" className="breakdown" aria-live="polite">
          <h3>Antwort‑Breakdown (ausführliche Erklärungen)</h3>
          {questions.map((q, i) => {
            const user = answers[i];
            const correct = q.type === "short"
              ? (q.accept || []).some(k => (user?.text || "").toLowerCase().includes(k.toLowerCase()))
              : user?.choice === q.answer;
            return (
              <article key={i} className={`card qa ${correct ? "ok" : "fail"}`}>
                <h4>{i+1}. {q.difficulty} — {q.question}</h4>
                <div className="meta">
                  <strong>Deine Antwort:</strong> {user ? (user.choice ?? user.text) : <em>keine Antwort</em>}
                </div>
                <div className="meta">
                  <strong>Richtige Antwort:</strong> {q.type === 'short' ? q.answerText || q.accept.join(", ") : q.answer}
                </div>
                <p className="explain">{q.explanation}</p>
              </article>
            );
          })}
        </section>

      </motion.section>
    );
  }

  return (
    <section className="quiz" aria-labelledby="quiz-heading">
      <div className="progress" aria-hidden="false">
        <div className="progress-inner" style={{ width: `${(index / questions.length) * 100}%` }} />
      </div>

      <div className="card">
        <div className="question-header">
          <div>
            <h2 id="quiz-heading">Frage {index + 1} von {questions.length}</h2>
            <p className="difficulty">{current.difficulty}</p>
          </div>
          <div className="score">Aktuell: {totalScore} pts</div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: reduced ? 1 : 0, x: reduced ? 0 : 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reduced ? 0 : -10 }}
            transition={{ duration: reduced ? 0 : 0.35 }}
            className="question-body"
          >
            <p className="qtext">{current.question}</p>

            {current.type === "mcq" && current.choices && (
              <ul className="choices" role="list">
                {current.choices.map((c, ci) => {
                  const indexKey = ci;
                  return (
                    <li key={ci}>
                      <button
                        className="choice"
                        onClick={() => handleSelect(c)}
                        aria-pressed={answers[index]?.choice === c}
                        aria-label={`Wahl ${ci+1}: ${c}`}
                      >
                        <strong className="choice-index">{ci+1}</strong>
                        <span>{c}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            {current.type === "tf" && (
              <div className="choices">
                <button className="choice" onClick={() => handleSelect("Wahr")} aria-pressed={answers[index]?.choice === "Wahr"}>Wahr</button>
                <button className="choice" onClick={() => handleSelect("Falsch")} aria-pressed={answers[index]?.choice === "Falsch"}>Falsch</button>
              </div>
            )}

            {current.type === "short" && (
              <form onSubmit={(e) => { e.preventDefault(); const val = e.target.elements.short.value.trim(); handleShort(val); }}>
                <label htmlFor="short" className="sr-only">Antwort eingeben</label>
                <input id="short" name="short" className="text-input" placeholder="Kurzantwort eingeben..." defaultValue={answers[index]?.text || ""} />
                <div className="row">
                  <button type="submit" className="btn primary">Antwort absenden</button>
                </div>
              </form>
            )}

            <div className="help">
              <small>Tipp: Nummern 1–4 wählen, Enter für Weiter (oder Pfeiltasten).</small>
            </div>

            {showAnswer && (
              <motion.div className="answer" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className={`result ${(() => {
                  const user = answers[index];
                  if (!user) return "neutral";
                  if (current.type === "short") {
                    return (current.accept || []).some(k => (user.text || "").toLowerCase().includes(k.toLowerCase())) ? "correct" : "wrong";
                  }
                  return user.choice === current.answer ? "correct" : "wrong";
                })()}`}>
                  <strong>{(() => {
                    const user = answers[index];
                    if (!user) return "Keine Antwort";
                    if (current.type === "short") {
                      const ok = (current.accept || []).some(k => (user.text || "").toLowerCase().includes(k.toLowerCase()));
                      return ok ? "Richtig" : "Nicht korrekt";
                    }
                    return user.choice === current.answer ? "Richtig" : "Falsch";
                  })()}</strong>
                  <div className="explain">{current.explanation}</div>
                </div>
              </motion.div>
            )}

            <div className="nav">
              <button onClick={prev} className="btn ghost" aria-label="Vorherige Frage">← Zurück</button>
              {!showAnswer && <button onClick={() => {
                // if user hasn't answered, treat as skip: mark as no answer and show explanation
                if (!answers[index]) setAnswers(prev => ({ ...prev, [index]: { choice: null, text: null } }));
                setShowAnswer(true);
              }} className="btn">Antwort anzeigen</button>}
              {showAnswer && <button onClick={next} className="btn primary">Weiter →</button>}
            </div>

          </motion.div>
        </AnimatePresence>
      </div>

    </section>
  );
}
