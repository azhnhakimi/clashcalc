"use client";

import { useState, useEffect, type JSX } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Users, Shield } from "lucide-react";

type PotionType = "research" | "builder";

interface PotionInfo {
  name: string;
  multiplier: number;
  description: string;
  icon: JSX.Element;
  color: string;
}

const POTION_DATA: Record<PotionType, PotionInfo> = {
  research: {
    name: "Research Potion",
    multiplier: 24,
    description: "Speeds up laboratory research by 24x",
    icon: (
      <Shield style={{ width: "24px", height: "24px", color: "#ec4899" }} />
    ),
    color: "#ec4899",
  },
  builder: {
    name: "Builder Potion",
    multiplier: 10,
    description: "Speeds up construction by 10x",
    icon: <Users style={{ width: "24px", height: "24px", color: "#10b981" }} />,
    color: "#10b981",
  },
};

export default function Homepage() {
  // Input states
  const [days, setDays] = useState<string>("");
  const [hours, setHours] = useState<string>("");
  const [minutes, setMinutes] = useState<string>("");
  const [potionType, setPotionType] = useState<PotionType>("research");

  // Result states
  const [realTime, setRealTime] = useState<string>("");
  const [potionsNeeded, setPotionsNeeded] = useState<number>(0);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  const [showResult, setShowResult] = useState<boolean>(false);

  // Validation
  const [hasError, setHasError] = useState<boolean>(false);

  // Validate inputs
  useEffect(() => {
    const d = parseInt(days) || 0;
    const h = parseInt(hours) || 0;
    const m = parseInt(minutes) || 0;

    if (d < 0 || h < 0 || m < 0 || (d === 0 && h === 0 && m === 0)) {
      setHasError(true);
    } else {
      setHasError(false);
    }
  }, [days, hours, minutes]);

  const calculateTime = () => {
    if (hasError) return;

    setIsCalculating(true);
    setShowResult(false);

    // Convert inputs to total minutes
    const totalMinutes =
      (parseInt(days) || 0) * 24 * 60 +
      (parseInt(hours) || 0) * 60 +
      (parseInt(minutes) || 0);

    // Get potion multiplier
    const multiplier = POTION_DATA[potionType].multiplier;

    // Calculate real time in minutes
    const realTimeMinutes = totalMinutes / multiplier;

    // Calculate potions needed (1 potion = 1 hour of speedup)
    const potions = Math.ceil(realTimeMinutes / 60);

    // Convert real time to days, hours, minutes
    const realDays = Math.floor(realTimeMinutes / (24 * 60));
    const remainingMinutes = realTimeMinutes % (24 * 60);
    const realHours = Math.floor(remainingMinutes / 60);
    const realMinutes = Math.floor(remainingMinutes % 60);

    // Format time string
    let timeString = "";
    if (realDays > 0)
      timeString += `${realDays} day${realDays > 1 ? "s" : ""} `;
    if (realHours > 0)
      timeString += `${realHours} hour${realHours > 1 ? "s" : ""} `;
    if (realMinutes > 0)
      timeString += `${realMinutes} minute${realMinutes > 1 ? "s" : ""}`;

    if (timeString === "") timeString = "Less than a minute";

    setTimeout(() => {
      setRealTime(timeString);
      setPotionsNeeded(potions);
      setIsCalculating(false);
      setShowResult(true);
    }, 800);
  };

  const resetForm = () => {
    setDays("");
    setHours("");
    setMinutes("");
    setShowResult(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={styles.header}
        >
          <h1 style={styles.title}>Clash of Clans Potion Calculator</h1>
          <p style={styles.subtitle}>
            Calculate real time and potions needed for your upgrades
          </p>
        </motion.div>

        <div style={styles.grid}>
          {/* Input Section */}
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <div style={{ ...styles.cardTitle, color: "#ec4899" }}>
                <Clock
                  style={{ width: "20px", height: "20px", marginRight: "8px" }}
                />
                Upgrade Duration
              </div>
              <p style={styles.cardDescription}>
                Enter the time required for your upgrade
              </p>
            </div>
            <div style={styles.cardContent}>
              <div style={styles.timeGrid}>
                <div>
                  <label htmlFor="days" style={styles.label}>
                    Days
                  </label>
                  <input
                    id="days"
                    type="number"
                    min="0"
                    value={days}
                    onChange={(e) => setDays(e.target.value)}
                    style={styles.input}
                  />
                </div>
                <div>
                  <label htmlFor="hours" style={styles.label}>
                    Hours
                  </label>
                  <input
                    id="hours"
                    type="number"
                    min="0"
                    max="23"
                    value={hours}
                    onChange={(e) => setHours(e.target.value)}
                    style={styles.input}
                  />
                </div>
                <div>
                  <label htmlFor="minutes" style={styles.label}>
                    Minutes
                  </label>
                  <input
                    id="minutes"
                    type="number"
                    min="0"
                    max="59"
                    value={minutes}
                    onChange={(e) => setMinutes(e.target.value)}
                    style={styles.input}
                  />
                </div>
              </div>

              <div>
                <label style={styles.label}>Potion Type</label>
                <select
                  value={potionType}
                  onChange={(e) => setPotionType(e.target.value as PotionType)}
                  style={styles.select}
                >
                  <option value="research" style={styles.option}>
                    Research Potion (24x)
                  </option>
                  <option value="builder" style={styles.option}>
                    Builder Potion (10x)
                  </option>
                </select>
              </div>

              <div style={styles.buttonContainer}>
                <button
                  onClick={calculateTime}
                  disabled={hasError || isCalculating}
                  style={{
                    ...styles.calculateButton,
                    background: POTION_DATA[potionType].color,
                    opacity: hasError || isCalculating ? 0.6 : 1,
                    cursor:
                      hasError || isCalculating ? "not-allowed" : "pointer",
                  }}
                >
                  {isCalculating ? "Calculating..." : "Calculate Time"}
                </button>
                <button onClick={resetForm} style={styles.resetButton}>
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div style={styles.resultsContainer}>
            <div style={styles.card}>
              <div style={styles.cardHeader}>
                <div style={{ ...styles.cardTitle, color: "#ec4899" }}>
                  <Shield
                    style={{
                      width: "20px",
                      height: "20px",
                      marginRight: "8px",
                    }}
                  />
                  Calculation Results
                </div>
                <p style={styles.cardDescription}>
                  Real time and potions needed
                </p>
              </div>
              <div style={styles.cardContent}>
                <AnimatePresence mode="wait">
                  {showResult ? (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      style={styles.resultsContent}
                    >
                      <div style={styles.resultBox}>
                        <h3 style={styles.resultTitle}>Real Time Required</h3>
                        <p style={styles.resultValue}>{realTime}</p>
                        <p style={styles.resultDescription}>
                          This is how long you need to keep the potion active
                        </p>
                      </div>

                      <div style={styles.resultBox}>
                        <h3 style={styles.resultTitle}>Potions Needed</h3>
                        <p style={styles.resultValue}>
                          {potionsNeeded} {POTION_DATA[potionType].name}s
                        </p>
                        <p style={styles.resultDescription}>
                          Each potion provides 1 hour of speedup time
                        </p>
                      </div>

                      <div style={styles.tipBox}>
                        <p style={styles.tipText}>
                          <span style={styles.tipBold}>Tip:</span> Keep potions
                          active continuously for maximum efficiency!
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="placeholder"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      style={styles.placeholder}
                    >
                      <div style={styles.placeholderContent}>
                        <Clock
                          style={{
                            width: "48px",
                            height: "48px",
                            opacity: 0.3,
                            margin: "0 auto 16px",
                          }}
                        />
                        <p>Enter upgrade time and click calculate</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Potion Info Cards */}
            <div style={styles.infoGrid}>
              <div style={{ ...styles.infoCard, ...styles.researchInfo }}>
                <div style={styles.infoContent}>
                  <div style={styles.infoHeader}>
                    <Shield
                      style={{
                        width: "32px",
                        height: "32px",
                        color: "#ec4899",
                        marginRight: "12px",
                      }}
                    />
                    <h3 style={{ ...styles.infoTitle, color: "#f9a8d4" }}>
                      Research Potion
                    </h3>
                  </div>
                  <p style={styles.infoDescription}>
                    Speeds up laboratory research by 24x. Each potion provides 1
                    hour of speedup.
                  </p>
                </div>
              </div>

              <div style={{ ...styles.infoCard, ...styles.builderInfo }}>
                <div style={styles.infoContent}>
                  <div style={styles.infoHeader}>
                    <Users
                      style={{
                        width: "32px",
                        height: "32px",
                        color: "#10b981",
                        marginRight: "12px",
                      }}
                    />
                    <h3 style={{ ...styles.infoTitle, color: "#6ee7b7" }}>
                      Builder Potion
                    </h3>
                  </div>
                  <p style={styles.infoDescription}>
                    Speeds up construction by 10x. Each potion provides 1 hour
                    of speedup.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={styles.footer}
        >
          <p>
            Clash of Clans is a trademark of Supercell. This calculator is a
            fan-made tool.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

// Styles
const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to bottom, #1a0b38, #2d1b69)",
    color: "white",
    padding: "16px",
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  content: {
    width: "100%",
    maxWidth: "1024px",
  },
  header: {
    textAlign: "center" as const,
    marginBottom: "32px",
  },
  title: {
    fontSize: "36px",
    fontWeight: "bold" as const,
    background: "linear-gradient(to right, #f472b6, #a855f7)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    marginBottom: "8px",
  },
  subtitle: {
    color: "#d8b4fe",
    fontSize: "16px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "24px",
  },
  card: {
    background: "rgba(109, 40, 217, 0.2)",
    border: "1px solid rgba(219, 39, 119, 0.3)",
    backdropFilter: "blur(4px)",
    borderRadius: "8px",
  },
  cardHeader: {
    padding: "24px 24px 0",
  },
  cardTitle: {
    display: "flex",
    alignItems: "center",
    fontSize: "20px",
    fontWeight: "600" as const,
    marginBottom: "8px",
  },
  cardDescription: {
    color: "#d8b4fe",
    marginBottom: "16px",
  },
  cardContent: {
    padding: "24px",
  },
  timeGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
    marginBottom: "24px",
  },
  label: {
    display: "block",
    marginBottom: "8px",
    color: "#f9a8d4",
    fontWeight: "500" as const,
  },
  input: {
    background: "rgba(109, 40, 217, 0.3)",
    border: "1px solid rgba(219, 39, 119, 0.2)",
    color: "white",
    padding: "12px",
    borderRadius: "6px",
    width: "100%",
    boxSizing: "border-box" as const,
  },
  select: {
    background: "rgba(109, 40, 217, 0.3)",
    border: "1px solid rgba(219, 39, 119, 0.2)",
    color: "white",
    padding: "12px",
    borderRadius: "6px",
    width: "100%",
    boxSizing: "border-box" as const,
  },
  option: {
    background: "rgba(109, 40, 217, 0.3)",
    color: "black",
    padding: "8px",
  },
  buttonContainer: {
    display: "flex",
    gap: "12px",
    paddingTop: "8px",
  },
  calculateButton: {
    flex: 1,
    fontWeight: "bold" as const,
    padding: "24px",
    fontSize: "18px",
    borderRadius: "8px",
    color: "white",
    border: "none",
    cursor: "pointer",
    transition: "opacity 0.2s",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  },
  resetButton: {
    background: "transparent",
    border: "1px solid #db2777",
    color: "#f9a8d4",
    padding: "12px 16px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  resultsContainer: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "24px",
  },
  resultsContent: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "24px",
  },
  resultBox: {
    background: "rgba(109, 40, 217, 0.3)",
    borderRadius: "8px",
    padding: "16px",
    border: "1px solid rgba(219, 39, 119, 0.2)",
  },
  resultTitle: {
    fontSize: "18px",
    fontWeight: "600" as const,
    color: "#f9a8d4",
    marginBottom: "8px",
  },
  resultValue: {
    fontSize: "24px",
    fontWeight: "bold" as const,
    color: "white",
    marginBottom: "8px",
  },
  resultDescription: {
    color: "#d8b4fe",
    fontSize: "14px",
  },
  tipBox: {
    background:
      "linear-gradient(to right, rgba(219, 39, 119, 0.15), rgba(109, 40, 217, 0.1))",
    borderRadius: "8px",
    padding: "16px",
    border: "1px solid rgba(219, 39, 119, 0.2)",
  },
  tipText: {
    color: "#f9a8d4",
  },
  tipBold: {
    fontWeight: "bold" as const,
  },
  placeholder: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "256px",
  },
  placeholderContent: {
    textAlign: "center" as const,
    color: "#c084fc",
  },
  infoGrid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "16px",
  },
  infoCard: {
    borderRadius: "8px",
    border: "1px solid",
  },
  researchInfo: {
    background:
      "linear-gradient(to bottom right, rgba(219, 39, 119, 0.15), rgba(109, 40, 217, 0.1))",
    borderColor: "rgba(219, 39, 119, 0.2)",
  },
  builderInfo: {
    background:
      "linear-gradient(to bottom right, rgba(16, 185, 129, 0.15), rgba(13, 148, 136, 0.1))",
    borderColor: "rgba(16, 185, 129, 0.2)",
  },
  infoContent: {
    padding: "16px",
  },
  infoHeader: {
    display: "flex",
    alignItems: "center",
    marginBottom: "8px",
  },
  infoTitle: {
    fontWeight: "bold" as const,
    fontSize: "18px",
  },
  infoDescription: {
    color: "#d8b4fe",
    fontSize: "14px",
    lineHeight: "1.4",
  },
  footer: {
    marginTop: "32px",
    textAlign: "center" as const,
    color: "#c084fc",
    fontSize: "14px",
  },
};

// Media queries for responsive design
const mediaQueries = `
  input[type="number"]::-webkit-inner-spin-button,
  input[type="number"]::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  input[type="number"] {
    -moz-appearance: textfield;
  }
  @media (min-width: 768px) {
    .potion-info-grid {
      grid-template-columns: 1fr 1fr;
    }
  }
  
  @media (min-width: 1024px) {
    .potion-calculator-grid {
      grid-template-columns: 1fr 1fr;
    }
  }
`;

// Inject media queries into the document
if (typeof document !== "undefined") {
  const styleElement = document.createElement("style");
  styleElement.textContent = mediaQueries;
  document.head.appendChild(styleElement);
}
