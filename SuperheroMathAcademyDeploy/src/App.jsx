// ====================== STABLE WORKING BACKUP VERSION SAVED ======================
// This version was confirmed working correctly before deployment/export.
// Backup Date: 2026-05-10

import React, { useEffect, useMemo, useState } from "react";

const heroes = [
  { name: "Iron Hero", emoji: "🤖", color: "bg-red-500" },
  { name: "Thunder Hero", emoji: "⚡", color: "bg-blue-500" },
  { name: "Shadow Hero", emoji: "🖤", color: "bg-gray-700" },
  { name: "Galaxy Hero", emoji: "🚀", color: "bg-purple-500" },
];

/* ====================== FULLY ISOLATED VILLAIN SYSTEM START ====================== */
const villains = [
  {
    name: "Dr Chaos",
    emoji: "👾",
    color: "from-red-500 to-orange-600",
  },
  {
    name: "Shadow Glitch",
    emoji: "💀",
    color: "from-purple-600 to-indigo-700",
  },
  {
    name: "Math Crusher",
    emoji: "🤖",
    color: "from-cyan-500 to-blue-700",
  },
];
/* ====================== FULLY ISOLATED VILLAIN SYSTEM END ====================== */

const missions = [
  { key: "addition", title: "🧮 Addition Academy", graphic: "🦸‍♂️⚡" },
  { key: "subtraction", title: "💥 Subtraction Strike", graphic: "👾💥" },
  { key: "htuMultiplication", title: "⚡ Power Punch Multiplication", graphic: "⚡🚀" },
  { key: "doubleMultiplication", title: "💥 Mega Multiply Arena", graphic: "⚔️💥" },
  { key: "doubleHalves", title: "⚡ Double & Half Heroes", graphic: "⚡🌙" },
  { key: "mental", title: "🧠 Brain Bolt Blitz", graphic: "🧠💫" },
  { key: "factors", title: "🦸 Factor Force Academy", graphic: "🦹‍♂️💥" },
  { key: "word", title: "📚 Hero Story Sums", graphic: "📚⚡" },
  { key: "timesTables", title: "⚡ Times Table Turbo", graphic: "⚡✖️" },
  { key: "divisionTables", title: "🛡️ Division Defender", graphic: "🛡️➗" },
];

function createQuestion(type) {
  if (type === "addition") {
    const a = Math.floor(Math.random() * 900) + 100;
    const b = Math.floor(Math.random() * 900) + 100;

    return {
      text: `${a} + ${b}`,
      answer: String(a + b),
    };
  }

  if (type === "subtraction") {
    let a = Math.floor(Math.random() * 9000) + 1000;
    let b = Math.floor(Math.random() * 5000) + 1000;

    if (b > a) {
      [a, b] = [b, a];
    }

    return {
      text: `${a} - ${b}`,
      answer: String(a - b),
    };
  }

  if (type === "htuMultiplication") {
    const a = Math.floor(Math.random() * 900) + 100;
    const b = Math.floor(Math.random() * 9) + 1;

    return {
      text: `${a} × ${b}`,
      answer: String(a * b),
    };
  }

  if (type === "doubleMultiplication") {
    const a = Math.floor(Math.random() * 90) + 10;
    const b = Math.floor(Math.random() * 90) + 10;

    return {
      text: `${a} × ${b}`,
      answer: String(a * b),
    };
  }

  if (type === "doubleHalves") {
    const isDouble = Math.random() > 0.5;

    if (isDouble) {
      const a = Math.floor(Math.random() * 90) + 10;

      return {
        text: `Double ${a}`,
        answer: String(a * 2),
      };
    }

    const answer = Math.floor(Math.random() * 50) + 10;
    const number = answer * 2;

    return {
      text: `Half of ${number}`,
      answer: String(answer),
    };
  }

  if (type === "mental") {
    const operations = ['+', '-', '×', '÷'];
    const op = operations[Math.floor(Math.random() * operations.length)];

    let a;
    let b;
    let answer;

    if (op === '+') {
      a = Math.floor(Math.random() * 100) + 1;
      b = Math.floor(Math.random() * 100) + 1;
      answer = a + b;
    } else if (op === '-') {
      a = Math.floor(Math.random() * 100) + 1;
      b = Math.floor(Math.random() * a);
      answer = a - b;
    } else if (op === '×') {
      a = Math.floor(Math.random() * 12) + 1;
      b = Math.floor(Math.random() * 12) + 1;
      answer = a * b;
    } else {
      b = Math.floor(Math.random() * 12) + 1;
      answer = Math.floor(Math.random() * 12) + 1;
      a = b * answer;
    }

    return {
      text: `${a} ${op} ${b}`,
      answer: String(answer),
    };
  }

  if (type === "timesTables") {
    const a = Math.floor(Math.random() * 12) + 1;
    const b = Math.floor(Math.random() * 12) + 1;

    return {
      text: `${a} × ${b}`,
      answer: String(a * b),
    };
  }

  if (type === "divisionTables") {
    const table = Math.floor(Math.random() * 12) + 1;
    const multiplier = Math.floor(Math.random() * 12) + 1;
    const total = table * multiplier;

    return {
      text: `${total} ÷ ${table}`,
      answer: String(multiplier),
    };
  }

  if (type === "factors") {
    const number = Math.floor(Math.random() * 24) + 2;

    const factors = [];

    for (let i = 1; i <= number; i++) {
      if (number % i === 0) {
        factors.push(i);
      }
    }

    const missingFactorMode = Math.random() > 0.5;

    if (missingFactorMode) {
      const chosenFactor = factors[Math.floor(Math.random() * factors.length)];
      const pair = number / chosenFactor;

      return {
        text: `${chosenFactor} × ? = ${number}`,
        answer: String(pair),
      };
    }

    return {
      text: `Write all the factors of ${number}`,
      answer: factors.join(", "),
    };
  }

  const wordProblems = [
    () => {
      const apples = Math.floor(Math.random() * 20) + 10;
      const extra = Math.floor(Math.random() * 20) + 5;

      return {
        text: `Alex has ${apples} apples and buys ${extra} more apples. How many apples does he have now?`,
        answer: String(apples + extra),
      };
    },

    () => {
      const stickers = Math.floor(Math.random() * 80) + 40;
      const givenAway = Math.floor(Math.random() * 30) + 10;

      return {
        text: `Megan has ${stickers} stickers and gives away ${givenAway}. How many stickers are left?`,
        answer: String(stickers - givenAway),
      };
    },

    () => {
      const rows = Math.floor(Math.random() * 10) + 2;
      const chairs = Math.floor(Math.random() * 5) + 2;

      return {
        text: `There are ${rows} rows with ${chairs} chairs in each row. How many chairs are there altogether?`,
        answer: String(rows * chairs),
      };
    },

    () => {
      const sweetsEach = Math.floor(Math.random() * 10) + 2;
      const children = Math.floor(Math.random() * 5) + 2;
      const total = sweetsEach * children;

      return {
        text: `${total} sweets are shared equally between ${children} children. How many sweets does each child get?`,
        answer: String(sweetsEach),
      };
    },
  ];

  return wordProblems[Math.floor(Math.random() * wordProblems.length)]();
}

export default function App() {

  /* ====================== FULLY ISOLATED SAVE SYSTEM START ====================== */
  
  const [started, setStarted] = useState(false);
  const [hero, setHero] = useState(heroes[0]);
  const [name, setName] = useState("");
  const [mission, setMission] = useState(null);
  const [score, setScore] = useState(0);
  const [health, setHealth] = useState(100);
  const [answer, setAnswer] = useState("");
  const [methodAnswers, setMethodAnswers] = useState(["", "", "", ""]);
  const [questionNumber, setQuestionNumber] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [retryQuestions, setRetryQuestions] = useState([]);
  const [message, setMessage] = useState("");
  const [methodResetKey, setMethodResetKey] = useState(0);
  const [borrowMarks, setBorrowMarks] = useState([false, false, false]);
  const [selectedChoice, setSelectedChoice] = useState("");

  /* ====================== FULLY ISOLATED BADGE SYSTEM START ====================== */
  const [earnedBadges, setEarnedBadges] = useState([]);

  function unlockBadge(missionKey) {
    setEarnedBadges((prev) =>
      prev.includes(missionKey) ? prev : [...prev, missionKey]
    );
  }
  /* ====================== FULLY ISOLATED BADGE SYSTEM END ====================== */

  useEffect(() => {
    const savedData = localStorage.getItem('superheroMathAcademySave');

    if (savedData) {
      const parsed = JSON.parse(savedData);

      setStarted(parsed.started ?? false);
      setHero(parsed.hero ?? heroes[0]);
      setName(parsed.name ?? '');
      setScore(parsed.score ?? 0);
      setHealth(parsed.health ?? 100);
      setMission(parsed.mission ?? null);
      setQuestionNumber(parsed.questionNumber ?? 0);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      'superheroMathAcademySave',
      JSON.stringify({
        started,
        hero,
        name,
        score,
        health,
        mission,
        questionNumber,
      })
    );
  }, [started, hero, name, score, health, mission, questionNumber]);

  /* ====================== FULLY ISOLATED SAVE SYSTEM END ====================== */

  /* ====================== FULLY ISOLATED RESET SYSTEM START ====================== */
  function resetPlayerProgress() {
    localStorage.removeItem('superheroMathAcademySave');

    setStarted(false);
    setHero(heroes[0]);
    setName('');
    setMission(null);
    setScore(0);
    setHealth(100);
    setAnswer('');
    setQuestionNumber(0);
    setMessage('');
    setRetryQuestions([]);
    setMethodAnswers(['', '', '', '']);
    setBorrowMarks([false, false, false]);
    setSelectedChoice('');
  }
  /* ====================== FULLY ISOLATED RESET SYSTEM END ====================== */

  /* ====================== FULLY ISOLATED VILLAIN STATE START ====================== */
  const [villain] = useState(
    villains[Math.floor(Math.random() * villains.length)]
  );

  const villainHealth = Math.max(0, 100 - score);
  /* ====================== FULLY ISOLATED VILLAIN STATE END ====================== */

  

  const question = useMemo(() => {
    if (!mission) return null;

    if (retryQuestions.length > 0) {
      return retryQuestions[0];
    }

    return createQuestion(mission);
  }, [mission, questionNumber, retryQuestions]);

  const choices = useMemo(() => {
    if (!question) return [];

    const correct = Number(question.answer);

    const options = [
      correct,
      correct + Math.floor(Math.random() * 10) + 1,
      Math.max(0, correct - (Math.floor(Math.random() * 10) + 1)),
      correct + Math.floor(Math.random() * 20) + 5,
    ];

    return [...new Set(options)]
      .slice(0, 4)
      .sort(() => Math.random() - 0.5)
      .map(String);
  }, [question]);

  

  const questionParts = useMemo(() => {
    if (!question?.text) {
      return {
        top: ["", "", "", ""],
        bottom: ["", "", "", ""],
      };
    }

    const cleaned = question.text.replace(/[^0-9+\-×÷ ]/g, "");

    let parts = [];

    if (cleaned.includes("+")) {
      parts = cleaned.split("+");
    } else if (cleaned.includes("-")) {
      parts = cleaned.split("-");
    } else if (cleaned.includes("×")) {
      parts = cleaned.split("×");
    } else if (cleaned.includes("÷")) {
      parts = cleaned.split("÷");
    }

    const top = String(parts[0] || "")
      .trim()
      .padStart(4, " ")
      .slice(-4)
      .split("");

    const bottom = String(parts[1] || "")
      .trim()
      .padStart(4, " ")
      .slice(-4)
      .split("");

    return { top, bottom };
  }, [question]);

  function resetMethodBlocks() {
    setMethodResetKey((prev) => prev + 1);
  }

  function toggleBorrow(index) {
    const updated = [...borrowMarks];
    updated[index] = !updated[index];
    setBorrowMarks(updated);
  }

  function getBorrowedTopValue(index) {
    const original = questionParts.top[index] || "";

    if (original.trim() === "") {
      return "";
    }

    const current = Number(original);

    if (Number.isNaN(current)) {
      return original;
    }

    // Borrowing moves from RIGHT to LEFT.
    // If the column on the right borrowed,
    // this number becomes 1 less.
    const borrowedByRightColumn = borrowMarks[index + 1];

    if (borrowedByRightColumn) {
      return String(current - 1);
    }

    return String(current);
  }

  function getBorrowedDisplayValue(index) {
    const original = questionParts.top[index] || "";

    if (original.trim() === "") {
      return "";
    }

    const current = Number(original);

    if (Number.isNaN(current)) {
      return original;
    }

    if (borrowMarks[index]) {
      return String(current + 10);
    }

    return String(current);
  }

  function updateMethodAnswer(index, value) {
    const updated = [...methodAnswers];
    updated[index] = value;
    setMethodAnswers(updated);
  }

  function getMethodFinalAnswer() {
    return methodAnswers.join("").replace(/\s/g, "").trim();
  }

  function startMission(type) {
    setMission(type);
    setAnswer("");
    setCompleted(false);
    setMessage("");
    resetMethodBlocks();
    setBorrowMarks([false, false, false]);
    setMethodAnswers(["", "", "", ""]);
        setSelectedChoice("");
  }

  function checkAnswer() {
    if (!question) return;

    const finalAnswer = getMethodFinalAnswer() || selectedChoice || answer.trim();

    let isCorrect = finalAnswer.trim() === question.answer.trim();

    if (mission === "factors" && question.answer.includes(",")) {
      const normalize = (text) =>
        text
          .split(",")
          .map((v) => v.trim())
          .filter(Boolean)
          .sort()
          .join(",");

      isCorrect = normalize(finalAnswer) === normalize(question.answer);
    }

    if (isCorrect) {
      setScore((prev) => prev + 10);

      if (score + 10 >= 100) {
        unlockBadge(mission);
      }
      setHealth((prev) => Math.min(100, prev + 5));
      setCompleted(true);
      if (mission === 'timesTables' || mission === 'divisionTables') {
        setMessage('✅ SUPER FAST HERO!');
      } else {
        setMessage('⚡ HERO POWER UP! Correct answer!');
      }

      setTimeout(() => {
        setCompleted(false);
        setAnswer("");
        setMessage("");

        if (retryQuestions.length > 0) {
          setRetryQuestions((prev) => prev.slice(1));
        }

        setQuestionNumber((prev) => prev + 1);
        resetMethodBlocks();
        setBorrowMarks([false, false, false]);
        setMethodAnswers(["", "", "", ""]);
    setSelectedChoice("");
      }, 1200);
    } else {
      setHealth((prev) => Math.max(0, prev - 10));
      setRetryQuestions((prev) => [...prev, question]);
      setMessage(`💀 Villain attack! Correct answer: ${question.answer}`);
    }
  }

  function nextQuestion() {
    if (!completed) {
      setMessage("⚠️ Answer correctly before moving on.");
      return;
    }

    setCompleted(false);
    setAnswer("");
    setMessage("");

    if (retryQuestions.length > 0) {
      setRetryQuestions((prev) => prev.slice(1));
    }

    setQuestionNumber((prev) => prev + 1);
    resetMethodBlocks();
    setBorrowMarks([false, false, false]);
    setMethodAnswers(["", "", "", ""]);
    setSelectedChoice("");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 text-white p-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.35),transparent_40%),radial-gradient(circle_at_bottom,_rgba(168,85,247,0.35),transparent_40%)]"></div>
      <div className="absolute inset-y-0 left-0 w-16 flex flex-col justify-around items-center opacity-20 pointer-events-none text-5xl">
        <div>🦸</div>
        <div>⚡</div>
        <div>🛡️</div>
        <div>🚀</div>
        <div>💥</div>
      </div>

      <div className="absolute inset-y-0 right-0 w-16 flex flex-col justify-around items-center opacity-20 pointer-events-none text-5xl">
        <div>👾</div>
        <div>🌟</div>
        <div>⚔️</div>
        <div>🧠</div>
        <div>🔥</div>
      </div>

      <div className="absolute top-0 left-0 right-0 h-10 flex justify-around items-center opacity-10 pointer-events-none text-4xl">
        <span>⚡</span>
        <span>🦸</span>
        <span>🚀</span>
        <span>💥</span>
        <span>🌟</span>
        <span>⚔️</span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-10 flex justify-around items-center opacity-10 pointer-events-none text-4xl">
        <span>🧠</span>
        <span>⚡</span>
        <span>🛡️</span>
        <span>🔥</span>
        <span>👾</span>
        <span>🚀</span>
      </div>
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="rounded-[40px] border-4 border-yellow-400 bg-black/60 backdrop-blur-md p-8 shadow-[0_0_50px_rgba(250,204,21,0.35)] text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.3),transparent)] animate-pulse"></div>
          <h1 className="text-5xl md:text-7xl font-black text-yellow-300 animate-pulse">
            🦸 SUPERHERO MATH ACADEMY ⚡
          </h1>

          <p className="text-2xl text-cyan-300 font-bold mt-4">
            Learn Maths Like A Superhero
          </p>
        </div>

        {!started ? (
          <div className="mt-10 rounded-[40px] border-4 border-cyan-400 bg-black/50 p-8 shadow-2xl">
            <h2 className="text-4xl font-black text-center mb-8 text-yellow-300">
              HERO REGISTRATION HQ
            </h2>

            <div className="grid md:grid-cols-4 gap-4 mb-8">
              {heroes.map((h) => (
                <button
                  key={h.name}
                  onClick={() => setHero(h)}
                  className={`${h.color} rounded-3xl p-6 border-4 transition-all hover:scale-105 ${
                    hero.name === h.name
                      ? "border-yellow-300"
                      : "border-transparent"
                  }`}
                >
                  <div className="text-6xl mb-3">{h.emoji}</div>
                  <div className="text-xl font-black">{h.name}</div>
                </button>
              ))}
            </div>

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter Hero Name"
              className="w-full rounded-3xl p-5 text-2xl bg-slate-900 border-4 border-cyan-400 text-center font-black"
            />

            <button
              onClick={() => {
                if (!name.trim()) return;
                setStarted(true);
              }}
              className="w-full mt-8 rounded-3xl bg-yellow-400 text-black p-6 text-3xl font-black hover:scale-105 transition-all"
            >
              🚀 ENTER HERO ACADEMY
            </button>
          </div>
        ) : (
          <>
            <div className="mt-8 rounded-3xl border-4 border-cyan-400 bg-black/60 backdrop-blur-md p-6 shadow-[0_0_30px_rgba(34,211,238,0.3)]">
              <div className="text-3xl font-black mb-4">
                ⭐ {name} • {hero.emoji} {hero.name}
              </div>

              <div className="w-full h-10 bg-black rounded-full overflow-hidden border-4 border-red-500 mb-4">
                <div
                  className="h-full bg-gradient-to-r from-red-500 via-yellow-400 to-green-400 flex items-center justify-center text-black font-black"
                  style={{ width: `${health}%` }}
                >
                  ❤️ HERO LIFE {health}%
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
                <div className="text-2xl font-black text-yellow-300">
                  🏆 Score: {score}
                </div>

                {/* ====================== FULLY ISOLATED RESET BUTTON START ====================== */}
                <button
                  onClick={resetPlayerProgress}
                  className="rounded-3xl bg-gradient-to-r from-red-500 to-pink-600 px-6 py-3 text-lg font-black text-white border-4 border-red-300 hover:scale-105 transition-all shadow-2xl"
                >
                  🔄 CHANGE PLAYER
                </button>
                {/* ====================== FULLY ISOLATED RESET BUTTON END ====================== */}
              </div>

              {/* ====================== FULLY ISOLATED VILLAIN UI START ====================== */}
              <div className="rounded-3xl border-4 border-red-500 bg-black/50 p-5 shadow-2xl">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-3xl font-black text-red-300 flex items-center gap-3">
                    <span className="text-5xl">{villain.emoji}</span>
                    <span>{villain.name}</span>
                  </div>

                  <div className="text-xl font-black text-yellow-300">
                    VILLAIN BATTLE
                  </div>
                </div>

                <div className="w-full h-8 bg-black rounded-full overflow-hidden border-4 border-red-500 mb-2">
                  <div
                    className={`h-full bg-gradient-to-r ${villain.color} flex items-center justify-center text-white font-black transition-all duration-500`}
                    style={{ width: `${villainHealth}%` }}
                  >
                    👾 VILLAIN POWER {villainHealth}%
                  </div>
                </div>

                <div className="text-center text-red-200 font-black text-lg">
                  Correct answers damage the villain. Wrong answers damage your hero.
                </div>
              </div>
              {/* ====================== FULLY ISOLATED VILLAIN UI END ====================== */}
            </div>

            {!mission ? (
              <div className="grid md:grid-cols-3 gap-6 mt-10">
                {missions.map((m) => {
                  const badgeEarned = earnedBadges.includes(m.key);

                  return (
                    <button
                      key={m.key}
                      onClick={() => startMission(m.key)}
                      className="rounded-3xl bg-gradient-to-br from-slate-900 to-blue-950 border-4 border-cyan-400 p-8 text-3xl font-black hover:scale-105 transition-all shadow-2xl relative overflow-hidden group"
                    >
                      <div className="absolute inset-0 opacity-5 text-7xl flex items-center justify-center pointer-events-none">
                        {m.graphic}
                      </div>

                      <div className="absolute top-2 right-3 text-yellow-300 opacity-40 text-2xl pointer-events-none">
                        ⭐
                      </div>

                      <div className="absolute bottom-2 left-3 text-cyan-300 opacity-40 text-2xl pointer-events-none">
                        ⚡
                      </div>

                      <div className="relative z-10">
                        {badgeEarned && (
                          <div className="absolute -top-6 right-0 rounded-full bg-yellow-300 text-black px-4 py-2 border-4 border-yellow-500 text-sm font-black animate-bounce shadow-2xl">
                            🏅 BADGE WON
                          </div>
                        )}

                        <div className="text-6xl mb-4">
                          {m.graphic}
                        </div>

                        <div>
                          {badgeEarned ? `🏅 ${m.title}` : m.title}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div
                key={`${mission}-${questionNumber}-${methodResetKey}`}
                className="mt-10 rounded-3xl border-4 border-yellow-400 bg-gradient-to-br from-slate-950/90 to-blue-950/80 p-8 shadow-2xl text-center relative overflow-hidden"
              >
                <div className="flex items-center justify-center gap-6 mb-8">
                  <div className="text-7xl">
                    {mission === "addition" && "🦸‍♂️⚡"}
                    {mission === "subtraction" && "👾💥"}
                    {mission === "htuMultiplication" && "⚡🚀"}
                    {mission === "doubleMultiplication" && "⚔️💥"}
                    
                    {mission === "doubleHalves" && "⚡🌙"}
                    {mission === "mental" && "🧠💫"}
                    {mission === "factors" && "🦹‍♂️💥"}
                    {mission === "word" && "📚⚡"}
                    {mission === "timesTables" && "⚡✖️"}
                    {mission === "divisionTables" && "🛡️➗"}
                  </div>

                  <div className="text-5xl font-black text-yellow-300 animate-bounce">
                  🎯 {question?.text}
                </div>
                </div>

                <div className="absolute top-6 left-4 text-6xl opacity-10 pointer-events-none">
                  🦸
                </div>

                <div className="absolute top-24 right-4 text-5xl opacity-10 pointer-events-none">
                  ⚡
                </div>

                <div className="absolute bottom-10 left-6 text-5xl opacity-10 pointer-events-none">
                  🚀
                </div>

                <div className="absolute bottom-6 right-8 text-6xl opacity-10 pointer-events-none">
                  💥
                </div>

                <div className="absolute top-0 left-0 text-7xl opacity-5 pointer-events-none">
                  ⚡
                </div>

                <div className="absolute bottom-0 right-0 text-7xl opacity-5 pointer-events-none">
                  🦸
                </div>

                {/* ====================== FULLY ISOLATED LOCKED MENTAL MATHS SECTION START ====================== */}
                {mission === "mental" && (
                  <div className="mb-10 bg-slate-950/60 border-4 border-cyan-400 rounded-3xl p-6 shadow-2xl max-w-2xl mx-auto">
                    <div className="text-3xl font-black text-cyan-300 mb-6 text-center animate-pulse drop-shadow-[0_0_18px_rgba(34,211,238,0.8)]">
                      🧠 MENTAL MATH HERO TRAINING 🧠
                    </div>

                    <div className="rounded-3xl border-4 border-cyan-400 bg-black/60 px-8 py-6 shadow-2xl text-center mb-8">
                      <div className="text-xl font-black text-cyan-300 mb-2">
                        CURRENT MENTAL MATH CHALLENGE
                      </div>

                      <div className="text-5xl font-black text-yellow-300 tracking-widest">
                        {question?.text}
                      </div>
                    </div>

                    <div className="flex justify-center">
                      <input
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        placeholder="Answer"
                        className="h-20 w-64 rounded-3xl bg-yellow-300 text-black text-center text-4xl font-black border-4 border-yellow-500"
                      />
                    </div>
                  </div>
                                )}
                {/* ====================== FULLY ISOLATED LOCKED MENTAL MATHS SECTION END ====================== */}

                {mission !== "mental" && (
                <div className="mb-8 text-center">
                  <div className="inline-block rounded-3xl border-4 border-yellow-400 bg-black/60 px-8 py-4 shadow-2xl">
                    <div className="text-xl font-black text-cyan-300 mb-2">
                      CURRENT SUM
                    </div>
                    <div className="text-4xl font-black text-yellow-300 tracking-widest">
                      {question?.text}
                    </div>
                  </div>
                </div>
                )}

                {/* ====================== LOCKED ADDITION SECTION START ====================== */}
                {mission === "addition" && (
                  <div className="mb-10 bg-slate-950/60 border-4 border-cyan-400 rounded-3xl p-6 shadow-2xl">
                    <div className="text-3xl font-black text-cyan-300 mb-6 text-center animate-pulse drop-shadow-[0_0_18px_rgba(34,211,238,0.8)]">
                      🧮 COLUMN ADDITION METHOD
                    </div>

                    <div className="max-w-xl mx-auto">
                      <div className="grid grid-cols-5 gap-3 mb-2">
                        <div></div>
                        <div className="text-center text-yellow-300 font-black text-2xl">Th</div>
                        <div className="text-center text-yellow-300 font-black text-2xl">H</div>
                        <div className="text-center text-yellow-300 font-black text-2xl">T</div>
                        <div className="text-center text-yellow-300 font-black text-2xl">U</div>
                      </div>

                      <div className="grid grid-cols-5 gap-3 mb-3">
                        <div></div>

                        {[0,1,2,3].map((i) => (
                          <input
                            key={`carry-add-${i}`}
                            placeholder=""
                            className="h-12 rounded-2xl bg-pink-300 border-4 border-pink-500 text-center text-xl font-black text-black"
                          />
                        ))}
                      </div>

                      <div className="grid grid-cols-5 gap-3 mb-3">
                        <div></div>
                        {[0,1,2,3].map((i) => (
                          <input
                            key={`add-top-${i}`}
                            value={questionParts.top[i] || ''}
                            readOnly
                            className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400 text-center text-3xl font-black"
                          />
                        ))}
                      </div>

                      <div className="grid grid-cols-5 gap-3 mb-4">
                        <div className="flex items-center justify-center text-4xl font-black text-cyan-300">+
                        </div>

                        {[0,1,2,3].map((i) => (
                          <input
                            key={`add-bottom-${i}`}
                            value={questionParts.bottom[i] || ''}
                            readOnly
                            className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400 text-center text-3xl font-black"
                          />
                        ))}
                      </div>

                      <div className="h-2 bg-yellow-300 rounded-full mb-5"></div>

                      <div className="grid grid-cols-5 gap-3">
                        <div className="flex items-center justify-center text-4xl font-black text-yellow-300">=
                        </div>

                        {[0,1,2,3].map((i) => (
                          <input
                            key={`add-answer-${i}`}
                            value={methodAnswers[i] || ''}
                            onChange={(e) => updateMethodAnswer(i, e.target.value.slice(-1))}
                            className="h-16 rounded-2xl bg-yellow-300 text-black text-center text-3xl font-black border-4 border-yellow-500"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                                )}
                {/* ====================== LOCKED ADDITION SECTION END ====================== */}

                {/* ====================== LOCKED SUBTRACTION SECTION START ====================== */}
                {mission === "subtraction" && (
                  <div className="mb-10 bg-slate-950/60 border-4 border-red-400 rounded-3xl p-6 shadow-2xl">
                    <div className="text-3xl font-black text-red-300 mb-3 text-center animate-pulse">
                      💥 BORROWING SUBTRACTION METHOD
                    </div>

                    <div className="text-center text-pink-300 font-black text-lg mb-5">
                      Click the pink BORROW boxes when the top number is too small to subtract.
                    </div>

                    <div className="max-w-xl mx-auto">
                      <div className="grid grid-cols-5 gap-3 mb-2">
                        <div></div>
                        <div className="text-center text-yellow-300 font-black text-2xl">Th</div>
                        <div className="text-center text-yellow-300 font-black text-2xl">H</div>
                        <div className="text-center text-yellow-300 font-black text-2xl">T</div>
                        <div className="text-center text-yellow-300 font-black text-2xl">U</div>
                      </div>

                      <div className="grid grid-cols-5 gap-3 mb-3">
                        <div></div>
                        <div></div>

                        {[1,2,3].map((i) => (
                          <input
                            key={`borrow-${i}`}
                            value={borrowMarks[i] ? 'BORROW' : 'BORROW'}
                            onClick={() => toggleBorrow(i)}
                            readOnly
                            className="h-12 rounded-2xl bg-pink-300 text-black text-center text-xl font-black border-4 border-pink-500"
                          />
                        ))}
                      </div>

                      <div className="grid grid-cols-5 gap-3 mb-3">
                        <div></div>

                        {[0,1,2,3].map((i) => (
                          <input
                            key={`sub-top-${i}`}
                            value={getBorrowedTopValue(i) || ''}
                            readOnly
                            className="h-16 rounded-2xl bg-slate-900 border-4 border-red-400 text-center text-3xl font-black"
                          />
                        ))}
                      </div>

                      <div className="grid grid-cols-5 gap-3 mb-4">
                        <div className="flex items-center justify-center text-4xl font-black text-red-300">−</div>

                        {[0,1,2,3].map((i) => (
                          <input
                            key={`sub-bottom-${i}`}
                            value={questionParts.bottom[i] || ''}
                            readOnly
                            className="h-16 rounded-2xl bg-slate-900 border-4 border-red-400 text-center text-3xl font-black"
                          />
                        ))}
                      </div>

                      <div className="h-2 bg-red-300 rounded-full mb-5"></div>

                      <div className="grid grid-cols-5 gap-3">
                        <div className="flex items-center justify-center text-4xl font-black text-yellow-300">=</div>

                        {[0,1,2,3].map((i) => (
                          <input
                            key={`sub-answer-${i}`}
                            value={methodAnswers[i] || ''}
                            onChange={(e) => updateMethodAnswer(i, e.target.value.slice(-1))}
                            className="h-16 rounded-2xl bg-yellow-300 text-black text-center text-3xl font-black border-4 border-yellow-500"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* ====================== LOCKED SUBTRACTION SECTION END ====================== */}

                {/* ====================== LOCKED HTU MULTIPLICATION SECTION START ====================== */}
                {mission === "htuMultiplication" && (
                  <div className="mb-10 bg-slate-950/60 border-4 border-cyan-400 rounded-3xl p-6 shadow-2xl">
                    <div className="text-3xl font-black text-cyan-300 mb-6 text-center animate-pulse drop-shadow-[0_0_18px_rgba(34,211,238,0.8)]">
                      ⚡ POWER PUNCH MULTIPLICATION HQ ⚡
                    </div>

                    <div className="max-w-xl mx-auto">
                      <div className="grid grid-cols-5 gap-3 mb-2">
                        <div></div>
                        <div className="text-center text-pink-300 font-black text-xl">C</div>
                        <div className="text-center text-yellow-300 font-black text-xl">H</div>
                        <div className="text-center text-yellow-300 font-black text-xl">T</div>
                        <div className="text-center text-yellow-300 font-black text-xl">U</div>
                      </div>

                      <div className="grid grid-cols-5 gap-3 mb-3">
                        <div></div>
                        <div></div>

                        {[0,1].map((i) => (
                          <input
                            key={`carry-double-${i}`}
                            className="h-12 rounded-2xl bg-pink-300 border-4 border-pink-500 text-center text-xl font-black text-black"
                          />
                        ))}

                        <div></div>
                      </div>

                      <div className="grid grid-cols-5 gap-3 mb-3">
                        <div></div>

                        {[0,1,2,3].map((i) => (
                          <input
                            key={`htu-top-${i}`}
                            value={questionParts.top[i] || ''}
                            readOnly
                            className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400 text-center text-3xl font-black"
                          />
                        ))}
                      </div>

                      <div className="grid grid-cols-5 gap-3 mb-4">
                        <div className="flex items-center justify-center text-4xl font-black text-cyan-300">×</div>

                        <input value="" readOnly className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400" />
                        <input value="" readOnly className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400" />
                        <input value="" readOnly className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400" />

                        <input
                          value={questionParts.bottom[3] || ''}
                          readOnly
                          className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400 text-center text-3xl font-black"
                        />
                      </div>

                      <div className="h-2 bg-cyan-300 rounded-full mb-5"></div>

                      <div className="grid grid-cols-5 gap-3">
                        <div className="flex items-center justify-center text-4xl font-black text-yellow-300">=</div>

                        {[0,1,2,3].map((i) => (
                          <input
                            key={`htu-answer-${i}`}
                            value={methodAnswers[i] || ''}
                            onChange={(e) => updateMethodAnswer(i, e.target.value.slice(-1))}
                            className="h-16 rounded-2xl bg-yellow-300 text-black text-center text-3xl font-black border-4 border-yellow-500"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                {/* ====================== LOCKED HTU MULTIPLICATION SECTION END ====================== */}

                {/* ====================== FULLY ISOLATED LOCKED DOUBLE MULTIPLICATION SECTION START ====================== */}
                {mission === "doubleMultiplication" && (
                  <div className="mb-10 bg-slate-950/60 border-4 border-yellow-400 rounded-3xl p-6 shadow-2xl">
                    <div className="text-3xl font-black text-yellow-300 mb-6 text-center animate-pulse">
                      💥 MEGA MULTIPLY ARENA 💥
                    </div>

                    <div className="max-w-2xl mx-auto">
                      <div className="grid grid-cols-5 gap-3 mb-2">
                        <div></div>
                        <div className="text-center text-pink-300 font-black text-xl">C</div>
                        <div className="text-center text-yellow-300 font-black text-xl">H</div>
                        <div className="text-center text-yellow-300 font-black text-xl">T</div>
                        <div className="text-center text-yellow-300 font-black text-xl">U</div>
                      </div>

                      <div className="grid grid-cols-5 gap-3 mb-2">
                        <div></div>
                        <input className="h-10 rounded-2xl bg-pink-300 border-4 border-pink-500 text-center text-lg font-black text-black" />
                        <input className="h-10 rounded-2xl bg-pink-300 border-4 border-pink-500 text-center text-lg font-black text-black" />
                        <input className="h-10 rounded-2xl bg-pink-300 border-4 border-pink-500 text-center text-lg font-black text-black" />
                        <div></div>
                      </div>

                      <div className="grid grid-cols-5 gap-3 mb-3">
                        <div></div>
                        <input value="" readOnly className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400" />
                        <input value="" readOnly className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400" />

                        {[2,3].map((i) => (
                          <input
                            key={`double-top-${i}`}
                            value={questionParts.top[i] || ''}
                            readOnly
                            className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400 text-center text-3xl font-black"
                          />
                        ))}
                      </div>

                      <div className="grid grid-cols-5 gap-3 mb-3">
                        <div className="flex items-center justify-center text-4xl font-black text-cyan-300">×</div>
                        <input value="" readOnly className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400" />
                        <input value="" readOnly className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400" />

                        {[2,3].map((i) => (
                          <input
                            key={`double-bottom-${i}`}
                            value={questionParts.bottom[i] || ''}
                            readOnly
                            className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400 text-center text-3xl font-black"
                          />
                        ))}
                      </div>

                      <div className="h-2 bg-cyan-300 rounded-full mb-3"></div>

                      <div className="grid grid-cols-5 gap-3 mb-3">
                        <div></div>
                        {[0,1,2,3].map((i) => (
                          <input
                            key={`partial-1-${i}`}
                            className="h-16 rounded-2xl bg-blue-950 border-4 border-cyan-400 text-center text-3xl font-black"
                          />
                        ))}
                      </div>

                      <div className="grid grid-cols-5 gap-3 mb-3">
                        <div className="flex items-center justify-center text-4xl font-black text-yellow-300">+</div>
                        {[0,1,2,3].map((i) => (
                          <input
                            key={`partial-2-${i}`}
                            className="h-16 rounded-2xl bg-blue-950 border-4 border-cyan-400 text-center text-3xl font-black"
                          />
                        ))}
                      </div>

                      <div className="h-2 bg-yellow-300 rounded-full mb-4"></div>

                      <div className="grid grid-cols-5 gap-3">
                        <div className="flex items-center justify-center text-4xl font-black text-yellow-300">=</div>

                        {[0,1,2,3].map((i) => (
                          <input
                            key={`double-answer-${i}`}
                            value={methodAnswers[i] || ''}
                            onChange={(e) => updateMethodAnswer(i, e.target.value.slice(-1))}
                            className="h-16 rounded-2xl bg-yellow-300 text-black text-center text-3xl font-black border-4 border-yellow-500"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                {/* ====================== FULLY ISOLATED LOCKED DOUBLE MULTIPLICATION SECTION END ====================== */}

                {/* ====================== FULLY ISOLATED LOCKED DOUBLE & HALVES SECTION START ====================== */}
                {mission === "doubleHalves" && (
                  <div className="mb-10 bg-slate-950/60 border-4 border-cyan-400 rounded-3xl p-6 shadow-2xl">
                    <div className="text-3xl font-black text-cyan-300 mb-6 text-center animate-pulse drop-shadow-[0_0_18px_rgba(34,211,238,0.8)]">
                      ⚡ DOUBLE & HALF HERO TRAINING ⚡
                    </div>

                    <div className="bg-black/40 rounded-[40px] border-4 border-yellow-400 p-8 shadow-2xl relative overflow-hidden max-w-xl mx-auto">
                      <div className="absolute top-3 right-4 text-5xl opacity-10">
                        ⚡
                      </div>

                      <div className="text-4xl font-black text-yellow-300 mb-3 text-center">
                        ⚡ QUICK FIRE DOUBLES & HALVES
                      </div>

                      <div className="text-center text-cyan-200 font-black text-lg mb-8">
                        Choose the correct answer.
                      </div>

                      <div className="rounded-3xl border-4 border-cyan-400 bg-slate-950/70 p-5 mb-8 text-center">
                        <div className="text-xl font-black text-cyan-300 mb-2">
                          CURRENT HERO CHALLENGE
                        </div>

                        <div className="text-5xl font-black text-yellow-300 tracking-widest">
                          {question?.text}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
                        {choices.map((choice, index) => (
                          <button
                            key={`${choice}-${index}`}
                            onClick={() => {
                              setSelectedChoice(choice);

                              setTimeout(() => {
                                checkAnswer();
                              }, 100);
                            }}
                            className={`rounded-3xl border-4 p-5 text-3xl font-black transition-all hover:scale-105 ${selectedChoice === choice ? "bg-yellow-300 text-black border-yellow-500" : "bg-slate-900 border-cyan-400 text-cyan-200"}`}
                          >
                            {choice}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                {/* ====================== FULLY ISOLATED LOCKED DOUBLE & HALVES SECTION END ====================== */}

                {/* ====================== FULLY LOCKED + ISOLATED FACTORS SECTION START ====================== */}
                {mission === "factors" && (
                  <div className="mb-10 bg-slate-950/60 border-4 border-purple-400 rounded-3xl p-6 shadow-2xl max-w-2xl mx-auto">
                    <div className="text-3xl font-black text-purple-300 mb-6 text-center animate-pulse">
                      🦸 FACTOR FORCE ACADEMY 🦸
                    </div>

                    <div className="rounded-3xl border-4 border-purple-400 bg-black/60 px-8 py-6 shadow-2xl text-center mb-8">
                      <div className="text-xl font-black text-purple-300 mb-2">
                        FACTOR MISSION
                      </div>

                      <div className="text-5xl font-black text-yellow-300 tracking-widest">
                        {question?.text}
                      </div>
                    </div>

                    <div className="text-center text-purple-200 font-black text-lg mb-6">
                      Type all the factors separated with commas or solve the missing factor challenge.
                    </div>

                    <div className="flex justify-center">
                      <input
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        placeholder="Example: 1, 2, 4, 8 or 6"
                        className="h-20 w-full max-w-xl rounded-3xl bg-yellow-300 text-black text-center text-3xl font-black border-4 border-yellow-500 px-4"
                      />
                    </div>
                  </div>
                )}
                {/* ====================== FULLY LOCKED + ISOLATED FACTORS SECTION END ====================== */}

                {/* ====================== FULLY LOCKED + FULLY ISOLATED WORD PROBLEMS SECTION START ====================== */}
                {mission === "word" && (
                  <div className="mb-10 bg-slate-950/60 border-4 border-green-400 rounded-3xl p-6 shadow-2xl max-w-4xl mx-auto">
                    <div className="text-3xl font-black text-green-300 mb-6 text-center animate-pulse">
                      📚 HERO STORY SUMS HQ 📚
                    </div>

                    <div className="rounded-3xl border-4 border-green-400 bg-black/60 px-8 py-6 shadow-2xl text-center mb-8">
                      <div className="text-xl font-black text-green-300 mb-4">
                        STORY PROBLEM
                      </div>

                      <div className="text-3xl font-black text-yellow-300 leading-relaxed">
                        {question?.text}
                      </div>
                    </div>

                    <div className="text-center text-green-200 font-black text-lg mb-5">
                      Choose the correct maths method.
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-8">
                      {[
                        { key: 'addition', symbol: '+' },
                        { key: 'subtraction', symbol: '−' },
                        { key: 'multiply', symbol: '×' },
                        
                      ].map((item) => (
                        <button
                          key={item.key}
                          onClick={() => setSelectedChoice(item.key)}
                          className={`rounded-3xl border-4 p-5 text-4xl font-black transition-all hover:scale-105 ${selectedChoice === item.key ? "bg-yellow-300 text-black border-yellow-500" : "bg-slate-900 border-green-400 text-green-200"}`}
                        >
                          {item.symbol}
                        </button>
                      ))}
                    </div>

                    {selectedChoice && (
                      <div className="text-center text-cyan-200 font-black text-lg mb-4">
                        Show your working out below.
                      </div>
                    )}

                    {(selectedChoice === 'addition' || selectedChoice === 'subtraction') && (
                      <div className="max-w-xl mx-auto mb-8">
                        <div className="grid grid-cols-5 gap-3 mb-2">
                          <div></div>
                          <div className="text-center text-yellow-300 font-black text-2xl">Th</div>
                          <div className="text-center text-yellow-300 font-black text-2xl">H</div>
                          <div className="text-center text-yellow-300 font-black text-2xl">T</div>
                          <div className="text-center text-yellow-300 font-black text-2xl">U</div>
                        </div>

                        {selectedChoice === 'addition' && (
                          <div className="grid grid-cols-5 gap-3 mb-3">
                            <div></div>
                            {[0,1,2,3].map((i) => (
                              <input
                                key={`word-carry-${i}`}
                                className="h-12 rounded-2xl bg-pink-300 border-4 border-pink-500 text-center text-xl font-black text-black"
                              />
                            ))}
                          </div>
                        )}

                        {selectedChoice === 'subtraction' && (
                          <div className="grid grid-cols-5 gap-3 mb-3">
                            <div></div>
                            <div></div>

                            {[1,2,3].map((i) => (
                              <input
                                key={`word-borrow-${i}`}
                                value="BORROW"
                                readOnly
                                className="h-12 rounded-2xl bg-pink-300 text-black text-center text-xl font-black border-4 border-pink-500"
                              />
                            ))}
                          </div>
                        )}

                        <div className="grid grid-cols-5 gap-3 mb-3">
                          <div></div>
                          {[0,1,2,3].map((i) => (
                            <input
                              key={`word-top-${i}`}
                              value={questionParts.top[i] || ''}
                              readOnly
                              className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400 text-center text-3xl font-black"
                            />
                          ))}
                        </div>

                        <div className="grid grid-cols-5 gap-3 mb-4">
                          <div className="flex items-center justify-center text-4xl font-black text-cyan-300">
                            {selectedChoice === 'addition' ? '+' : '−'}
                          </div>

                          {[0,1,2,3].map((i) => (
                            <input
                              key={`word-bottom-${i}`}
                              value={questionParts.bottom[i] || ''}
                              readOnly
                              className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400 text-center text-3xl font-black"
                            />
                          ))}
                        </div>

                        <div className="h-2 bg-yellow-300 rounded-full mb-5"></div>

                        <div className="grid grid-cols-5 gap-3">
                          <div className="flex items-center justify-center text-4xl font-black text-yellow-300">=</div>

                          {[0,1,2,3].map((i) => (
                            <input
                              key={`word-answer-${i}`}
                              className="h-16 rounded-2xl bg-yellow-300 text-black text-center text-3xl font-black border-4 border-yellow-500"
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedChoice === 'multiply' && (
                      <div className="max-w-2xl mx-auto mb-8">
                        <div className="grid grid-cols-5 gap-3 mb-2">
                          <div></div>
                          <div className="text-center text-pink-300 font-black text-xl">C</div>
                          <div className="text-center text-yellow-300 font-black text-xl">H</div>
                          <div className="text-center text-yellow-300 font-black text-xl">T</div>
                          <div className="text-center text-yellow-300 font-black text-xl">U</div>
                        </div>

                        <div className="grid grid-cols-5 gap-3 mb-2">
                          <div></div>
                          <input className="h-10 rounded-2xl bg-pink-300 border-4 border-pink-500" />
                          <input className="h-10 rounded-2xl bg-pink-300 border-4 border-pink-500" />
                          <input className="h-10 rounded-2xl bg-pink-300 border-4 border-pink-500" />
                          <div></div>
                        </div>

                        <div className="grid grid-cols-5 gap-3 mb-3">
                          <div></div>
                          <input value="" readOnly className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400" />
                          <input value="" readOnly className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400" />

                          {[2,3].map((i) => (
                            <input
                              key={`word-multiply-top-${i}`}
                              value={questionParts.top[i] || ''}
                              readOnly
                              className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400 text-center text-3xl font-black"
                            />
                          ))}
                        </div>

                        <div className="grid grid-cols-5 gap-3 mb-3">
                          <div className="flex items-center justify-center text-4xl font-black text-cyan-300">×</div>
                          <input value="" readOnly className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400" />
                          <input value="" readOnly className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400" />

                          {[2,3].map((i) => (
                            <input
                              key={`word-multiply-bottom-${i}`}
                              value={questionParts.bottom[i] || ''}
                              readOnly
                              className="h-16 rounded-2xl bg-slate-900 border-4 border-cyan-400 text-center text-3xl font-black"
                            />
                          ))}
                        </div>

                        <div className="h-2 bg-cyan-300 rounded-full mb-3"></div>

                        <div className="grid grid-cols-5 gap-3 mb-3">
                          <div></div>
                          {[0,1,2,3].map((i) => (
                            <input
                              key={`word-partial-1-${i}`}
                              className="h-16 rounded-2xl bg-blue-950 border-4 border-cyan-400 text-center text-3xl font-black"
                            />
                          ))}
                        </div>

                        <div className="grid grid-cols-5 gap-3 mb-3">
                          <div className="flex items-center justify-center text-4xl font-black text-yellow-300">+</div>
                          {[0,1,2,3].map((i) => (
                            <input
                              key={`word-partial-2-${i}`}
                              className="h-16 rounded-2xl bg-blue-950 border-4 border-cyan-400 text-center text-3xl font-black"
                            />
                          ))}
                        </div>

                        <div className="h-2 bg-yellow-300 rounded-full mb-4"></div>

                        <div className="grid grid-cols-5 gap-3">
                          <div className="flex items-center justify-center text-4xl font-black text-yellow-300">=</div>
                          {[0,1,2,3].map((i) => (
                            <input
                              key={`word-multiply-answer-${i}`}
                              className="h-16 rounded-2xl bg-yellow-300 text-black text-center text-3xl font-black border-4 border-yellow-500"
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    

                    <div className="text-center text-green-200 font-black text-lg mb-4">
                      Final Answer
                    </div>

                    <div className="flex justify-center">
                      <input
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        placeholder="Answer"
                        className="h-20 w-64 rounded-3xl bg-yellow-300 text-black text-center text-4xl font-black border-4 border-yellow-500"
                      />
                    </div>
                  </div>
                )}
                {/* ====================== FULLY LOCKED + FULLY ISOLATED WORD PROBLEMS SECTION END ====================== */}

                {/* ====================== FULLY LOCKED + FULLY ISOLATED TIMES TABLES + DIVISION DEFENDER SECTION START ====================== */}
                {(mission === "timesTables" || mission === "divisionTables") && (
                  <div className="mb-10 bg-slate-950/60 border-4 border-cyan-400 rounded-3xl p-6 shadow-2xl max-w-2xl mx-auto">
                    <div className="text-3xl font-black text-cyan-300 mb-6 text-center animate-pulse drop-shadow-[0_0_18px_rgba(34,211,238,0.8)]">
                      {mission === "timesTables"
                        ? "⚡ TIMES TABLE TURBO ⚡"
                        : "🛡️ DIVISION DEFENDER 🛡️"}
                    </div>

                    <div className="rounded-3xl border-4 border-cyan-400 bg-black/60 px-8 py-6 shadow-2xl text-center mb-8">
                      <div className="text-xl font-black text-cyan-300 mb-2">
                        QUICK FIRE TRAINING
                      </div>

                      <div className="text-5xl font-black text-yellow-300 tracking-widest">
                        {question?.text}
                      </div>
                    </div>

                    <div className="flex justify-center mb-6">
                      <input
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        placeholder="Answer"
                        className="h-20 w-64 rounded-3xl bg-yellow-300 text-black text-center text-4xl font-black border-4 border-yellow-500"
                      />
                    </div>

                    {message && message.includes('Correct answer') && (
                      <div className="mt-6 rounded-3xl border-4 border-red-400 bg-red-950/70 p-6 text-center animate-pulse shadow-2xl">
                        <div className="text-2xl font-black text-red-200 mb-2">
                          ❌ OOPS SUPERHERO!
                        </div>

                        <div className="text-3xl font-black text-yellow-300 mb-2">
                          The Correct Answer Is:
                        </div>

                        <div className="text-7xl font-black text-white tracking-widest mb-6">
                          {question?.answer}
                        </div>

                        <button
                          onClick={() => {
                            setAnswer("");
                            setMessage("");
                            setQuestionNumber((prev) => prev + 1);
                          }}
                          className="rounded-3xl bg-yellow-400 text-black px-8 py-4 text-2xl font-black hover:scale-105 transition-all"
                        >
                          ⚡ NEXT SUM
                        </button>
                      </div>
                    )}
                  </div>
                )}
                {/* ====================== FULLY LOCKED + FULLY ISOLATED TIMES TABLES + DIVISION DEFENDER SECTION END ====================== */}

                {!['addition','subtraction','htuMultiplication','doubleMultiplication','doubleHalves','mental','factors','word','timesTables','divisionTables'].includes(mission) && (
                <div className="mt-8 mb-8">
                  <div className="text-2xl font-black text-yellow-300 mb-4 text-center">
                    ⚡ QUICK HERO CHOICE ⚡
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
                    {choices.map((choice, index) => (
                      <button
                        key={`${choice}-${index}`}
                        onClick={() => setSelectedChoice(choice)}
                        className={`rounded-3xl border-4 p-5 text-3xl font-black transition-all hover:scale-105 ${selectedChoice === choice ? "bg-yellow-300 text-black border-yellow-500" : "bg-slate-900 border-cyan-400 text-cyan-200"}`}
                      >
                        {choice}
                      </button>
                    ))}
                  </div>
                </div>
                )}

                {!['doubleHalves'].includes(mission) && (
                  <div className="text-lg text-cyan-200 mb-4 font-black">
                    Fill the yellow answer blocks and press CHECK ANSWER.
                  </div>
                )}

                {message && (
                  <div className="mb-6 text-2xl font-black text-cyan-300">
                    {message}
                  </div>
                )}

                

                <div className="grid md:grid-cols-2 gap-4">
                  {!['doubleHalves'].includes(mission) && (
                  <button
                    onClick={checkAnswer}
                    className="rounded-3xl bg-gradient-to-r from-green-400 to-emerald-600 shadow-[0_0_25px_rgba(74,222,128,0.5)] p-6 text-2xl font-black hover:scale-105 transition-all"
                  >
                    ✅ CHECK ANSWER
                  </button>
                )}

                  

                  <button
                    onClick={() => {
                      setMission(null);
                      setMessage("");
                    }}
                    className="rounded-3xl bg-gradient-to-r from-red-500 to-orange-500 shadow-[0_0_25px_rgba(239,68,68,0.45)] p-6 text-2xl font-black hover:scale-105 transition-all"
                  >
                    ❌ EXIT MISSION
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
