import { useState, useEffect, useRef } from "react";

const CATEGORIES = [
  "Fees & Interchange",
  "Compliance & Regulations",
  "Objection Handling",
  "Fintech Products",
  "Mews Knowledge",
  "Industry Buzzwords",
];

const POINTS = [200, 400, 600, 800, 1000];

const QUESTIONS = {
  "Fees & Interchange": [
    {
      points: 200,
      clue: "This flat fee, typically $0.10–$0.30, is charged per transaction regardless of the sale amount.",
      answer: "What is a per-transaction fee (or authorization fee)?",
    },
    {
      points: 400,
      clue: "These fees, set by Visa and Mastercard, make up the largest portion of card processing costs and are paid to the card-issuing bank.",
      answer: "What are interchange fees?",
    },
    {
      points: 600,
      clue: "In this pricing model, the processor passes through the exact interchange rate plus a fixed markup, giving merchants full transparency.",
      answer: "What is interchange-plus (or cost-plus) pricing?",
    },
    {
      points: 800,
      clue: "When a guest disputes a charge, the merchant may be hit with this fee — typically $15–$25 — even if they win the dispute.",
      answer: "What is a chargeback fee?",
    },
    {
      points: 1000,
      clue: "Visa and Mastercard publish these rate tables twice a year (April and October), and they vary by card type, MCC code, and transaction method.",
      answer: "What are interchange rate schedules (or qualification tiers)?",
    },
  ],
  "Compliance & Regulations": [
    {
      points: 200,
      clue: "This global data security standard — required in both North America and Europe — governs how any business must protect card data. It's four letters plus three.",
      answer: "What is PCI DSS (Payment Card Industry Data Security Standard)?",
    },
    {
      points: 400,
      clue: "The U.S. Durbin Amendment, part of Dodd-Frank, capped interchange fees for debit cards issued by banks with assets exceeding this dollar threshold.",
      answer: "What is $10 billion?",
    },
    {
      points: 600,
      clue: "Under the EU's PSD2 regulation, this authentication requirement — commonly abbreviated SCA — adds an extra verification step such as 3D Secure for online payments.",
      answer: "What is Strong Customer Authentication (SCA)?",
    },
    {
      points: 800,
      clue: "In the U.S., this federal agency — which created the CFPB — enacted Dodd-Frank reforms after the 2008 financial crisis to regulate consumer financial products and payments.",
      answer: "What is the Dodd-Frank Act (or the Consumer Financial Protection Bureau / CFPB)?",
    },
    {
      points: 1000,
      clue: "Europe's GDPR gives consumers the 'right to erasure,' while this newer EU regulation — effective 2024 — requires banks to share customer payment data with licensed third parties via APIs.",
      answer: "What is PSD3 (or the Payment Services Directive revision / Open Finance Regulation)?",
    },
  ],
  "Objection Handling": [
    {
      points: 200,
      clue: "When a prospect says 'We're happy with our current provider,' this sales technique involves acknowledging their satisfaction and then asking what one thing they'd improve if they could.",
      answer: "What is the 'acknowledge and probe' technique?",
    },
    {
      points: 400,
      clue: "A hotel says 'Switching payment processors is too disruptive.' The best rebuttal highlights this concept — the long-term cost of NOT switching.",
      answer: "What is the cost of inaction (or opportunity cost)?",
    },
    {
      points: 600,
      clue: "When a prospect objects to price, pivoting the conversation to total savings, efficiency gains, and revenue uplift reframes the discussion around this three-letter acronym.",
      answer: "What is ROI (Return on Investment)?",
    },
    {
      points: 800,
      clue: "A prospect says 'We need to think about it.' This response technique involves setting a specific follow-up date and asking what information would help them decide.",
      answer: "What is 'setting next steps' (or creating urgency with a timeline)?",
    },
    {
      points: 1000,
      clue: "When a competitor claims lower rates, the best counter-strategy is to request the prospect's actual processing statement and perform this type of analysis to reveal hidden fees.",
      answer: "What is a statement analysis (or total cost comparison)?",
    },
  ],
  "Fintech Products": [
    {
      points: 200,
      clue: "This type of terminal — often an iPad or tablet-based system — has largely replaced legacy swipe-only machines at hotel front desks.",
      answer: "What is a smart POS (or cloud-based POS terminal)?",
    },
    {
      points: 400,
      clue: "This payment method lets guests pay by holding their card or phone near the terminal, using NFC technology.",
      answer: "What is contactless payment (or tap-to-pay)?",
    },
    {
      points: 600,
      clue: "Services like Stripe, Adyen, and Mews Payments act in this capacity — sitting between the merchant and acquiring bank to facilitate transactions.",
      answer: "What is a payment facilitator (or PayFac)?",
    },
    {
      points: 800,
      clue: "This fintech model allows platforms to embed financial services — like payments and lending — directly into their software without building them from scratch.",
      answer: "What is embedded finance (or embedded payments)?",
    },
    {
      points: 1000,
      clue: "In hospitality, this technology tokenizes a guest's card at booking so the hotel can charge the card later without storing the actual card number — critical for PCI compliance.",
      answer: "What is network tokenization (or card-on-file tokenization)?",
    },
  ],
  "Mews Knowledge": [
    {
      points: 200,
      clue: "Mews refers to its core hotel management platform by this name, replacing the traditional term 'PMS.'",
      answer: "What is the Mews Hospitality Cloud (or Mews Operations)?",
    },
    {
      points: 400,
      clue: "This Mews product handles all payment processing natively within the platform, eliminating the need for a separate payment gateway.",
      answer: "What is Mews Payments?",
    },
    {
      points: 600,
      clue: "Mews uses this open interface — with over 600 partners — that allows third-party systems to connect and exchange data with the platform.",
      answer: "What is the Mews Marketplace (or Mews Open API)?",
    },
    {
      points: 800,
      clue: "This Mews feature automatically reconciles payments, charges, and deposits — reducing hours of manual accounting work at month-end.",
      answer: "What is automated reconciliation (or Mews Accounting)?",
    },
    {
      points: 1000,
      clue: "Mews classifies itself not just as a PMS company but as a company in this broader category — reflecting its dual focus on hospitality software AND payment processing.",
      answer: "What is a hospitality technology and payments company?",
    },
  ],
  "Industry Buzzwords": [
    {
      points: 200,
      clue: "This two-word term describes the total value of all transactions processed through a payment platform over a given period.",
      answer: "What is Total Payment Volume (TPV) — or Gross Payment Volume (GPV)?",
    },
    {
      points: 400,
      clue: "When a hotel charges a guest's card before arrival for a portion of their stay, this is called a pre-____.",
      answer: "What is a pre-authorization (pre-auth)?",
    },
    {
      points: 600,
      clue: "This acronym describes the modern movement of making financial data portable via standardized interfaces — a key enabler of fintech innovation.",
      answer: "What is open banking (via APIs)?",
    },
    {
      points: 800,
      clue: "This term describes when a single platform handles the full transaction lifecycle — from authorization to settlement — without relying on third-party gateways.",
      answer: "What is end-to-end (or full-stack) payment processing?",
    },
    {
      points: 1000,
      clue: "In payment economics, this term refers to the difference between what a merchant pays and what the processor keeps after paying interchange and scheme fees.",
      answer: "What is the net revenue (or payment margin / take rate)?",
    },
  ],
};

// ─── Screens ───
const SCREEN = { SETUP: 0, BOARD: 1, CLUE: 2, ANSWER: 3, FINAL: 4, DAILY_DOUBLE: 5 };

// ─── Confetti ───
function Confetti({ active }) {
  if (!active) return null;
  const particles = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 2,
    dur: 2 + Math.random() * 2,
    color: ["#FFD700", "#1E90FF", "#FF6347", "#32CD32", "#FF69B4", "#FFA500"][i % 6],
    size: 6 + Math.random() * 8,
  }));
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9999 }}>
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.left}%`,
            top: -20,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
            animation: `confettiFall ${p.dur}s ease-in ${p.delay}s forwards`,
          }}
        />
      ))}
    </div>
  );
}

export default function JeopardyGame() {
  const [screen, setScreen] = useState(SCREEN.SETUP);
  const [players, setPlayers] = useState([]);
  const [nameInput, setNameInput] = useState("");
  const [scores, setScores] = useState({});
  const [revealed, setRevealed] = useState({});
  const [activeClue, setActiveClue] = useState(null);
  const [buzzedPlayer, setBuzzedPlayer] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [boardAnim, setBoardAnim] = useState(false);
  const [randomPick, setRandomPick] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [dailyDoubles, setDailyDoubles] = useState({});
  const [wager, setWager] = useState("");
  const [ddPlayer, setDdPlayer] = useState(null);
  const inputRef = useRef(null);

  const totalClues = CATEGORIES.length * POINTS.length;
  const revealedCount = Object.keys(revealed).length;

  useEffect(() => {
    if (screen === SCREEN.BOARD) {
      setTimeout(() => setBoardAnim(true), 50);
    }
  }, [screen]);

  // ── Setup ──
  const addPlayer = () => {
    const name = nameInput.trim();
    if (name && !players.includes(name)) {
      setPlayers([...players, name]);
      setScores((s) => ({ ...s, [name]: 0 }));
      setNameInput("");
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  };

  const removePlayer = (name) => {
    setPlayers(players.filter((p) => p !== name));
    setScores((s) => {
      const copy = { ...s };
      delete copy[name];
      return copy;
    });
  };

  const startGame = () => {
    if (players.length >= 1) {
      // Pick 2 random tiles as Daily Doubles (prefer higher-value tiles: 400-1000)
      const candidates = [];
      CATEGORIES.forEach((cat) => {
        POINTS.filter((p) => p >= 400).forEach((pts) => {
          candidates.push(`${cat}-${pts}`);
        });
      });
      const shuffled = candidates.sort(() => Math.random() - 0.5);
      const ddObj = {};
      shuffled.slice(0, 2).forEach((k) => { ddObj[k] = true; });
      setDailyDoubles(ddObj);
      setScreen(SCREEN.BOARD);
    }
  };

  // ── Random Picker ──
  const spinRandomPlayer = () => {
    if (isSpinning || players.length < 2) {
      setRandomPick(players[0]);
      return;
    }
    setIsSpinning(true);
    setRandomPick(null);
    let count = 0;
    const totalFlips = 12 + Math.floor(Math.random() * 6);
    const interval = setInterval(() => {
      setRandomPick(players[Math.floor(Math.random() * players.length)]);
      count++;
      if (count >= totalFlips) {
        clearInterval(interval);
        const winner = players[Math.floor(Math.random() * players.length)];
        setRandomPick(winner);
        setIsSpinning(false);
      }
    }, 100 + count * 15);
  };

  // ── Board ──
  const selectClue = (cat, pts) => {
    const key = `${cat}-${pts}`;
    if (revealed[key]) return;
    const q = QUESTIONS[cat].find((q) => q.points === pts);
    setActiveClue({ ...q, category: cat, key });
    setBuzzedPlayer(null);
    setWager("");
    setDdPlayer(null);
    if (dailyDoubles[key]) {
      setScreen(SCREEN.DAILY_DOUBLE);
    } else {
      setScreen(SCREEN.CLUE);
    }
  };

  // ── Scoring ──
  const awardPoints = (player, pts) => {
    setScores((s) => ({ ...s, [player]: s[player] + pts }));
  };

  const deductPoints = (player, pts) => {
    setScores((s) => ({ ...s, [player]: s[player] - pts }));
  };

  const markRevealed = () => {
    setRevealed((r) => ({ ...r, [activeClue.key]: true }));
    if (revealedCount + 1 >= totalClues) {
      setShowConfetti(true);
      setTimeout(() => setScreen(SCREEN.FINAL), 1200);
    } else {
      setScreen(SCREEN.BOARD);
    }
    setActiveClue(null);
    setBuzzedPlayer(null);
  };

  const sortedPlayers = [...players].sort((a, b) => scores[b] - scores[a]);

  // ── Styles ──
  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;600;700&display=swap');

    :root {
      --gold: #D4A843;
      --gold-bright: #FFD700;
      --blue-deep: #060B2A;
      --blue-board: #0A1045;
      --blue-tile: #1229A0;
      --blue-tile-hover: #1E3FD0;
      --blue-light: #4A6CF7;
      --white: #F0F0F5;
      --red: #E03030;
      --green: #30C060;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      background: var(--blue-deep);
      font-family: 'Outfit', sans-serif;
      color: var(--white);
      overflow-x: hidden;
    }

    @keyframes confettiFall {
      0% { transform: translateY(0) rotate(0deg); opacity: 1; }
      100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
    }

    @keyframes tileAppear {
      0% { transform: scale(0.7) rotateY(90deg); opacity: 0; }
      100% { transform: scale(1) rotateY(0deg); opacity: 1; }
    }

    @keyframes fadeSlideUp {
      0% { transform: translateY(30px); opacity: 0; }
      100% { transform: translateY(0); opacity: 1; }
    }

    @keyframes pulseGlow {
      0%, 100% { box-shadow: 0 0 20px rgba(212,168,67,0.3); }
      50% { box-shadow: 0 0 40px rgba(212,168,67,0.6); }
    }

    @keyframes pickerPulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.08); }
    }

    @keyframes clueReveal {
      0% { transform: scale(0.8); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }

    @keyframes shimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }

    .shimmer-text {
      background: linear-gradient(90deg, var(--gold) 0%, #FFF8DC 25%, var(--gold) 50%, #FFF8DC 75%, var(--gold) 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: shimmer 4s linear infinite;
    }
  `;

  // ── SETUP SCREEN ──
  if (screen === SCREEN.SETUP) {
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #060B2A 0%, #0D1654 50%, #060B2A 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
        <style>{css}</style>
        <div style={{ textAlign: "center", maxWidth: 520, width: "100%" }}>
          <div style={{ marginBottom: 8, fontSize: 14, letterSpacing: 6, color: "var(--gold)", fontWeight: 600, textTransform: "uppercase" }}>Mews Fintech</div>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(48px, 8vw, 80px)", letterSpacing: 4, lineHeight: 1, marginBottom: 8 }} className="shimmer-text">JEOPARDY!</h1>
          <p style={{ color: "#8899CC", fontSize: 14, marginBottom: 40 }}>Payments • Fintech • Mews</p>

          <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "28px 24px", marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: 2, color: "var(--gold)", textTransform: "uppercase", marginBottom: 16 }}>Add Players</div>
            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
              <input
                ref={inputRef}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addPlayer()}
                placeholder="Enter player name..."
                style={{
                  flex: 1, padding: "12px 16px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.15)",
                  background: "rgba(255,255,255,0.06)", color: "white", fontSize: 15, fontFamily: "'Outfit', sans-serif",
                  outline: "none", transition: "border-color 0.2s",
                }}
                onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.15)")}
              />
              <button
                onClick={addPlayer}
                style={{
                  padding: "12px 20px", borderRadius: 10, border: "none", background: "var(--gold)",
                  color: "#000", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "'Outfit', sans-serif",
                  transition: "transform 0.15s, background 0.2s",
                }}
                onMouseEnter={(e) => { e.target.style.transform = "scale(1.05)"; e.target.style.background = "var(--gold-bright)"; }}
                onMouseLeave={(e) => { e.target.style.transform = "scale(1)"; e.target.style.background = "var(--gold)"; }}
              >
                Add
              </button>
            </div>

            {players.length === 0 && (
              <p style={{ color: "#556", fontSize: 13 }}>Add at least one player to start the game</p>
            )}

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
              {players.map((p) => (
                <div
                  key={p}
                  style={{
                    display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", borderRadius: 50,
                    background: "rgba(74,108,247,0.2)", border: "1px solid rgba(74,108,247,0.3)",
                    animation: "fadeSlideUp 0.3s ease-out",
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{p}</span>
                  <span
                    onClick={() => removePlayer(p)}
                    style={{ cursor: "pointer", color: "#E03030AA", fontSize: 16, lineHeight: 1, fontWeight: 700 }}
                  >
                    ×
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={startGame}
            disabled={players.length < 1}
            style={{
              padding: "16px 48px", borderRadius: 12, border: "2px solid var(--gold)",
              background: players.length >= 1 ? "var(--gold)" : "transparent",
              color: players.length >= 1 ? "#000" : "#555",
              fontWeight: 700, fontSize: 18, cursor: players.length >= 1 ? "pointer" : "not-allowed",
              fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 3, transition: "all 0.3s",
            }}
          >
            START GAME
          </button>
        </div>
      </div>
    );
  }

  // ── DAILY DOUBLE WAGER SCREEN ──
  if (screen === SCREEN.DAILY_DOUBLE) {
    const maxWager = Math.max(1000, ...players.map((p) => Math.max(0, scores[p])));
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #060B2A 0%, #0A1045 100%)", display: "flex", flexDirection: "column" }}>
        <style>{css}</style>

        {/* Scorebar */}
        <div style={{ display: "flex", gap: 4, padding: "8px 12px", background: "rgba(0,0,0,0.4)", overflowX: "auto", flexShrink: 0 }}>
          {sortedPlayers.map((p) => (
            <div key={p} style={{
              display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 8,
              background: ddPlayer === p ? "rgba(212,168,67,0.2)" : "rgba(255,255,255,0.05)",
              border: ddPlayer === p ? "1px solid var(--gold)" : "1px solid transparent",
              whiteSpace: "nowrap", fontSize: 13,
            }}>
              <span style={{ fontWeight: 600 }}>{p}</span>
              <span style={{ color: scores[p] >= 0 ? "var(--gold)" : "var(--red)", fontWeight: 700, fontFamily: "'Bebas Neue', sans-serif", fontSize: 16 }}>
                ${scores[p].toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32 }}>
          <div style={{
            fontSize: "clamp(40px, 7vw, 64px)", fontFamily: "'Bebas Neue', sans-serif",
            letterSpacing: 4, marginBottom: 8,
            background: "linear-gradient(90deg, var(--gold) 0%, #FFF8DC 30%, var(--gold) 60%, #FFF8DC 80%, var(--gold) 100%)",
            backgroundSize: "200% auto", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            animation: "shimmer 3s linear infinite",
          }}>
            DAILY DOUBLE!
          </div>
          <div style={{ fontSize: 13, color: "#8899CC", marginBottom: 32, letterSpacing: 2, textTransform: "uppercase" }}>
            {activeClue.category} — ${activeClue.points}
          </div>

          {/* Player selection */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 11, letterSpacing: 2, color: "#667", textTransform: "uppercase", textAlign: "center", marginBottom: 12 }}>Who found the Daily Double?</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
              {players.map((p) => (
                <button
                  key={p}
                  onClick={() => setDdPlayer(p)}
                  style={{
                    padding: "10px 20px", borderRadius: 10,
                    border: ddPlayer === p ? "2px solid var(--gold)" : "1px solid rgba(255,255,255,0.15)",
                    background: ddPlayer === p ? "rgba(212,168,67,0.15)" : "rgba(255,255,255,0.05)",
                    color: "white", fontSize: 14, fontWeight: 600, cursor: "pointer",
                    fontFamily: "'Outfit', sans-serif", transition: "all 0.2s",
                  }}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Wager input */}
          {ddPlayer && (
            <div style={{ animation: "fadeSlideUp 0.3s ease-out", textAlign: "center" }}>
              <div style={{ fontSize: 11, letterSpacing: 2, color: "#667", textTransform: "uppercase", marginBottom: 8 }}>
                Wager (max ${maxWager.toLocaleString()})
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "var(--gold)", fontFamily: "'Bebas Neue', sans-serif", fontSize: 24 }}>$</span>
                <input
                  type="number"
                  value={wager}
                  onChange={(e) => setWager(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && wager && Number(wager) > 0) {
                      setBuzzedPlayer(ddPlayer);
                      setActiveClue((c) => ({ ...c, wager: Math.min(Number(wager), maxWager) }));
                      setScreen(SCREEN.CLUE);
                    }
                  }}
                  placeholder="0"
                  min="0"
                  max={maxWager}
                  style={{
                    width: 140, padding: "12px 16px", borderRadius: 10, border: "2px solid var(--gold)",
                    background: "rgba(255,255,255,0.06)", color: "var(--gold-bright)", fontSize: 24,
                    fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 2, textAlign: "center", outline: "none",
                  }}
                />
              </div>
              <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 12 }}>
                {[500, 1000, maxWager].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setWager(String(preset))}
                    style={{
                      padding: "6px 14px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.15)",
                      background: "rgba(255,255,255,0.05)", color: "#AAB", fontSize: 12, cursor: "pointer",
                      fontFamily: "'Outfit', sans-serif",
                    }}
                  >
                    ${preset === maxWager ? "MAX" : preset.toLocaleString()}
                  </button>
                ))}
              </div>
              <button
                onClick={() => {
                  const w = Math.min(Math.max(Number(wager) || 0, 0), maxWager);
                  setBuzzedPlayer(ddPlayer);
                  setActiveClue((c) => ({ ...c, wager: w || activeClue.points }));
                  setScreen(SCREEN.CLUE);
                }}
                disabled={!wager || Number(wager) <= 0}
                style={{
                  marginTop: 20, padding: "14px 40px", borderRadius: 10, border: "2px solid var(--gold)",
                  background: wager && Number(wager) > 0 ? "var(--gold)" : "transparent",
                  color: wager && Number(wager) > 0 ? "#000" : "#555",
                  fontWeight: 700, fontSize: 16, cursor: wager && Number(wager) > 0 ? "pointer" : "not-allowed",
                  fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 2,
                }}
              >
                LOCK IN WAGER
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── CLUE / ANSWER SCREEN ──
  if (screen === SCREEN.CLUE || screen === SCREEN.ANSWER) {
    const isAnswer = screen === SCREEN.ANSWER;
    const isDD = !!activeClue.wager;
    const clueValue = isDD ? activeClue.wager : activeClue.points;
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #060B2A 0%, #0A1045 100%)", display: "flex", flexDirection: "column" }}>
        <style>{css}</style>

        {/* Scorebar */}
        <div style={{ display: "flex", gap: 4, padding: "8px 12px", background: "rgba(0,0,0,0.4)", overflowX: "auto", flexShrink: 0 }}>
          {sortedPlayers.map((p) => (
            <div key={p} style={{
              display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 8,
              background: buzzedPlayer === p ? "rgba(212,168,67,0.2)" : "rgba(255,255,255,0.05)",
              border: buzzedPlayer === p ? "1px solid var(--gold)" : "1px solid transparent",
              whiteSpace: "nowrap", fontSize: 13,
            }}>
              <span style={{ fontWeight: 600 }}>{p}</span>
              <span style={{ color: scores[p] >= 0 ? "var(--gold)" : "var(--red)", fontWeight: 700, fontFamily: "'Bebas Neue', sans-serif", fontSize: 16 }}>
                ${scores[p].toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        {/* Center clue */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <div style={{ fontSize: 12, letterSpacing: 3, color: "var(--gold)", fontWeight: 600, textTransform: "uppercase" }}>
              {activeClue.category}
            </div>
            {isDD && (
              <span style={{
                padding: "2px 10px", borderRadius: 4, background: "rgba(212,168,67,0.2)",
                border: "1px solid var(--gold)", fontSize: 10, letterSpacing: 2, color: "var(--gold-bright)",
                fontWeight: 700, textTransform: "uppercase",
              }}>
                Daily Double
              </span>
            )}
          </div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, color: "var(--gold-bright)", marginBottom: 32 }}>
            {isDD ? `Wager: $${clueValue.toLocaleString()}` : `$${activeClue.points}`}
          </div>

          <div style={{
            maxWidth: 720, width: "100%", padding: "40px 36px", borderRadius: 16,
            background: isAnswer ? "rgba(48,192,96,0.08)" : isDD ? "rgba(160,100,18,0.2)" : "rgba(18,41,160,0.4)",
            border: isAnswer ? "1px solid rgba(48,192,96,0.3)" : isDD ? "1px solid rgba(212,168,67,0.3)" : "1px solid rgba(74,108,247,0.3)",
            textAlign: "center", animation: "clueReveal 0.4s ease-out",
          }}>
            <div style={{ fontSize: 12, letterSpacing: 2, color: isAnswer ? "var(--green)" : "#8899CC", textTransform: "uppercase", marginBottom: 12, fontWeight: 600 }}>
              {isAnswer ? "Answer" : "Clue"}
            </div>
            <p style={{ fontSize: "clamp(18px, 3vw, 24px)", lineHeight: 1.5, fontWeight: 300, color: "var(--white)" }}>
              {isAnswer ? activeClue.answer : activeClue.clue}
            </p>
          </div>

          {/* Player buttons — only DD player for Daily Doubles, all players otherwise */}
          {!isAnswer && (
            <div style={{ marginTop: 32 }}>
              <div style={{ fontSize: 11, letterSpacing: 2, color: "#667", textTransform: "uppercase", textAlign: "center", marginBottom: 12 }}>
                {isDD ? `${ddPlayer} must answer` : "Who buzzed in?"}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
                {(isDD ? [ddPlayer] : players).map((p) => (
                  <button
                    key={p}
                    onClick={() => setBuzzedPlayer(p)}
                    style={{
                      padding: "10px 20px", borderRadius: 10,
                      border: buzzedPlayer === p ? "2px solid var(--gold)" : "1px solid rgba(255,255,255,0.15)",
                      background: buzzedPlayer === p ? "rgba(212,168,67,0.15)" : "rgba(255,255,255,0.05)",
                      color: "white", fontSize: 14, fontWeight: 600, cursor: "pointer",
                      fontFamily: "'Outfit', sans-serif", transition: "all 0.2s",
                    }}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap", justifyContent: "center" }}>
            {!isAnswer && buzzedPlayer && (
              <>
                <button
                  onClick={() => { awardPoints(buzzedPlayer, clueValue); setScreen(SCREEN.ANSWER); }}
                  style={{
                    padding: "12px 28px", borderRadius: 10, border: "none", background: "var(--green)",
                    color: "#fff", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "'Outfit', sans-serif",
                  }}
                >
                  ✓ Correct (+${clueValue.toLocaleString()})
                </button>
                <button
                  onClick={() => {
                    deductPoints(buzzedPlayer, clueValue);
                    if (isDD) {
                      setScreen(SCREEN.ANSWER);
                    } else {
                      setBuzzedPlayer(null);
                    }
                  }}
                  style={{
                    padding: "12px 28px", borderRadius: 10, border: "none", background: "var(--red)",
                    color: "#fff", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "'Outfit', sans-serif",
                  }}
                >
                  ✗ Incorrect (−${clueValue.toLocaleString()})
                </button>
              </>
            )}
            {!isAnswer && (
              <button
                onClick={() => setScreen(SCREEN.ANSWER)}
                style={{
                  padding: "12px 28px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.2)",
                  background: "rgba(255,255,255,0.06)", color: "white", fontWeight: 600, fontSize: 15,
                  cursor: "pointer", fontFamily: "'Outfit', sans-serif",
                }}
              >
                Reveal Answer
              </button>
            )}
            {isAnswer && (
              <button
                onClick={markRevealed}
                style={{
                  padding: "14px 36px", borderRadius: 10, border: "2px solid var(--gold)",
                  background: "var(--gold)", color: "#000", fontWeight: 700, fontSize: 16,
                  cursor: "pointer", fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 2,
                }}
              >
                BACK TO BOARD
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── FINAL SCREEN ──
  if (screen === SCREEN.FINAL) {
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #060B2A 0%, #0D1654 50%, #060B2A 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }}>
        <style>{css}</style>
        <Confetti active={showConfetti} />
        <div style={{ textAlign: "center", maxWidth: 600 }}>
          <div style={{ fontSize: 13, letterSpacing: 4, color: "var(--gold)", marginBottom: 8, fontWeight: 600 }}>GAME OVER</div>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(40px, 7vw, 72px)", letterSpacing: 3, marginBottom: 40 }} className="shimmer-text">
            FINAL SCORES
          </h1>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 40 }}>
            {sortedPlayers.map((p, i) => (
              <div
                key={p}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "16px 24px", borderRadius: 12,
                  background: i === 0 ? "rgba(212,168,67,0.15)" : "rgba(255,255,255,0.04)",
                  border: i === 0 ? "2px solid var(--gold)" : "1px solid rgba(255,255,255,0.08)",
                  animation: `fadeSlideUp 0.5s ease-out ${i * 0.1}s both`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{
                    width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                    background: i === 0 ? "var(--gold)" : i === 1 ? "#9CA3AF" : i === 2 ? "#B87333" : "rgba(255,255,255,0.1)",
                    color: i < 3 ? "#000" : "#999", fontWeight: 700, fontSize: 14,
                  }}>
                    {i + 1}
                  </span>
                  <span style={{ fontSize: 18, fontWeight: i === 0 ? 700 : 400 }}>{p}</span>
                  {i === 0 && <span style={{ fontSize: 20 }}>👑</span>}
                </div>
                <span style={{
                  fontFamily: "'Bebas Neue', sans-serif", fontSize: 28,
                  color: scores[p] >= 0 ? "var(--gold-bright)" : "var(--red)",
                }}>
                  ${scores[p].toLocaleString()}
                </span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button
              onClick={() => {
                setRevealed({});
                setScores(Object.fromEntries(players.map((p) => [p, 0])));
                setShowConfetti(false);
                setBoardAnim(false);
                // Regenerate Daily Doubles
                const candidates = [];
                CATEGORIES.forEach((cat) => {
                  POINTS.filter((p) => p >= 400).forEach((pts) => {
                    candidates.push(`${cat}-${pts}`);
                  });
                });
                const shuffled = candidates.sort(() => Math.random() - 0.5);
                const ddObj = {};
                shuffled.slice(0, 2).forEach((k) => { ddObj[k] = true; });
                setDailyDoubles(ddObj);
                setScreen(SCREEN.BOARD);
              }}
              style={{
                padding: "14px 40px", borderRadius: 12, border: "2px solid var(--gold)",
                background: "transparent", color: "var(--gold)", fontWeight: 700, fontSize: 16,
                cursor: "pointer", fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 2,
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => { e.target.style.background = "var(--gold)"; e.target.style.color = "#000"; }}
              onMouseLeave={(e) => { e.target.style.background = "transparent"; e.target.style.color = "var(--gold)"; }}
            >
              PLAY AGAIN (SAME PLAYERS)
            </button>
            <button
              onClick={() => {
                setRevealed({});
                setPlayers([]);
                setScores({});
                setShowConfetti(false);
                setBoardAnim(false);
                setDailyDoubles({});
                setScreen(SCREEN.SETUP);
              }}
              style={{
                padding: "14px 40px", borderRadius: 12, border: "2px solid var(--blue-light)",
                background: "transparent", color: "var(--blue-light)", fontWeight: 700, fontSize: 16,
                cursor: "pointer", fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 2,
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => { e.target.style.background = "var(--blue-light)"; e.target.style.color = "#000"; }}
              onMouseLeave={(e) => { e.target.style.background = "transparent"; e.target.style.color = "var(--blue-light)"; }}
            >
              NEW GAME (NEW PLAYERS)
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── BOARD SCREEN ──
  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #060B2A 0%, #0A1045 100%)", display: "flex", flexDirection: "column" }}>
      <style>{css}</style>

      {/* Header */}
      <div style={{ textAlign: "center", padding: "12px 16px 4px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: 3 }} className="shimmer-text">JEOPARDY!</h1>
        <button
          onClick={spinRandomPlayer}
          disabled={isSpinning}
          style={{
            padding: "6px 14px", borderRadius: 8, border: "1px solid rgba(212,168,67,0.4)",
            background: isSpinning ? "rgba(212,168,67,0.15)" : "rgba(212,168,67,0.08)",
            color: "var(--gold)", fontSize: 12, fontWeight: 600, cursor: isSpinning ? "wait" : "pointer",
            fontFamily: "'Outfit', sans-serif", letterSpacing: 1, transition: "all 0.2s",
            display: "flex", alignItems: "center", gap: 6,
          }}
          onMouseEnter={(e) => { if (!isSpinning) e.target.style.background = "rgba(212,168,67,0.2)"; }}
          onMouseLeave={(e) => { if (!isSpinning) e.target.style.background = "rgba(212,168,67,0.08)"; }}
        >
          🎲 Random Pick
        </button>
      </div>

      {/* Random picker result */}
      {randomPick && (
        <div style={{ textAlign: "center", padding: "2px 0 4px" }}>
          <span style={{
            display: "inline-block", padding: "6px 20px", borderRadius: 8,
            background: isSpinning ? "rgba(74,108,247,0.15)" : "rgba(212,168,67,0.15)",
            border: isSpinning ? "1px solid rgba(74,108,247,0.3)" : "2px solid var(--gold)",
            fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, letterSpacing: 2,
            color: isSpinning ? "var(--blue-light)" : "var(--gold-bright)",
            animation: isSpinning ? "none" : "pickerPulse 0.6s ease-out",
            transition: "all 0.15s",
          }}>
            {isSpinning ? randomPick : `${randomPick} goes first!`}
          </span>
          {!isSpinning && (
            <span
              onClick={() => setRandomPick(null)}
              style={{ marginLeft: 8, cursor: "pointer", color: "#556", fontSize: 14 }}
            >
              ✕
            </span>
          )}
        </div>
      )}

      {/* Score bar */}
      <div style={{ display: "flex", gap: 4, padding: "4px 12px 8px", justifyContent: "center", flexWrap: "wrap", flexShrink: 0 }}>
        {sortedPlayers.map((p) => (
          <div key={p} style={{
            display: "flex", alignItems: "center", gap: 6, padding: "5px 12px", borderRadius: 8,
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
            fontSize: 13,
          }}>
            <span style={{ fontWeight: 600 }}>{p}</span>
            <span style={{ color: scores[p] >= 0 ? "var(--gold)" : "var(--red)", fontWeight: 700, fontFamily: "'Bebas Neue', sans-serif", fontSize: 16 }}>
              ${scores[p].toLocaleString()}
            </span>
          </div>
        ))}
      </div>

      {/* Board */}
      <div style={{ flex: 1, padding: "0 12px 12px", display: "flex", flexDirection: "column", minHeight: 0 }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: `repeat(${CATEGORIES.length}, 1fr)`,
          gridTemplateRows: `auto repeat(${POINTS.length}, 1fr)`,
          gap: 4, flex: 1,
        }}>
          {/* Category headers */}
          {CATEGORIES.map((cat) => (
            <div
              key={cat}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                padding: "10px 6px", textAlign: "center",
                background: "rgba(212,168,67,0.1)", borderRadius: 8,
                borderBottom: "2px solid var(--gold)",
              }}
            >
              <span style={{
                fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(11px, 1.4vw, 16px)",
                letterSpacing: 1, color: "var(--gold)", lineHeight: 1.2,
              }}>
                {cat}
              </span>
            </div>
          ))}

          {/* Tiles */}
          {POINTS.map((pts, rowIdx) =>
            CATEGORIES.map((cat, colIdx) => {
              const key = `${cat}-${pts}`;
              const done = revealed[key];
              const delay = (rowIdx * CATEGORIES.length + colIdx) * 0.04;
              return (
                <button
                  key={key}
                  onClick={() => !done && selectClue(cat, pts)}
                  disabled={done}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "center",
                    borderRadius: 8, border: "none",
                    background: done
                      ? "rgba(255,255,255,0.02)"
                      : "linear-gradient(145deg, #1229A0 0%, #0E1F80 100%)",
                    cursor: done ? "default" : "pointer",
                    transition: "transform 0.15s, box-shadow 0.2s",
                    opacity: boardAnim ? 1 : 0,
                    animation: boardAnim ? `tileAppear 0.4s ease-out ${delay}s both` : "none",
                    boxShadow: done ? "none" : "0 2px 8px rgba(0,0,0,0.3)",
                  }}
                  onMouseEnter={(e) => {
                    if (!done) {
                      e.currentTarget.style.transform = "scale(1.05)";
                      e.currentTarget.style.boxShadow = "0 4px 20px rgba(74,108,247,0.4)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = done ? "none" : "0 2px 8px rgba(0,0,0,0.3)";
                  }}
                >
                  {!done && (
                    <span style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: "clamp(20px, 3vw, 36px)",
                      color: "var(--gold-bright)",
                      textShadow: "0 2px 8px rgba(212,168,67,0.4)",
                    }}>
                      ${pts}
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Progress */}
      <div style={{ padding: "6px 16px 10px", textAlign: "center" }}>
        <div style={{ height: 3, borderRadius: 2, background: "rgba(255,255,255,0.06)", maxWidth: 300, margin: "0 auto" }}>
          <div style={{
            height: "100%", borderRadius: 2, background: "var(--gold)",
            width: `${(revealedCount / totalClues) * 100}%`,
            transition: "width 0.5s ease-out",
          }} />
        </div>
        <div style={{ fontSize: 11, color: "#556", marginTop: 4 }}>{revealedCount}/{totalClues} clues revealed</div>
      </div>

      {/* End Game Early */}
      {revealedCount > 0 && (
        <div style={{ textAlign: "center", paddingBottom: 12 }}>
          <button
            onClick={() => { setShowConfetti(true); setScreen(SCREEN.FINAL); }}
            style={{
              padding: "6px 16px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.1)",
              background: "transparent", color: "#667", fontSize: 12, cursor: "pointer",
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            End Game Early
          </button>
        </div>
      )}
    </div>
  );
}
