import React, { useMemo, useState } from "react";
import { Trophy, RotateCcw, Users, PlayCircle, Sparkles, BookOpen, BarChart3, Target } from "lucide-react";

const allCards = [
  { lesson: 1, front: "flumen, flumina", back: "rivier" },
  { lesson: 1, front: "rex, reges", back: "koning" },
  { lesson: 1, front: "servus", back: "slaaf" },
  { lesson: 1, front: "vocare", back: "roepen / noemen" },
  { lesson: 1, front: "venire", back: "komen" },
  { lesson: 1, front: "infans, infantes", back: "baby" },
  { lesson: 1, front: "audire", back: "horen" },
  { lesson: 1, front: "corbis, corbes", back: "mandje" },
  { lesson: 1, front: "videre", back: "zien" },
  { lesson: 1, front: "puer, pueri", back: "jongen" },
  { lesson: 1, front: "iacere", back: "liggen" },
  { lesson: 1, front: "clamare", back: "schreeuwen" },
  { lesson: 1, front: "et", back: "en / ook" },
  { lesson: 1, front: "lacrimare", back: "huilen" },
  { lesson: 1, front: "necare", back: "doden" },
  { lesson: 1, front: "iubere", back: "bevelen" },
  { lesson: 1, front: "timere", back: "vrezen, bang zijn voor" },
  { lesson: 1, front: "ideo", back: "daarom" },
  { lesson: 1, front: "mandatum", back: "opdracht" },
  { lesson: 1, front: "non", back: "niet" },
  { lesson: 1, front: "recusare", back: "weigeren" },
  { lesson: 1, front: "tamen", back: "toch" },
  { lesson: 1, front: "tollere", back: "optillen" },
  { lesson: 1, front: "ad + acc", back: "naar / tot / bij" },
  { lesson: 1, front: "portare", back: "dragen" },
  { lesson: 1, front: "in + acc", back: "in / naar" },
  { lesson: 1, front: "imponere in", back: "plaatsen in" },
  { lesson: 1, front: "ponere", back: "plaatsen" },
  { lesson: 1, front: "natare", back: "drijven" },
  { lesson: 1, front: "locus", back: "plaats" },
  { lesson: 1, front: "ubi", back: "waar" },
  { lesson: 1, front: "aqua", back: "water" },
  { lesson: 1, front: "inter + acc", back: "tussen / tijdens" },
  { lesson: 1, front: "arbor, arbores", back: "boom" },
  { lesson: 1, front: "fluere", back: "stromen" },
  { lesson: 1, front: "ibi", back: "daar" },
  { lesson: 1, front: "haerere", back: "blijven steken" },

  { lesson: 2, front: "pastor, pastores", back: "herder" },
  { lesson: 2, front: "esse", back: "zijn" },
  { lesson: 2, front: "grex, greges", back: "kudde" },
  { lesson: 2, front: "custodire", back: "bewaken" },
  { lesson: 2, front: "subito", back: "plotseling" },
  { lesson: 2, front: "infans, infantes", back: "baby" },
  { lesson: 2, front: "accedere", back: "gaan naar / naderen" },
  { lesson: 2, front: "haud", back: "helemaal niet" },
  { lesson: 2, front: "ubera", back: "tepels" },
  { lesson: 2, front: "praebere", back: "aanbieden" },
  { lesson: 2, front: "sic", back: "zo" },
  { lesson: 2, front: "bibere", back: "drinken" },
  { lesson: 2, front: "cogitare", back: "nadenken" },
  { lesson: 2, front: "deus", back: "god" },
  { lesson: 2, front: "protegere", back: "beschermen" },
  { lesson: 2, front: "nam", back: "want" },
  { lesson: 2, front: "submergere", back: "laten verdrinken" },
  { lesson: 2, front: "nocere + dat", back: "kwaad doen aan" },
  { lesson: 2, front: "domum", back: "naar huis" },
  { lesson: 2, front: "uxor, uxores", back: "echtgenote" },
  { lesson: 2, front: "tradere", back: "overhandigen" },
  { lesson: 2, front: "dicere", back: "zeggen" },
  { lesson: 2, front: "favere + dat", back: "steun geven aan" },
  { lesson: 2, front: "filius", back: "zoon" },
  { lesson: 2, front: "femina", back: "vrouw" },
  { lesson: 2, front: "ridere", back: "lachen" },
  { lesson: 2, front: "nomen, nomina", back: "naam" },
  { lesson: 2, front: "dare", back: "geven" },
  { lesson: 2, front: "alter ... alter", back: "de een ... de ander" },
  { lesson: 2, front: "mater, matres", back: "moeder" },
  { lesson: 2, front: "sicut", back: "zoals" },
  { lesson: 2, front: "pater, patres", back: "vader" },

  { lesson: 3, front: "amicus", back: "vriend" },
  { lesson: 3, front: "de + abl", back: "van / over" },
  { lesson: 3, front: "mons, montes", back: "berg / heuvel" },
  { lesson: 3, front: "descendere", back: "afdalen" },
  { lesson: 3, front: "cum + abl", back: "met" },
  { lesson: 3, front: "frater, fratres", back: "broer" },
  { lesson: 3, front: "convenire", back: "samenkomen" },
  { lesson: 3, front: "populus", back: "volk" },
  { lesson: 3, front: "omnes", back: "allen" },
  { lesson: 3, front: "tacere", back: "zwijgen" },
  { lesson: 3, front: "aspicere, aspicio", back: "aankijken" },
  { lesson: 3, front: "quoque", back: "ook" },
  { lesson: 3, front: "tandem", back: "eindelijk" },
  { lesson: 3, front: "et ... et", back: "zowel ... als" },
  { lesson: 3, front: "dividere", back: "verdelen" },
  { lesson: 3, front: "urbs, urbes", back: "stad" },
  { lesson: 3, front: "aedificare", back: "bouwen" },
  { lesson: 3, front: "primum", back: "eerst" },
  { lesson: 3, front: "in + abl", back: "in / op" },
  { lesson: 3, front: "vir, viri", back: "man" },
  { lesson: 3, front: "saxum", back: "rots / rotsblok" },
  { lesson: 3, front: "murus", back: "muur" },
  { lesson: 3, front: "truncus", back: "boomstam" },
  { lesson: 3, front: "casa", back: "hut" },
  { lesson: 3, front: "facere, facio", back: "doen / maken" },
  { lesson: 3, front: "dum", back: "terwijl / zolang als" },
  { lesson: 3, front: "arundo, arundines", back: "riet" },
  { lesson: 3, front: "colligere", back: "verzamelen" },
  { lesson: 3, front: "tectum", back: "dak" },
  { lesson: 3, front: "placere + dat", back: "bevallen" },
  { lesson: 3, front: "cur", back: "waarom" },
  { lesson: 3, front: "licet + dat", back: "het is toegestaan aan" },
  { lesson: 3, front: "vesperi", back: "'s avonds" },
  { lesson: 3, front: "revenire", back: "terugkomen" },
  { lesson: 3, front: "partim", back: "voor een deel / deels" },
  { lesson: 3, front: "iam", back: "al / reeds" },
  { lesson: 3, front: "stare", back: "staan" },
  { lesson: 3, front: "illudere + dat", back: "belachelijk maken" },
  { lesson: 3, front: "facile est", back: "het is makkelijk" },
  { lesson: 3, front: "hostis, hostes", back: "vijand" },
  { lesson: 3, front: "intrare", back: "binnenkomen" },
  { lesson: 3, front: "transilire", back: "springen over" },
  { lesson: 3, front: "qui", back: "iemand die" },
  { lesson: 3, front: "civis, cives", back: "burger" },
  { lesson: 3, front: "sed", back: "maar" },
  { lesson: 3, front: "gladius", back: "zwaard" },

  { lesson: 4, front: "Roma", back: "Rome" },
  { lesson: 4, front: "periculum", back: "gevaar" },
  { lesson: 4, front: "Gallus", back: "Galliër" },
  { lesson: 4, front: "arx, arces", back: "burcht" },
  { lesson: 4, front: "petere", back: "aanvallen" },
  { lesson: 4, front: "Romanus", back: "Romein" },
  { lesson: 4, front: "turba", back: "menigte" },
  { lesson: 4, front: "puella", back: "meisje" },
  { lesson: 4, front: "miles, milites", back: "soldaat" },
  { lesson: 4, front: "si", back: "als / indien" },
  { lesson: 4, front: "temptare", back: "proberen" },
  { lesson: 4, front: "semper", back: "altijd" },
  { lesson: 4, front: "retinere", back: "tegenhouden" },
  { lesson: 4, front: "facile est", back: "het is makkelijk" },
  { lesson: 4, front: "fastigium", back: "(berg)top" },
  { lesson: 4, front: "melius est", back: "het is beter" },
  { lesson: 4, front: "nox, noctes", back: "nacht" },
  { lesson: 4, front: "ascendere", back: "beklimmen" },
  { lesson: 4, front: "dormire", back: "slapen" },
  { lesson: 4, front: "omnes", back: "allen" },
  { lesson: 4, front: "vigilare", back: "wakker zijn / waken" },
  { lesson: 4, front: "pars, partes", back: "deel" },
  { lesson: 4, front: "custos, custodes", back: "bewaker" },
  { lesson: 4, front: "silentium", back: "stilte" },
  { lesson: 4, front: "canis, canes", back: "hond" },
  { lesson: 4, front: "sentire", back: "opmerken" },
  { lesson: 4, front: "ecquis", back: "wie iemand?" },
  { lesson: 4, front: "ecce", back: "kijk" },
  { lesson: 4, front: "anser, anseres", back: "gans" },
  { lesson: 4, front: "clangor, -ores", back: "gesnater / geklapwiek" },
  { lesson: 4, front: "excitare", back: "wakker maken" },
  { lesson: 4, front: "arma", back: "wapens" },
  { lesson: 4, front: "statim", back: "meteen" },
  { lesson: 4, front: "depulsare", back: "wegstoten" },
  { lesson: 4, front: "cadere", back: "vallen" },
  { lesson: 4, front: "post + acc", back: "achter / na" },
  { lesson: 4, front: "alius", back: "een ander" },
  { lesson: 4, front: "auxilium", back: "hulp" },
  { lesson: 4, front: "servare", back: "redden" },
];

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function getWinner(score1, score2) {
  if (score1 > score2) return "Speler 1 wint!";
  if (score2 > score1) return "Speler 2 wint!";
  return "Gelijkspel!";
}

function buttonStyle(background, color = "white") {
  return {
    background,
    color,
    border: background === "#ffffff" ? "1px solid #cbd5e1" : "none",
    borderRadius: "14px",
    padding: "14px 20px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    width: "100%",
  };
}

function cardStyle(extra = {}) {
  return {
    background: "white",
    borderRadius: "24px",
    padding: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    ...extra,
  };
}

function normalize(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "");
}

export default function App() {
  const [screen, setScreen] = useState("home");
  const [mode, setMode] = useState("solo");
  const [cards, setCards] = useState(shuffle(allCards));
  const [index, setIndex] = useState(0);
  const [showBack, setShowBack] = useState(false);
  const [player, setPlayer] = useState(1);
  const [score1, setScore1] = useState(0);
  const [score2, setScore2] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [wrongCards, setWrongCards] = useState([]);
  const [repeatWrongOnly, setRepeatWrongOnly] = useState(false);
  const [stats, setStats] = useState({
    player1Correct: 0,
    player1Wrong: 0,
    player2Correct: 0,
    player2Wrong: 0,
    soloCorrect: 0,
    soloWrong: 0,
  });

  const current = cards[index];
  const totalCards = cards.length;
  const progress = totalCards ? ((index + 1) / totalCards) * 100 : 0;
  const isLastCard = index === totalCards - 1;

  const startGame = (selectedMode = mode, wrongOnly = false) => {
    const source = wrongOnly && wrongCards.length > 0 ? wrongCards : allCards;
    setMode(selectedMode);
    setCards(shuffle(source));
    setIndex(0);
    setShowBack(false);
    setPlayer(1);
    setScore1(0);
    setScore2(0);
    setAnswer("");
    setFeedback("");
    setRepeatWrongOnly(wrongOnly);
    if (!wrongOnly) setWrongCards([]);
    setStats({
      player1Correct: 0,
      player1Wrong: 0,
      player2Correct: 0,
      player2Wrong: 0,
      soloCorrect: 0,
      soloWrong: 0,
    });
    setScreen("game");
  };

  const nextTurn = () => {
    setShowBack(false);
    setAnswer("");
    if (isLastCard) {
      setScreen("winner");
      return;
    }
    setIndex((prev) => prev + 1);
    if (mode === "duo") {
      setPlayer((prev) => (prev === 1 ? 2 : 1));
    }
  };

  const addWrongCard = () => {
    setWrongCards((prev) => {
      const exists = prev.some((card) => card.front === current.front && card.back === current.back);
      if (exists) return prev;
      return [...prev, current];
    });
  };

  const correct = () => {
    if (mode === "duo") {
      if (player === 1) {
        setScore1((s) => s + 1);
        setStats((prev) => ({ ...prev, player1Correct: prev.player1Correct + 1 }));
      } else {
        setScore2((s) => s + 1);
        setStats((prev) => ({ ...prev, player2Correct: prev.player2Correct + 1 }));
      }
    } else {
      setStats((prev) => ({ ...prev, soloCorrect: prev.soloCorrect + 1 }));
    }
    nextTurn();
  };

  const wrong = () => {
    addWrongCard();
    if (mode === "duo") {
      if (player === 1) {
        setStats((prev) => ({ ...prev, player1Wrong: prev.player1Wrong + 1 }));
      } else {
        setStats((prev) => ({ ...prev, player2Wrong: prev.player2Wrong + 1 }));
      }
    } else {
      setStats((prev) => ({ ...prev, soloWrong: prev.soloWrong + 1 }));
    }
    nextTurn();
  };

  const checkAnswer = () => {
    const correctAnswer = normalize(current.back);
    const userAnswer = normalize(answer);

    if (!userAnswer) {
      setFeedback("Typ eerst een antwoord.");
      return;
    }

    const pieces = correctAnswer.split(" / ").map((p) => normalize(p));

    const isCorrect =
      pieces.includes(userAnswer) ||
      correctAnswer.includes(userAnswer) ||
      userAnswer.includes(correctAnswer);

    if (isCorrect) {
      setFeedback("✅ Goed!");
      setTimeout(() => {
        setFeedback("");
        correct();
      }, 600);
    } else {
      setFeedback(`❌ Fout. Antwoord: ${current.back}`);
      setTimeout(() => {
        setFeedback("");
        wrong();
      }, 1200);
    }
  };

  const winnerText = useMemo(() => getWinner(score1, score2), [score1, score2]);

  const totalCorrect =
    stats.player1Correct + stats.player2Correct + stats.soloCorrect;
  const totalWrong =
    stats.player1Wrong + stats.player2Wrong + stats.soloWrong;
  const accuracy =
    totalCorrect + totalWrong === 0
      ? 0
      : Math.round((totalCorrect / (totalCorrect + totalWrong)) * 100);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e2e8f0, #ffffff, #cbd5e1)",
        color: "#0f172a",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "16px" }}>
        {screen === "home" && (
          <div>
            <div
              style={{
                ...cardStyle(),
                background: "#0f172a",
                color: "white",
                padding: "28px",
                marginBottom: "20px",
              }}
            >
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "16px" }}>
                <span style={{ background: "rgba(255,255,255,0.2)", padding: "8px 14px", borderRadius: "999px" }}>
                  SPQR Latijn
                </span>
                <span style={{ background: "rgba(255,255,255,0.2)", padding: "8px 14px", borderRadius: "999px" }}>
                  mobiel vriendelijk
                </span>
              </div>

              <h1 style={{ fontSize: "clamp(32px, 8vw, 56px)", margin: 0 }}>Latijn Duel</h1>
              <p style={{ fontSize: "18px", lineHeight: 1.6, maxWidth: "700px" }}>
                Oefen woordjes alleen of met twee spelers. Foute woorden kun je daarna
                apart opnieuw trainen.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: "12px",
                  marginTop: "18px",
                }}
              >
                <button onClick={() => startGame("solo")} style={buttonStyle("#2563eb")}>
                  <PlayCircle size={18} style={{ verticalAlign: "middle", marginRight: "8px" }} />
                  Start oefenmodus
                </button>

                <button onClick={() => startGame("duo")} style={buttonStyle("#16a34a")}>
                  <Users size={18} style={{ verticalAlign: "middle", marginRight: "8px" }} />
                  Start 2 spelers
                </button>

                <button
                  onClick={() => startGame("solo", true)}
                  disabled={wrongCards.length === 0}
                  style={{
                    ...buttonStyle(wrongCards.length === 0 ? "#94a3b8" : "#f59e0b"),
                    opacity: wrongCards.length === 0 ? 0.7 : 1,
                  }}
                >
                  <Target size={18} style={{ verticalAlign: "middle", marginRight: "8px" }} />
                  Herhaal moeilijke woorden ({wrongCards.length})
                </button>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "16px",
              }}
            >
              <div style={cardStyle()}>
                <BookOpen size={32} />
                <h2>Oefenmodus</h2>
                <p>Train alleen, typ je antwoord en krijg meteen feedback.</p>
              </div>

              <div style={cardStyle()}>
                <Target size={32} />
                <h2>Moeilijke woorden</h2>
                <p>Foute antwoorden worden onthouden voor een extra ronde.</p>
              </div>

              <div style={cardStyle()}>
                <BarChart3 size={32} />
                <h2>Statistieken</h2>
                <p>Bekijk goed, fout en nauwkeurigheid per ronde.</p>
              </div>

              <div style={cardStyle()}>
                <Sparkles size={32} />
                <h2>Mobiel</h2>
                <p>Knoppen en vakken zijn groter gemaakt voor telefoon en tablet.</p>
              </div>
            </div>
          </div>
        )}

        {screen === "game" && current && (
          <div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "16px",
                marginBottom: "16px",
              }}
            >
              <div style={cardStyle()}>
                <p style={{ margin: 0, color: "#64748b" }}>
                  {mode === "duo" ? "Huidige beurt" : "Oefenmodus"}
                </p>
                <h2 style={{ marginTop: "8px" }}>
                  {mode === "duo" ? `Speler ${player}` : "1 speler"}
                </h2>
                <p>
                  Kaart {index + 1} / {totalCards}
                  {repeatWrongOnly ? " · moeilijke woorden" : ""}
                </p>

                <div
                  style={{
                    height: "14px",
                    background: "#e2e8f0",
                    borderRadius: "999px",
                    overflow: "hidden",
                    marginTop: "14px",
                  }}
                >
                  <div
                    style={{
                      width: `${progress}%`,
                      height: "100%",
                      background: "#2563eb",
                    }}
                  />
                </div>
              </div>

              <div style={cardStyle()}>
                {mode === "duo" ? (
                  <>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", fontWeight: "700" }}>
                      <span>Speler 1</span>
                      <span>{score1}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "700" }}>
                      <span>Speler 2</span>
                      <span>{score2}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", fontWeight: "700" }}>
                      <span>Goed</span>
                      <span>{stats.soloCorrect}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "700" }}>
                      <span>Fout</span>
                      <span>{stats.soloWrong}</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div
              onClick={() => setShowBack((s) => !s)}
              style={{
                ...cardStyle({
                  minHeight: "280px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  cursor: "pointer",
                  marginBottom: "16px",
                  border: "2px solid #cbd5e1",
                }),
              }}
            >
              <div
                style={{
                  marginBottom: "24px",
                  background: "#e2e8f0",
                  padding: "8px 14px",
                  borderRadius: "999px",
                  fontWeight: "700",
                  fontSize: "14px",
                }}
              >
                Klik om om te draaien
              </div>

              <div style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: "700" }}>
                {showBack ? current.back : current.front}
              </div>

              <p style={{ color: "#64748b", marginTop: "20px" }}>
                {showBack ? "Betekenis" : "Latijns woord"}
              </p>
            </div>

            <div style={{ ...cardStyle(), marginBottom: "16px" }}>
              <h3 style={{ marginTop: 0 }}>Typ je antwoord</h3>
              <input
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") checkAnswer();
                }}
                placeholder="Typ hier de Nederlandse betekenis"
                style={{
                  width: "100%",
                  padding: "16px",
                  fontSize: "16px",
                  borderRadius: "12px",
                  border: "1px solid #cbd5e1",
                  marginBottom: "12px",
                  boxSizing: "border-box",
                }}
              />

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                  gap: "12px",
                }}
              >
                <button onClick={checkAnswer} style={buttonStyle("#2563eb")}>
                  Check antwoord
                </button>

                <button onClick={() => setShowBack(true)} style={buttonStyle("#475569")}>
                  Toon antwoord
                </button>
              </div>

              {feedback && (
                <p style={{ marginTop: "14px", fontWeight: "700", fontSize: "18px" }}>
                  {feedback}
                </p>
              )}
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                gap: "12px",
                marginBottom: "16px",
              }}
            >
              <button onClick={() => setShowBack((s) => !s)} style={buttonStyle("#475569")}>
                Draai kaart
              </button>
              <button onClick={correct} style={buttonStyle("#16a34a")}>
                Handmatig goed
              </button>
              <button onClick={wrong} style={buttonStyle("#ffffff", "#0f172a")}>
                Handmatig fout
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
              <button onClick={() => startGame(mode)} style={buttonStyle("#ffffff", "#0f172a")}>
                <RotateCcw size={16} style={{ verticalAlign: "middle", marginRight: "8px" }} />
                Opnieuw beginnen
              </button>

              <button onClick={() => setScreen("home")} style={buttonStyle("#e2e8f0", "#0f172a")}>
                Terug naar start
              </button>
            </div>
          </div>
        )}

        {screen === "winner" && (
          <div>
            <div style={{ ...cardStyle(), textAlign: "center", padding: "28px" }}>
              <Trophy size={56} style={{ marginBottom: "16px" }} />
              <h1>{mode === "duo" ? winnerText : "Oefenronde klaar!"}</h1>

              {mode === "duo" ? (
                <p>Eindscore: speler 1 = {score1} · speler 2 = {score2}</p>
              ) : (
                <p>
                  Goed: {stats.soloCorrect} · Fout: {stats.soloWrong} · Nauwkeurigheid: {accuracy}%
                </p>
              )}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "16px",
                  maxWidth: "800px",
                  margin: "24px auto",
                }}
              >
                {mode === "duo" ? (
                  <>
                    <div style={cardStyle()}>
                      <p style={{ color: "#64748b" }}>Speler 1</p>
                      <p style={{ fontSize: "36px", fontWeight: "700", margin: 0 }}>{score1}</p>
                      <p style={{ marginBottom: 0 }}>Goed: {stats.player1Correct} · Fout: {stats.player1Wrong}</p>
                    </div>

                    <div style={cardStyle()}>
                      <p style={{ color: "#64748b" }}>Speler 2</p>
                      <p style={{ fontSize: "36px", fontWeight: "700", margin: 0 }}>{score2}</p>
                      <p style={{ marginBottom: 0 }}>Goed: {stats.player2Correct} · Fout: {stats.player2Wrong}</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div style={cardStyle()}>
                      <p style={{ color: "#64748b" }}>Goed</p>
                      <p style={{ fontSize: "36px", fontWeight: "700", margin: 0 }}>{stats.soloCorrect}</p>
                    </div>

                    <div style={cardStyle()}>
                      <p style={{ color: "#64748b" }}>Fout</p>
                      <p style={{ fontSize: "36px", fontWeight: "700", margin: 0 }}>{stats.soloWrong}</p>
                    </div>

                    <div style={cardStyle()}>
                      <p style={{ color: "#64748b" }}>Nauwkeurigheid</p>
                      <p style={{ fontSize: "36px", fontWeight: "700", margin: 0 }}>{accuracy}%</p>
                    </div>
                  </>
                )}
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: "12px",
                  maxWidth: "800px",
                  margin: "0 auto",
                }}
              >
                <button onClick={() => startGame(mode)} style={buttonStyle("#2563eb")}>
                  <RotateCcw size={16} style={{ verticalAlign: "middle", marginRight: "8px" }} />
                  Nog een keer
                </button>

                <button
                  onClick={() => startGame("solo", true)}
                  disabled={wrongCards.length === 0}
                  style={{
                    ...buttonStyle(wrongCards.length === 0 ? "#94a3b8" : "#f59e0b"),
                    opacity: wrongCards.length === 0 ? 0.7 : 1,
                  }}
                >
                  Moeilijke woorden opnieuw ({wrongCards.length})
                </button>

                <button onClick={() => setScreen("home")} style={buttonStyle("#ffffff", "#0f172a")}>
                  Naar startscherm
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}