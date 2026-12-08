// 1. Sidebar Toggle & Tab Navigation
const toggleSidebarBtn = document.getElementById("toggleSidebar");
const sidebarEl = document.getElementById("sidebar");
const navItems = document.querySelectorAll(".nav-item");
const panels = document.querySelectorAll(".tab-panel");

if (toggleSidebarBtn && sidebarEl) {
  toggleSidebarBtn.addEventListener("click", () => {
    sidebarEl.classList.toggle("collapsed");
  });
}

function openTab(tabName) {
  navItems.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  panels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === tabName);
  });
}

navItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    openTab(btn.dataset.tab);
  });
});

// 2. Pretest (10 Questions) & Posttest (10 Post-Experiment Questions)
const quizData = {
  pre: [
    {
      q: "1. Which physical law forms the basis of optical absorption in pulse oximetry?",
      opts: ["Beer–Lambert Law", "Ohm's Law", "Faraday's Law", "Hooke's Law"],
      ans: 0
    },
    {
      q: "2. What are the two standard LED wavelengths used in a pulse oximeter?",
      opts: ["450 nm and 550 nm", "660 nm (Red) and 940 nm (Infrared)", "300 nm and 700 nm", "800 nm and 1200 nm"],
      ans: 1
    },
    {
      q: "3. Which hemoglobin species absorbs more Red light (660 nm)?",
      opts: ["Oxyhemoglobin (HbO₂)", "Deoxyhemoglobin (Hb)", "Carboxyhemoglobin equally", "Plasma protein"],
      ans: 1
    },
    {
      q: "4. Which hemoglobin species absorbs more Infrared light (940 nm)?",
      opts: ["Deoxyhemoglobin (Hb)", "Oxyhemoglobin (HbO₂)", "Bilirubin", "Melanin only"],
      ans: 1
    },
    {
      q: "5. What does the AC component of a photoplethysmogram (PPG) represent?",
      opts: ["Static venous blood", "Bone absorption", "Pulsatile arterial blood volume changes", "Ambient room light"],
      ans: 2
    },
    {
      q: "6. What does the DC component of a PPG signal primarily represent?",
      opts: ["Non-pulsatile tissue, skin, bone, and venous blood", "Heart rate variability", "Arterial systolic peak only", "Power-line noise"],
      ans: 0
    },
    {
      q: "7. Which sensor converts transmitted optical intensity into an electrical current?",
      opts: ["Thermistor", "Photodetector (Photodiode)", "Piezoelectric crystal", "Strain gauge"],
      ans: 1
    },
    {
      q: "8. What is the normal healthy arterial SpO₂ range in humans?",
      opts: ["70% – 80%", "82% – 88%", "95% – 100%", "60% – 75%"],
      ans: 2
    },
    {
      q: "9. Why are two wavelengths required instead of a single wavelength?",
      opts: ["To measure temperature", "To distinguish HbO₂ from Hb independent of path length", "To increase LED brightness", "To reduce battery voltage"],
      ans: 1
    },
    {
      q: "10. What is the formula for the Ratio of Ratios (R)?",
      opts: ["(AC_red + DC_red) / (AC_ir + DC_ir)", "(AC_red / DC_red) / (AC_ir / DC_ir)", "(DC_red / AC_red) × (DC_ir / AC_ir)", "AC_red − AC_ir"],
      ans: 1
    }
  ],
  post: [
    {
      q: "1. In the simulation, when Arterial SpO₂ decreases from 98% to 75%, how does Ratio R behave?",
      opts: ["Ratio R increases significantly", "Ratio R becomes zero", "Ratio R remains constant", "Ratio R turns negative"],
      ans: 0
    },
    {
      q: "2. How does increasing Skin Pigmentation (melanin factor) affect the raw photodetector signal?",
      opts: ["Increases transmitted DC amplitude", "Attenuates baseline DC light intensity", "Doubles the heart rate", "Eliminates AC pulsation completely"],
      ans: 1
    },
    {
      q: "3. What happens to the simulated PPG waveform when Ambient Light (%) is increased?",
      opts: ["DC offset and random high-frequency noise increase", "Signal becomes completely noise-free", "Heart rate drops to 40 BPM", "IR channel turns off"],
      ans: 0
    },
    {
      q: "4. Why did high uncompensated ambient light cause an error in Measured SpO₂?",
      opts: ["It adds extra DC offset, distorting the AC/DC normalization", "It changes blood hemoglobin directly", "It cools down the LED", "It increases arterial pressure"],
      ans: 0
    },
    {
      q: "5. What is the purpose of clicking 'Auto-Calibrate' in the experiment?",
      opts: ["To reset heart rate to 0", "To adjust TIA Calibration Gain and minimize SpO₂ measurement error", "To turn off ambient light", "To change LED wavelength"],
      ans: 1
    },
    {
      q: "6. When Heart Rate (BPM) was increased from 60 to 140 BPM in the simulation, what changed on the graph?",
      opts: ["Pulse cycle frequency increased (more peaks per second)", "Only DC voltage shifted", "Red and IR colors swapped", "Calibration slope became zero"],
      ans: 0
    },
    {
      q: "7. At an SpO₂ of around 85%, what is the approximate value of Ratio R?",
      opts: ["~0.5", "~1.0", "~2.5", "~0.1"],
      ans: 1
    },
    {
      q: "8. Why is AC divided by DC (AC/DC) for each channel before taking their ratio?",
      opts: ["To normalize pulsatile signals against LED intensity and tissue thickness variations", "To amplify 50 Hz interference", "To convert analog to digital", "To remove systolic peaks"],
      ans: 0
    },
    {
      q: "9. Which circuit stage converts photodiode current into a measurable voltage signal?",
      opts: ["Transimpedance Amplifier (TIA)", "Bridge Rectifier", "Voltage Regulator", "Step-down Transformer"],
      ans: 0
    },
    {
      q: "10. How do real pulse oximeters reject ambient light during hardware operation?",
      opts: ["By time-multiplexing LEDs with a dark (both LEDs OFF) sampling phase", "By using a 50 Hz notch filter only", "By increasing skin pigmentation", "By lowering sampling rate to 1 Hz"],
      ans: 0
    }
  ]
};

function renderQuiz(type, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = quizData[type]
    .map(
      (item, idx) => `
      <div class="quiz-card" id="${type}_card_${idx}">
        <p>${item.q}</p>
        ${item.opts
          .map(
            (opt, oIdx) => `
          <label>
            <input type="radio" name="${type}_q_${idx}" value="${oIdx}" /> ${opt}
          </label>
        `
          )
          .join("")}
        <div class="quiz-status" id="${type}_stat_${idx}"></div>
      </div>
    `
    )
    .join("");
}

function evaluateQuiz(type) {
  let score = 0;
  const list = quizData[type];

  list.forEach((item, idx) => {
    const chosen = document.querySelector(`input[name="${type}_q_${idx}"]:checked`);
    const statEl = document.getElementById(`${type}_stat_${idx}`);
    if (!statEl) return;

    if (!chosen) {
      statEl.style.color = "#d97706";
      statEl.textContent = "Not answered.";
    } else if (Number(chosen.value) === item.ans) {
      score++;
      statEl.style.color = "#059669";
      statEl.textContent = "✓ Correct";
    } else {
      statEl.style.color = "#dc2626";
      statEl.textContent = `✗ Incorrect (Correct: ${item.opts[item.ans]})`;
    }
  });

  const scoreBox = document.getElementById(`${type}ScoreBox`);
  if (scoreBox) {
    scoreBox.textContent = `Total Score: ${score} / ${list.length}`;
  }
}

function resetQuiz(type) {
  renderQuiz(type, type === "pre" ? "pretestContainer" : "posttestContainer");
  const scoreBox = document.getElementById(`${type}ScoreBox`);
  if (scoreBox) scoreBox.textContent = "";
}

renderQuiz("pre", "pretestContainer");
renderQuiz("post", "posttestContainer");

// 3. Simulation: User Inputs, Output & Live Simulated Graph
const inputPairs = [
  ["inSpo2", "numSpo2"],
  ["inHr", "numHr"],
  ["inPigment", "numPigment"],
  ["inAmbient", "numAmbient"],
  ["inGain", "numGain"]
];

const getInputVal = (id) => Number(document.getElementById(id).value);

let simState = {
  dcRed: 1.5,
  dcIr: 1.8,
  acRed: 0.05,
  acIr: 0.06,
  modRed: 0.03,
  modIr: 0.033,
  R: 0.9,
  measuredSpo2: 98,
  ambient: 0.1
};

function computeSimulation(targetSpo2) {
  const s = targetSpo2 / 100;
  const pigment = getInputVal("inPigment");
  const ambient = getInputVal("inAmbient") / 100;
  const gain = getInputVal("inGain");

  // Beer-Lambert inspired absorption coefficients for Red (660 nm) and IR (940 nm)
  const absRed = 0.36 * s + 2.75 * (1 - s);
  const absIr = 0.92 * s + 0.56 * (1 - s);

  // DC baseline affected by skin pigmentation, absorption, TIA gain, and ambient light
  const dcRed = Math.max(0.25, (1.85 / Math.pow(pigment, 0.85)) * Math.exp(-0.22 * absRed) * gain + ambient * 0.85);
  const dcIr = Math.max(0.25, (2.15 / Math.pow(pigment, 0.65)) * Math.exp(-0.22 * absIr) * gain + ambient * 0.5);

  // Pulsatile AC amplitude affected by absorption, gain, and ambient interference
  const snrScale = Math.max(0.3, 1 - ambient * 0.65);
  const acRed = (0.055 * absRed * snrScale * gain) / Math.sqrt(pigment);
  const acIr = (0.055 * absIr * snrScale * gain) / Math.pow(pigment, 0.35);

  const modRed = acRed / dcRed;
  const modIr = acIr / dcIr;
  const R = modRed / modIr;

  // Calibration curve with drift from uncompensated ambient light and skin pigmentation
  const bias = ambient * 4.2 + (pigment - 1.0) * 1.6 - (gain - 1.0) * 2.5;
  const measuredSpo2 = Math.min(100, Math.max(50, 110 - 25 * R - bias));

  return { dcRed, dcIr, acRed, acIr, modRed, modIr, R, measuredSpo2, ambient };
}

function updateSimulationOutput() {
  if (!document.getElementById("inSpo2")) return;

  const targetSpo2 = getInputVal("inSpo2");
  const hr = getInputVal("inHr");
  const pigment = getInputVal("inPigment");
  const ambientPct = getInputVal("inAmbient");
  const gain = getInputVal("inGain");

  simState = computeSimulation(targetSpo2);

  document.getElementById("outSpo2").textContent = `${simState.measuredSpo2.toFixed(1)}%`;
  document.getElementById("outRatio").textContent = simState.R.toFixed(3);
  document.getElementById("outRedMod").textContent = simState.modRed.toFixed(4);
  document.getElementById("outIrMod").textContent = simState.modIr.toFixed(4);

  document.getElementById("graphStatus").textContent =
    `Input → SpO₂: ${targetSpo2}%, HR: ${hr} BPM, Pigmentation: ${pigment.toFixed(2)}, Ambient: ${ambientPct}%, Gain: ${gain.toFixed(2)} | Output SpO₂: ${simState.measuredSpo2.toFixed(1)}%`;
}

inputPairs.forEach(([rangeId, numId]) => {
  const rEl = document.getElementById(rangeId);
  const nEl = document.getElementById(numId);
  if (!rEl || !nEl) return;

  rEl.addEventListener("input", () => {
    nEl.value = rEl.value;
    updateSimulationOutput();
  });

  nEl.addEventListener("input", () => {
    if (nEl.value === "") return;
    const clamped = Math.min(Number(nEl.max), Math.max(Number(nEl.min), Number(nEl.value)));
    rEl.value = clamped;
    updateSimulationOutput();
  });
});

const autoCalBtn = document.getElementById("autoCalBtn");
if (autoCalBtn) {
  autoCalBtn.addEventListener("click", () => {
    const target = getInputVal("inSpo2");
    let bestGain = getInputVal("inGain");
    let minDiff = Infinity;

    for (let g = 0.5; g <= 2.0; g += 0.05) {
      document.getElementById("inGain").value = g.toFixed(2);
      document.getElementById("numGain").value = g.toFixed(2);
      const diff = Math.abs(computeSimulation(target).measuredSpo2 - target);
      if (diff < minDiff) {
        minDiff = diff;
        bestGain = g;
      }
    }

    document.getElementById("inGain").value = bestGain.toFixed(2);
    document.getElementById("numGain").value = bestGain.toFixed(2);
    updateSimulationOutput();
  });
}

const resetSimBtn = document.getElementById("resetSimBtn");
if (resetSimBtn) {
  resetSimBtn.addEventListener("click", () => {
    const defaults = {
      inSpo2: 98,
      inHr: 72,
      inPigment: 1.0,
      inAmbient: 10,
      inGain: 1.0
    };

    Object.entries(defaults).forEach(([rangeId, val]) => {
      const numId = inputPairs.find(([r]) => r === rangeId)[1];
      document.getElementById(rangeId).value = val;
      document.getElementById(numId).value = val;
    });

    updateSimulationOutput();
  });
}

// Live Simulated PPG Graph Animation
let wavePhase = 0;
let lastFrameTime = performance.now();

function ppgPulseShape(theta) {
  const p = ((theta % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  const systolicPeak = Math.exp(-Math.pow((p - 1.05) / 0.34, 2));
  const dicroticNotch = 0.34 * Math.exp(-Math.pow((p - 2.15) / 0.44, 2));
  return systolicPeak + dicroticNotch;
}

function renderSimulatedGraph(now) {
  const dt = (now - lastFrameTime) / 1000;
  lastFrameTime = now;

  const bpm = document.getElementById("inHr") ? getInputVal("inHr") : 72;
  wavePhase += (bpm / 60) * 2 * Math.PI * dt;

  const canvas = document.getElementById("simGraph");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Background Grid
    ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 66) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 54) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const freqScale = 0.015 * (bpm / 72);
    const drawTrace = (dc, ac, color, baseLine) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const samplePhase = wavePhase - (w - x) * freqScale;
        const noise = (Math.random() - 0.5) * simState.ambient * 18;
        const y = baseLine - dc * 18 - ppgPulseShape(samplePhase) * ac * 360 + noise;
        const clampedY = Math.min(h - 10, Math.max(10, y));
        if (x === 0) ctx.moveTo(x, clampedY);
        else ctx.lineTo(x, clampedY);
      }
      ctx.stroke();
    };

    drawTrace(simState.dcIr, simState.acIr, "#38bdf8", h * 0.72);
    drawTrace(simState.dcRed, simState.acRed, "#fb7185", h * 0.88);
  }

  requestAnimationFrame(renderSimulatedGraph);
}

updateSimulationOutput();
requestAnimationFrame(renderSimulatedGraph);

// 4. Student Feedback Form Submission
const feedbackForm = document.getElementById("studentFeedbackForm");
const resetFbBtn = document.getElementById("resetFbBtn");

if (feedbackForm) {
  feedbackForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const receipt = document.getElementById("fbReceipt");
    if (!receipt) return;

    const student = {
      name: document.getElementById("stName").value.trim(),
      roll: document.getElementById("stRoll").value.trim(),
      gmail: document.getElementById("stGmail").value.trim(),
      year: document.getElementById("stYear").value,
      branch: document.getElementById("stBranch").value.trim(),
      institute: document.getElementById("stInstitute").value.trim(),
      comments: document.getElementById("stComments").value.trim()
    };

    receipt.style.display = "block";
    receipt.innerHTML = `
      <strong>Feedback Submitted Successfully!</strong><br/>
      <strong>Student Name:</strong> ${student.name} | <strong>Roll No:</strong> ${student.roll}<br/>
      <strong>Gmail:</strong> ${student.gmail} | <strong>Year:</strong> ${student.year}<br/>
      <strong>Branch:</strong> ${student.branch} | <strong>Institute:</strong> ${student.institute}
      ${student.comments ? `<br/><strong>Comments:</strong> ${student.comments}` : ""}
    `;
  });
}

if (resetFbBtn) {
  resetFbBtn.addEventListener("click", () => {
    const receipt = document.getElementById("fbReceipt");
    if (receipt) receipt.style.display = "none";
  });
}
