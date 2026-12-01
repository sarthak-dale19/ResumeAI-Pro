/* ============================================================
   ResumeAI Pro — style.css
   Modern, dark-premium design system
   ============================================================ */

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --bg: #08090d;
  --bg2: #0f1117;
  --bg3: #151821;
  --card: #1a1d28;
  --card2: #1e2233;
  --border: rgba(255, 255, 255, 0.07);
  --border2: rgba(255, 255, 255, 0.12);
  --text: #e8eaf2;
  --muted: #7a7f9a;
  --blue: #4f8ef7;
  --blue2: #2563eb;
  --cyan: #22d3ee;
  --green: #34d399;
  --purple: #a78bfa;
  --orange: #fb923c;
  --gold: #fbbf24;
  --red: #f87171;
  --grad: linear-gradient(135deg, #4f8ef7 0%, #22d3ee 100%);
  --grad2: linear-gradient(135deg, #7c3aed 0%, #4f8ef7 100%);
  --font-head: 'Syne', sans-serif;
  --font-body: 'DM Sans', sans-serif;
  --radius: 12px;
  --radius-lg: 20px;
  --shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
  --shadow-lg: 0 20px 60px rgba(0, 0, 0, 0.6);
  --transition: 0.2s cubic-bezier(.4, 0, .2, 1);
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-body);
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  min-height: 100vh;
  overflow-x: hidden;
}

/* ===== SCROLLBAR ===== */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: var(--bg2);
}

::-webkit-scrollbar-thumb {
  background: var(--card2);
  border-radius: 3px;
}

/* ===== NAVBAR ===== */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 32px;
  height: 64px;
  background: rgba(8, 9, 13, 0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
}

.nav-brand {
  font-family: var(--font-head);
  font-size: 1.25rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
}

.nav-brand b {
  color: var(--cyan);
}

.brand-icon {
  font-size: 1.1rem;
}

.nav-stats {
  display: flex;
  gap: 10px;
}

.stat-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  background: var(--card);
  border: 1px solid var(--border2);
  border-radius: 20px;
  font-size: 0.78rem;
  color: var(--muted);
}

.stat-badge i {
  color: var(--blue);
  font-size: 0.7rem;
}

.stat-badge.green i {
  color: var(--green);
}

.stat-badge span {
  color: var(--text);
  font-weight: 600;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-outline {
  padding: 7px 18px;
  border: 1px solid var(--blue);
  border-radius: 8px;
  background: transparent;
  color: var(--blue);
  font-family: var(--font-body);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition);
}

.btn-outline:hover {
  background: rgba(79, 142, 247, 0.1);
}

.btn-ghost {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 8px;
  background: transparent;
  color: var(--muted);
  font-size: 0.85rem;
  text-decoration: none;
  transition: var(--transition);
}

.btn-ghost:hover {
  color: var(--text);
  background: var(--card);
}

/* ===== HERO ===== */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 100px 60px 60px;
  position: relative;
  overflow: hidden;
  gap: 60px;
}

.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.grid-overlay {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(79, 142, 247, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(79, 142, 247, 0.05) 1px, transparent 1px);
  background-size: 60px 60px;
}

.glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.25;
  animation: pulse 6s ease-in-out infinite;
}

.glow-1 {
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, #4f8ef7, transparent);
  top: -200px;
  left: -100px;
}

.glow-2 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, #22d3ee, transparent);
  bottom: -150px;
  right: 200px;
  animation-delay: 3s;
}

@keyframes pulse {

  0%,
  100% {
    transform: scale(1);
    opacity: 0.25;
  }

  50% {
    transform: scale(1.1);
    opacity: 0.35;
  }
}

.hero-content {
  flex: 1;
  position: relative;
  z-index: 2;
  max-width: 600px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  background: rgba(79, 142, 247, 0.12);
  border: 1px solid rgba(79, 142, 247, 0.3);
  border-radius: 20px;
  font-size: 0.82rem;
  color: var(--cyan);
  margin-bottom: 24px;
  animation: fadeUp 0.6s ease both;
}

.hero-title {
  font-family: var(--font-head);
  font-size: clamp(2.4rem, 4vw, 3.8rem);
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 20px;
  animation: fadeUp 0.6s 0.1s ease both;
}

.gradient-text {
  background: var(--grad);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-sub {
  color: var(--muted);
  font-size: 1.05rem;
  max-width: 480px;
  margin-bottom: 32px;
  animation: fadeUp 0.6s 0.2s ease both;
}

.hero-cta {
  display: flex;
  gap: 14px;
  align-items: center;
  margin-bottom: 40px;
  animation: fadeUp 0.6s 0.3s ease both;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: var(--grad);
  border: none;
  border-radius: 10px;
  color: #fff;
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  box-shadow: 0 4px 20px rgba(79, 142, 247, 0.35);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(79, 142, 247, 0.5);
}

.btn-ghost-lg {
  padding: 12px 24px;
  background: transparent;
  border: 1px solid var(--border2);
  border-radius: 10px;
  color: var(--muted);
  font-family: var(--font-body);
  font-size: 0.95rem;
  cursor: pointer;
  transition: var(--transition);
}

.btn-ghost-lg:hover {
  color: var(--text);
  border-color: var(--blue);
}

.hero-stats {
  display: flex;
  align-items: center;
  gap: 24px;
  animation: fadeUp 0.6s 0.4s ease both;
}

.hstat {
  display: flex;
  flex-direction: column;
}

.hnum {
  font-family: var(--font-head);
  font-size: 1.8rem;
  font-weight: 800;
  color: var(--text);
}

.hstat span:last-child {
  font-size: 0.78rem;
  color: var(--muted);
}

.hdivider {
  width: 1px;
  height: 40px;
  background: var(--border2);
}

.hero-preview {
  position: relative;
  z-index: 2;
  animation: fadeUp 0.6s 0.5s ease both;
  flex-shrink: 0;
}

.preview-card {
  background: var(--card);
  border: 1px solid var(--border2);
  border-radius: var(--radius-lg);
  padding: 24px;
  width: 280px;
  box-shadow: var(--shadow-lg);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ats-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.ats-ring {
  position: relative;
  width: 80px;
  height: 80px;
}

.ats-ring svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.ring-bg {
  fill: none;
  stroke: var(--card2);
  stroke-width: 8;
}

.ring-fill {
  fill: none;
  stroke: var(--cyan);
  stroke-width: 8;
  stroke-linecap: round;
  stroke-dasharray: 251.2;
  stroke-dashoffset: calc(251.2 - (251.2 * 92 / 100));
  transition: stroke-dashoffset 1s ease;
}

.ats-num {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-family: var(--font-head);
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--cyan);
}

.ats-badge p {
  font-size: 0.75rem;
  color: var(--muted);
}

.mini-resume {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mr-header {
  height: 14px;
  background: var(--blue);
  border-radius: 4px;
  width: 60%;
}

.mr-line {
  height: 8px;
  background: var(--card2);
  border-radius: 4px;
}

.mr-line.w80 {
  width: 80%;
}

.mr-line.w60 {
  width: 60%;
}

.mr-line.w90 {
  width: 90%;
}

.mr-line.w70 {
  width: 70%;
}

.mr-line.w50 {
  width: 50%;
}

.mr-divider {
  height: 1px;
  background: var(--border);
}

.mr-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.mr-tags span {
  width: 40px;
  height: 18px;
  background: rgba(79, 142, 247, 0.2);
  border-radius: 10px;
}

/* ===== FEATURES ===== */
.features {
  padding: 80px 60px;
  text-align: center;
}

.section-label {
  display: inline-block;
  padding: 5px 14px;
  background: rgba(79, 142, 247, 0.1);
  border: 1px solid rgba(79, 142, 247, 0.25);
  border-radius: 20px;
  font-size: 0.78rem;
  color: var(--cyan);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  margin-bottom: 16px;
}

.section-title {
  font-family: var(--font-head);
  font-size: clamp(1.8rem, 3vw, 2.4rem);
  font-weight: 700;
  margin-bottom: 48px;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  max-width: 960px;
  margin: 0 auto;
}

.feature-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 28px 24px;
  text-align: left;
  transition: var(--transition);
}

.feature-card:hover {
  border-color: var(--blue);
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(79, 142, 247, 0.15);
}

.fc-icon {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  margin-bottom: 16px;
}

.fc-icon.blue {
  background: rgba(79, 142, 247, 0.15);
  color: var(--blue);
}

.fc-icon.green {
  background: rgba(52, 211, 153, 0.15);
  color: var(--green);
}

.fc-icon.purple {
  background: rgba(167, 139, 250, 0.15);
  color: var(--purple);
}

.fc-icon.orange {
  background: rgba(251, 146, 60, 0.15);
  color: var(--orange);
}

.feature-card h3 {
  font-family: var(--font-head);
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.feature-card p {
  color: var(--muted);
  font-size: 0.88rem;
  line-height: 1.5;
}

/* ===== BUILDER SECTION ===== */
.builder-section {
  padding: 80px 40px;
  max-width: 1400px;
  margin: 0 auto;
}

.builder-header {
  text-align: center;
  margin-bottom: 40px;
}

/* Progress */
.progress-bar-wrap {
  max-width: 700px;
  margin: 0 auto 40px;
}

.progress-steps {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.ps {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  color: var(--muted);
  cursor: pointer;
}

.ps span {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--card2);
  border: 2px solid var(--border2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.85rem;
  transition: var(--transition);
}

.ps.active span {
  background: var(--blue);
  border-color: var(--blue);
  color: #fff;
}

.ps.done span {
  background: var(--green);
  border-color: var(--green);
  color: #fff;
}

.progress-track {
  height: 4px;
  background: var(--card2);
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--grad);
  border-radius: 4px;
  transition: width 0.4s ease;
}

/* Builder body */
.builder-body {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  align-items: start;
}

/* Form Panel */
.form-panel {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.step {
  display: none;
  padding: 28px;
}

.step.active {
  display: block;
  animation: fadeIn 0.3s ease;
}

.step-header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-head);
  font-size: 1.15rem;
  font-weight: 700;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 24px;
}

.step-header i {
  color: var(--blue);
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field.full {
  grid-column: 1 / -1;
}

.field label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

input,
textarea,
select {
  background: var(--bg2);
  border: 1px solid var(--border2);
  border-radius: 8px;
  padding: 10px 14px;
  color: var(--text);
  font-family: var(--font-body);
  font-size: 0.9rem;
  transition: var(--transition);
  width: 100%;
}

input:focus,
textarea:focus,
select:focus {
  outline: none;
  border-color: var(--blue);
  box-shadow: 0 0 0 3px rgba(79, 142, 247, 0.15);
}

textarea {
  resize: vertical;
}

.ai-btn {
  margin-top: 10px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 18px;
  background: rgba(79, 142, 247, 0.12);
  border: 1px solid rgba(79, 142, 247, 0.3);
  border-radius: 8px;
  color: var(--blue);
  font-family: var(--font-body);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition);
}

.ai-btn:hover {
  background: rgba(79, 142, 247, 0.2);
}

.step-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--border);
}

.btn-next {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: var(--grad);
  border: none;
  border-radius: 8px;
  color: #fff;
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
}

.btn-next:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(79, 142, 247, 0.3);
}

.btn-back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: var(--card2);
  border: 1px solid var(--border2);
  border-radius: 8px;
  color: var(--muted);
  font-family: var(--font-body);
  font-size: 0.9rem;
  cursor: pointer;
  transition: var(--transition);
}

.btn-back:hover {
  color: var(--text);
}

.btn-add {
  margin-top: 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background: var(--card2);
  border: 1px dashed var(--border2);
  border-radius: 8px;
  color: var(--muted);
  font-family: var(--font-body);
  font-size: 0.88rem;
  cursor: pointer;
  transition: var(--transition);
  width: 100%;
  justify-content: center;
}

.btn-add:hover {
  border-color: var(--blue);
  color: var(--blue);
}

.btn-add.sm {
  margin-top: 8px;
}

/* Dynamic cards */
.entry-card {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px;
  margin-bottom: 14px;
  position: relative;
}

.entry-card .remove-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  background: none;
  border: none;
  color: var(--muted);
  font-size: 1rem;
  cursor: pointer;
  transition: var(--transition);
}

.entry-card .remove-btn:hover {
  color: var(--red);
}

.entry-card .form-grid {
  gap: 12px;
}

/* Sub sections */
.sub-section {
  margin-bottom: 24px;
}

.sub-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-head);
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border);
}

.sub-label i {
  color: var(--gold);
}

.generate-btn {
  padding: 12px 26px;
  font-size: 1rem;
}

/* ===== PREVIEW PANEL ===== */
.preview-panel {
  position: sticky;
  top: 80px;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.preview-toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  background: var(--card2);
  border-bottom: 1px solid var(--border);
  flex-wrap: wrap;
  gap: 10px;
}

.preview-label {
  font-weight: 600;
  font-size: 0.85rem;
  color: var(--muted);
}

.preview-tools {
  display: flex;
  gap: 6px;
  flex: 1;
}

.tool-btn {
  padding: 5px 12px;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 6px;
  color: var(--muted);
  font-family: var(--font-body);
  font-size: 0.78rem;
  cursor: pointer;
  transition: var(--transition);
}

.tool-btn.active,
.tool-btn:hover {
  background: var(--blue2);
  border-color: var(--blue);
  color: #fff;
}

.ats-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.75rem;
  color: var(--muted);
}

.ats-bar {
  width: 80px;
  height: 6px;
  background: var(--card);
  border-radius: 3px;
  overflow: hidden;
  border: 1px solid var(--border);
}

.ats-bar-fill {
  height: 100%;
  background: var(--green);
  border-radius: 3px;
  transition: width 0.5s ease;
}

.ats-score-label {
  font-weight: 700;
  color: var(--green);
  min-width: 30px;
}

.resume-preview {
  padding: 16px;
  background: #e8e8e8;
  min-height: 500px;
  max-height: 70vh;
  overflow-y: auto;
}

.resume-wrapper {
  background: #fff;
  border-radius: 4px;
  min-height: 400px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  overflow: hidden;
}

.rp-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 400px;
  gap: 14px;
  color: #bbb;
}

.rp-placeholder i {
  font-size: 2.5rem;
}

.rp-placeholder p {
  font-size: 0.88rem;
  text-align: center;
  max-width: 200px;
}

/* ===== RESUME TEMPLATES ===== */

/* --- CORPORATE / CLASSIC Template --- */
.tmpl-classic {
  font-family: Arial, sans-serif;
  color: #1f2937;
  background: #fff;
}

/* Header */
.tmpl-classic .tc-header {
  background: #fff;
  padding: 12px 18px 8px;
  text-align: center;
}

.tmpl-classic .tc-name {
  font-size: 1.65rem;
  font-weight: 900;
  color: #0f2b5c;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-bottom: 2px;
}

.tmpl-classic .tc-title {
  font-size: 0.88rem;
  font-weight: 600;
  color: #0f2b5c;
  margin-bottom: 6px;
}

.tmpl-classic .tc-contact {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 4px 8px;
  font-size: 0.68rem;
  color: #1f2937;
}

.tmpl-classic .tc-contact i {
  color: #0f2b5c;
  margin-right: 3px;
}

.tmpl-classic .tc-sep {
  color: #94a3b8;
}

/* Body */
.tmpl-classic .tc-body {
  padding: 6px 16px 12px;
}

/* Section headers */
.tmpl-classic .tc-sec-head {
  display: flex;
  align-items: center;
  gap: 7px;
  margin: 9px 0 5px;
}

.tmpl-classic .tc-sec-icon {
  background: #0f2b5c;
  color: #fff;
  width: 21px;
  height: 21px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.6rem;
  flex-shrink: 0;
}

.tmpl-classic .tc-sec-title {
  font-size: 0.76rem;
  font-weight: 800;
  color: #0f2b5c;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  white-space: nowrap;
}

.tmpl-classic .tc-sec-line {
  flex: 1;
  height: 2px;
  background: #0f2b5c;
  margin-left: 4px;
}

/* Career Objective */
.tmpl-classic .tc-objective {
  font-size: 0.7rem;
  color: #333;
  line-height: 1.45;
  padding-bottom: 6px;
  border-bottom: 1px solid #cbd5e1;
  margin: 0 0 3px;
}

/* Experience */
.tmpl-classic .tc-exp-block {
  padding-bottom: 6px;
  border-bottom: 1px solid #cbd5e1;
  margin-bottom: 2px;
}

.tmpl-classic .tc-exp-item {
  margin-bottom: 6px;
}

.tmpl-classic .tc-exp-role {
  font-weight: 700;
  color: #0f2b5c;
}

.tmpl-classic .tc-exp-desc {
  font-size: 0.69rem;
  color: #333;
  line-height: 1.38;
  margin-top: 2px;
}

.tmpl-classic .tc-exp-bullets {
  list-style: disc;
  padding-left: 16px;
  font-size: 0.68rem;
  color: #333;
  margin: 2px 0 0;
}

.tmpl-classic .tc-exp-bullets li {
  line-height: 1.32;
  margin-bottom: 1.5px;
}

/* Education */
.tmpl-classic .tc-edu-block {
  padding-bottom: 6px;
  border-bottom: 1px solid #cbd5e1;
  margin-bottom: 2px;
}

.tmpl-classic .tc-edu-item {
  margin-bottom: 6px;
}

.tmpl-classic .tc-edu-row1 {
  display: grid;
  grid-template-columns: 1fr 115px 125px;
  gap: 8px;
  align-items: baseline;
  font-size: 0.73rem;
  font-weight: 700;
  color: #1a1a2e;
}

.tmpl-classic .tc-edu-school {
  font-weight: 700;
}

.tmpl-classic .tc-edu-dates {
  color: #555;
  font-weight: 400;
  text-align: left;
  white-space: nowrap;
}

.tmpl-classic .tc-edu-loc {
  color: #555;
  font-weight: 400;
  text-align: right;
}

.tmpl-classic .tc-edu-deg {
  font-size: 0.69rem;
  color: #333;
  margin-top: 1px;
}

.tmpl-classic .tc-edu-grade {
  font-size: 0.69rem;
  font-weight: 700;
  color: #0f2b5c;
}

/* Technical Skills */
.tmpl-classic .tc-skills-table {
  padding-bottom: 6px;
  border-bottom: 1px solid #cbd5e1;
  margin-bottom: 2px;
}

.tmpl-classic .tc-skills-row {
  display: flex;
  align-items: flex-start;
  gap: 5px;
  font-size: 0.68rem;
  padding: 2px 0;
  border-bottom: 1px dotted #e2e8f0;
}

.tmpl-classic .tc-skill-icon {
  color: #0f2b5c;
  width: 15px;
  text-align: center;
  flex-shrink: 0;
  margin-top: 1px;
}

.tmpl-classic .tc-skill-label {
  font-weight: 700;
  min-width: 150px;
  color: #1a1a2e;
}

.tmpl-classic .tc-skill-colon {
  color: #333;
  padding: 0 2px;
}

.tmpl-classic .tc-skill-val {
  color: #333;
  flex: 1;
  line-height: 1.35;
}

/* Courses & Certifications */
.tmpl-classic .tc-cert-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 16px;
  font-size: 0.68rem;
  padding-bottom: 6px;
  border-bottom: 1px solid #cbd5e1;
  margin-bottom: 2px;
}

.tmpl-classic .tc-cert-grid ul {
  list-style: disc;
  padding-left: 15px;
  margin: 0;
}

.tmpl-classic .tc-cert-grid li {
  margin-bottom: 2px;
  color: #333;
  line-height: 1.32;
}

/* Projects */
.tmpl-classic .tc-proj-block {
  padding-bottom: 6px;
  border-bottom: 1px solid #cbd5e1;
  margin-bottom: 2px;
}

.tmpl-classic .tc-proj-item {
  margin-bottom: 6px;
  padding-bottom: 5px;
  border-bottom: 1px dotted #c8d4e8;
}

.tmpl-classic .tc-proj-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.tmpl-classic .tc-proj-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px;
}

.tmpl-classic .tc-proj-name {
  font-size: 0.74rem;
  font-weight: 700;
  color: #0f2b5c;
}

.tmpl-classic .tc-proj-dates {
  font-size: 0.66rem;
  color: #555;
}

.tmpl-classic .tc-proj-desc {
  font-size: 0.68rem;
  color: #333;
  line-height: 1.35;
  margin: 1px 0;
}

.tmpl-classic .tc-proj-tech {
  font-size: 0.66rem;
  color: #0f2b5c;
}

.tmpl-classic .tc-proj-tech strong {
  color: #1a1a2e;
}

/* Bottom 5-column box */
.tmpl-classic .tc-bottom-grid {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  border: 1.5px solid #0f2b5c;
  border-radius: 4px;
  overflow: hidden;
  margin-top: 9px;
}

.tmpl-classic .tc-bottom-col {
  padding: 6px 8px;
  border-right: 1px solid #0f2b5c;
}

.tmpl-classic .tc-bottom-col:last-child {
  border-right: none;
}

.tmpl-classic .tc-col-head {
  font-size: 0.62rem;
  font-weight: 800;
  color: #0f2b5c;
  text-transform: uppercase;
  margin-bottom: 4px;
  letter-spacing: 0.03em;
}

.tmpl-classic .tc-bullet-list {
  list-style: disc;
  padding-left: 12px;
  font-size: 0.63rem;
  color: #333;
  margin: 0;
}

.tmpl-classic .tc-bullet-list li {
  margin-bottom: 2px;
  line-height: 1.28;
}

/* Declaration */
.tmpl-classic .tc-declaration {
  font-size: 0.67rem;
  color: #333;
  padding: 6px 0 0;
  border-top: 1px solid #c9d6e8;
  margin-top: 8px;
}

/* Placeholder name ghost */
.tmpl-classic .tc-placeholder {
  opacity: 0.35;
  font-style: italic;
}

/* --- CLEAN Template --- */
.tmpl-clean {
  font-family: 'Arial', sans-serif;
  color: #222;
}

.tmpl-clean .r-header {
  background: #fff;
  padding: 28px 32px 20px;
  border-bottom: 3px solid #2563eb;
}

.tmpl-clean .r-name {
  font-size: 2rem;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 4px;
}

.tmpl-clean .r-title {
  font-size: 0.95rem;
  color: #2563eb;
  font-weight: 600;
  margin-bottom: 12px;
}

.tmpl-clean .r-contact {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 0.78rem;
  color: #555;
}

.tmpl-clean .r-contact span {
  display: flex;
  align-items: center;
  gap: 4px;
}

.tmpl-clean .r-body {
  display: flex;
  gap: 0;
}

.tmpl-clean .r-main {
  flex: 1;
  padding: 20px 28px;
}

.tmpl-clean .r-side {
  width: 35%;
  background: #f7f9ff;
  padding: 20px;
  border-left: 1px solid #e8ecf8;
}

.tmpl-clean .r-section {
  margin-bottom: 20px;
}

.tmpl-clean .r-section-title {
  font-size: 0.7rem;
  font-weight: 700;
  color: #2563eb;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 10px;
  padding-bottom: 5px;
  border-bottom: 1px solid #dde4f8;
}

.tmpl-clean .r-item {
  margin-bottom: 12px;
}

.tmpl-clean .r-item-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.tmpl-clean .r-item-title {
  font-size: 0.88rem;
  font-weight: 700;
  color: #1a1a2e;
}

.tmpl-clean .r-item-date {
  font-size: 0.72rem;
  color: #888;
}

.tmpl-clean .r-item-sub {
  font-size: 0.8rem;
  color: #555;
  margin: 2px 0;
}

.tmpl-clean .r-item-desc {
  font-size: 0.78rem;
  color: #444;
  line-height: 1.5;
}

.tmpl-clean .r-item-desc ul {
  padding-left: 14px;
  margin-top: 4px;
}

.tmpl-clean .r-item-desc li {
  margin-bottom: 2px;
}

.tmpl-clean .skill-tag {
  display: inline-block;
  padding: 3px 8px;
  background: #e8ecf8;
  border-radius: 4px;
  font-size: 0.72rem;
  color: #2563eb;
  margin: 2px;
}

.tmpl-clean .r-summary {
  font-size: 0.82rem;
  color: #444;
  line-height: 1.6;
  margin-bottom: 16px;
  padding: 10px;
  background: #f7f9ff;
  border-left: 3px solid #2563eb;
  border-radius: 0 4px 4px 0;
}

/* --- MODERN Template --- */
.tmpl-modern .r-header {
  background: linear-gradient(135deg, #1a1a2e, #16213e);
  padding: 30px 32px;
  color: #fff;
}

.tmpl-modern .r-name {
  font-size: 1.8rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 4px;
}

.tmpl-modern .r-title {
  font-size: 0.9rem;
  color: #4f8ef7;
  font-weight: 600;
  margin-bottom: 12px;
}

.tmpl-modern .r-contact {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 0.78rem;
  color: #aaa;
}

.tmpl-modern .r-body {
  display: grid;
  grid-template-columns: 1fr 2fr;
}

.tmpl-modern .r-side {
  background: #f0f2fa;
  padding: 20px;
}

.tmpl-modern .r-main {
  padding: 20px 24px;
}

.tmpl-modern .r-section {
  margin-bottom: 18px;
}

.tmpl-modern .r-section-title {
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #1a1a2e;
  margin-bottom: 10px;
  padding-bottom: 4px;
  border-bottom: 2px solid #4f8ef7;
}

.tmpl-modern .r-item {
  margin-bottom: 12px;
}

.tmpl-modern .r-item-title {
  font-size: 0.86rem;
  font-weight: 700;
  color: #1a1a2e;
}

.tmpl-modern .r-item-sub {
  font-size: 0.78rem;
  color: #4f8ef7;
}

.tmpl-modern .r-item-date {
  font-size: 0.7rem;
  color: #888;
}

.tmpl-modern .r-item-desc {
  font-size: 0.76rem;
  color: #444;
  line-height: 1.5;
}

.tmpl-modern .r-item-desc ul {
  padding-left: 14px;
  margin-top: 4px;
}

.tmpl-modern .skill-tag {
  display: block;
  padding: 5px 8px;
  margin-bottom: 4px;
  background: #fff;
  border-radius: 4px;
  border-left: 3px solid #4f8ef7;
  font-size: 0.76rem;
  color: #333;
}

.tmpl-modern .r-summary {
  font-size: 0.8rem;
  color: #444;
  line-height: 1.6;
  margin-bottom: 14px;
}

/* --- BOLD Template --- */
.tmpl-bold .r-header {
  background: #f7c948;
  padding: 28px 32px;
}

.tmpl-bold .r-name {
  font-size: 2.2rem;
  font-weight: 900;
  color: #1a1a2e;
  margin-bottom: 4px;
}

.tmpl-bold .r-title {
  font-size: 0.9rem;
  color: #1a1a2e;
  font-weight: 700;
  margin-bottom: 12px;
}

.tmpl-bold .r-contact {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 0.78rem;
  color: #333;
}

.tmpl-bold .r-body {
  padding: 20px;
}

.tmpl-bold .r-section {
  margin-bottom: 18px;
}

.tmpl-bold .r-section-title {
  font-size: 1rem;
  font-weight: 900;
  color: #1a1a2e;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 10px;
  padding: 6px 12px;
  background: #f7c948;
  border-radius: 4px;
}

.tmpl-bold .r-item {
  margin-bottom: 10px;
  padding-left: 12px;
  border-left: 3px solid #f7c948;
}

.tmpl-bold .r-item-title {
  font-size: 0.88rem;
  font-weight: 800;
  color: #1a1a2e;
}

.tmpl-bold .r-item-sub {
  font-size: 0.78rem;
  color: #555;
}

.tmpl-bold .r-item-date {
  font-size: 0.7rem;
  color: #888;
}

.tmpl-bold .r-item-desc {
  font-size: 0.78rem;
  color: #333;
  line-height: 1.5;
}

.tmpl-bold .r-item-desc ul {
  padding-left: 14px;
  margin-top: 4px;
}

.tmpl-bold .skill-tag {
  display: inline-block;
  padding: 3px 8px;
  background: #1a1a2e;
  border-radius: 4px;
  font-size: 0.7rem;
  color: #f7c948;
  margin: 2px;
}

.tmpl-bold .r-summary {
  font-size: 0.82rem;
  color: #333;
  line-height: 1.6;
  margin-bottom: 14px;
}

/* ===== ATS BREAKDOWN ===== */
.ats-breakdown {
  padding: 16px 20px;
  border-top: 1px solid var(--border);
  background: var(--card2);
}

.ats-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 12px;
}

.ats-items {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ats-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ats-item-label {
  font-size: 0.75rem;
  color: var(--muted);
  width: 120px;
  flex-shrink: 0;
}

.ats-item-bar {
  flex: 1;
  height: 5px;
  background: var(--card);
  border-radius: 3px;
  overflow: hidden;
}

.ats-item-fill {
  height: 100%;
  border-radius: 3px;
  transition: width 0.6s ease;
}

.ats-item-val {
  font-size: 0.72rem;
  font-weight: 700;
  width: 32px;
  text-align: right;
}

.preview-actions {
  display: flex;
  gap: 10px;
  padding: 14px 20px;
  border-top: 1px solid var(--border);
  background: var(--card2);
}

.btn-outline.sm {
  font-size: 0.82rem;
  padding: 8px 14px;
}

/* ===== MODAL ===== */
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(0, 0, 0, 0.7);
  display: none;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(8px);
}

.modal-overlay.open {
  display: flex;
}

.modal {
  background: var(--card);
  border: 1px solid var(--border2);
  border-radius: var(--radius-lg);
  width: min(560px, 90vw);
  box-shadow: var(--shadow-lg);
  animation: slideUp 0.3s ease;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid var(--border);
}

.modal-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-head);
  font-size: 1.05rem;
  font-weight: 700;
}

.modal-title i {
  color: var(--blue);
}

.modal-close {
  background: none;
  border: none;
  color: var(--muted);
  font-size: 1.4rem;
  cursor: pointer;
  transition: var(--transition);
  line-height: 1;
}

.modal-close:hover {
  color: var(--text);
}

.modal-body {
  padding: 24px;
}

.ai-thinking {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 20px;
}

.ai-dots {
  display: flex;
  gap: 8px;
}

.ai-dots span {
  width: 10px;
  height: 10px;
  background: var(--blue);
  border-radius: 50%;
  animation: dotBounce 1.2s ease-in-out infinite;
}

.ai-dots span:nth-child(2) {
  animation-delay: 0.2s;
}

.ai-dots span:nth-child(3) {
  animation-delay: 0.4s;
}

.ai-thinking p {
  color: var(--muted);
  font-size: 0.9rem;
}

.ai-output {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 16px;
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--text);
  margin-bottom: 14px;
  max-height: 300px;
  overflow-y: auto;
  white-space: pre-wrap;
}

/* ===== TOAST ===== */
.toast {
  position: fixed;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%) translateY(20px);
  background: var(--card);
  border: 1px solid var(--border2);
  border-radius: 8px;
  padding: 12px 22px;
  font-size: 0.88rem;
  color: var(--text);
  box-shadow: var(--shadow);
  opacity: 0;
  transition: all 0.3s ease;
  pointer-events: none;
  z-index: 300;
  white-space: nowrap;
}

.toast.show {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

/* ===== ANIMATIONS ===== */
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes dotBounce {

  0%,
  60%,
  100% {
    transform: translateY(0);
  }

  30% {
    transform: translateY(-8px);
  }
}

/* ===== PRINT STYLES ===== */
@media print {
  body * {
    visibility: hidden;
  }

  .resume-wrapper,
  .resume-wrapper * {
    visibility: visible;
  }

  .resume-wrapper {
    position: fixed;
    inset: 0;
    z-index: 9999;
  }
}

/* ===== RESPONSIVE ===== */
@media (max-width: 1024px) {
  .builder-body {
    grid-template-columns: 1fr;
  }

  .preview-panel {
    position: static;
  }

  .hero {
    padding: 100px 30px 60px;
    flex-direction: column;
  }

  .hero-preview {
    display: none;
  }
}

@media (max-width: 768px) {
  .navbar {
    padding: 0 16px;
  }

  .nav-stats {
    display: none;
  }

  .hero {
    padding: 90px 20px 50px;
  }

  .features {
    padding: 60px 20px;
  }

  .builder-section {
    padding: 60px 16px;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .field.full {
    grid-column: 1;
  }
}

/* ============================================================
   NEW ADDITIONS — 6 AI Features
   Paste at the BOTTOM of style.css
   ============================================================ */

/* ── AI SHOWCASE SECTION ── */
.ai-showcase {
  padding: 80px 60px;
  text-align: center;
}

.ai-cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 18px;
  max-width: 1100px;
  margin: 0 auto;
}

.ai-feat-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 26px 24px;
  text-align: left;
  cursor: pointer;
  transition: var(--transition);
  position: relative;
  overflow: hidden;
}

.ai-feat-card::before {
  content: '';
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: var(--transition);
  border-radius: var(--radius-lg);
}

.ai-feat-card:hover {
  transform: translateY(-4px);
}

.ai-feat-card.c-blue::before {
  background: linear-gradient(135deg, rgba(79, 142, 247, .06), transparent);
}

.ai-feat-card.c-green::before {
  background: linear-gradient(135deg, rgba(52, 211, 153, .06), transparent);
}

.ai-feat-card.c-purple::before {
  background: linear-gradient(135deg, rgba(167, 139, 250, .06), transparent);
}

.ai-feat-card.c-pink::before {
  background: linear-gradient(135deg, rgba(255, 107, 181, .06), transparent);
}

.ai-feat-card.c-orange::before {
  background: linear-gradient(135deg, rgba(251, 146, 60, .06), transparent);
}

.ai-feat-card.c-cyan::before {
  background: linear-gradient(135deg, rgba(34, 211, 238, .06), transparent);
}

.ai-feat-card:hover::before {
  opacity: 1;
}

.ai-feat-card:hover.c-blue {
  border-color: rgba(79, 142, 247, .4);
}

.ai-feat-card:hover.c-green {
  border-color: rgba(52, 211, 153, .4);
}

.ai-feat-card:hover.c-purple {
  border-color: rgba(167, 139, 250, .4);
}

.ai-feat-card:hover.c-pink {
  border-color: rgba(255, 107, 181, .4);
}

.ai-feat-card:hover.c-orange {
  border-color: rgba(251, 146, 60, .4);
}

.ai-feat-card:hover.c-cyan {
  border-color: rgba(34, 211, 238, .4);
}

.afc-icon {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  margin-bottom: 14px;
  position: relative;
  z-index: 1;
}

.afc-icon.blue {
  background: rgba(79, 142, 247, .15);
  color: var(--blue);
}

.afc-icon.green {
  background: rgba(52, 211, 153, .15);
  color: var(--green);
}

.afc-icon.purple {
  background: rgba(167, 139, 250, .15);
  color: var(--purple);
}

.afc-icon.pink {
  background: rgba(255, 107, 181, .15);
  color: #ff6bb5;
}

.afc-icon.orange {
  background: rgba(251, 146, 60, .15);
  color: var(--orange);
}

.afc-icon.cyan {
  background: rgba(34, 211, 238, .15);
  color: var(--cyan);
}

.ai-feat-card h3 {
  font-family: var(--font-head);
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 8px;
  position: relative;
  z-index: 1;
}

.ai-feat-card p {
  color: var(--muted);
  font-size: .84rem;
  line-height: 1.5;
  position: relative;
  z-index: 1;
}

.afc-try {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 12px;
  font-size: .78rem;
  font-weight: 700;
  color: var(--blue);
  position: relative;
  z-index: 1;
}

/* ── OVERLAY ── */
.ai-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, .65);
  z-index: 290;
  display: none;
  backdrop-filter: blur(5px);
}

.ai-overlay.open {
  display: block;
}

/* ── AI DRAWER (Right Panel) ── */
.ai-drawer {
  position: fixed;
  right: 0;
  top: 0;
  bottom: 0;
  width: min(520px, 95vw);
  background: var(--bg2);
  border-left: 1px solid var(--border2);
  z-index: 300;
  transform: translateX(100%);
  transition: .35s cubic-bezier(.4, 0, .2, 1);
  display: flex;
  flex-direction: column;
}

.ai-drawer.open {
  transform: translateX(0);
}

.aid-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 22px;
  border-bottom: 1px solid var(--border);
  background: var(--card);
  flex-shrink: 0;
}

.aid-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-head);
  font-size: 1rem;
  font-weight: 700;
}

.aid-title i {
  color: var(--blue);
}

.aid-close {
  background: none;
  border: none;
  color: var(--muted);
  font-size: 1.4rem;
  cursor: pointer;
  transition: var(--transition);
  line-height: 1;
}

.aid-close:hover {
  color: var(--text);
}

.aid-tabs {
  display: flex;
  overflow-x: auto;
  padding: 0 22px;
  border-bottom: 1px solid var(--border);
  background: var(--card);
  flex-shrink: 0;
  gap: 0;
}

.aid-tabs::-webkit-scrollbar {
  height: 0;
}

.aid-tab {
  padding: 11px 14px;
  font-size: .76rem;
  font-weight: 600;
  color: var(--muted);
  cursor: pointer;
  border-bottom: 2px solid transparent;
  white-space: nowrap;
  transition: var(--transition);
}

.aid-tab.active {
  color: var(--blue);
  border-bottom-color: var(--blue);
}

.aid-tab:hover {
  color: var(--text);
}

.aid-body {
  flex: 1;
  overflow-y: auto;
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.aid-sec {
  display: none;
  flex-direction: column;
  gap: 11px;
}

.aid-sec.active {
  display: flex;
}

.aid-label {
  font-size: .76rem;
  font-weight: 700;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: .05em;
}

.aid-input {
  background: var(--card);
  border: 1px solid var(--border2);
  border-radius: 8px;
  padding: 10px 13px;
  color: var(--text);
  font-family: var(--font-body);
  font-size: .86rem;
  width: 100%;
  transition: var(--transition);
  resize: vertical;
}

.aid-input:focus {
  outline: none;
  border-color: var(--blue);
  box-shadow: 0 0 0 3px rgba(79, 142, 247, .12);
}

.aid-run {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 20px;
  background: var(--grad);
  border: none;
  border-radius: 9px;
  color: #fff;
  font-family: var(--font-body);
  font-size: .9rem;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition);
  width: 100%;
}

.aid-run:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 24px rgba(79, 142, 247, .3);
}

.roast-btn {
  background: linear-gradient(135deg, #f87171, #fb923c) !important;
}

.linkedin-btn {
  background: linear-gradient(135deg, #0077b5, #4b7ff7) !important;
}

.aid-thinking {
  display: none;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 16px;
}

.aid-dots {
  display: flex;
  gap: 7px;
}

.aid-dots span {
  width: 9px;
  height: 9px;
  background: var(--blue);
  border-radius: 50%;
  animation: dotB 1.2s ease-in-out infinite;
}

.aid-dots span:nth-child(2) {
  animation-delay: .2s;
}

.aid-dots span:nth-child(3) {
  animation-delay: .4s;
}

.aid-thinking p {
  color: var(--muted);
  font-size: .85rem;
}

@keyframes dotB {

  0%,
  60%,
  100% {
    transform: translateY(0);
  }

  30% {
    transform: translateY(-8px);
  }
}

.aid-result {
  display: none;
  flex-direction: column;
  gap: 10px;
}

.aid-output {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 14px;
  font-size: .84rem;
  line-height: 1.6;
  color: var(--text);
  max-height: 340px;
  overflow-y: auto;
  white-space: pre-wrap;
}

.aid-apply {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 10px 18px;
  background: var(--grad);
  border: none;
  border-radius: 8px;
  color: #fff;
  font-family: var(--font-body);
  font-size: .86rem;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition);
}

.aid-apply:hover {
  transform: translateY(-1px);
}

/* JD Score UI */
.jd-score-wrap {
  text-align: center;
  padding: 14px 0;
  border-bottom: 1px solid var(--border);
  margin-bottom: 10px;
}

.jd-score-num {
  font-family: var(--font-head);
  font-size: 3.5rem;
  font-weight: 800;
}

.jd-score-lbl {
  font-size: .78rem;
  color: var(--muted);
}

.kw-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}

.kw-title {
  font-size: .72rem;
  font-weight: 700;
  color: var(--muted);
  text-transform: uppercase;
}

.kw {
  padding: 3px 9px;
  border-radius: 20px;
  font-size: .72rem;
  font-weight: 700;
}

.kw.match {
  background: rgba(52, 211, 153, .15);
  color: var(--green);
  border: 1px solid rgba(52, 211, 153, .3);
}

.kw.missing {
  background: rgba(248, 113, 113, .12);
  color: var(--red);
  border: 1px solid rgba(248, 113, 113, .3);
}

/* Roast warning box */
.roast-warn {
  background: rgba(248, 113, 113, .1);
  border: 1px solid rgba(248, 113, 113, .25);
  border-radius: 8px;
  padding: 12px;
  font-size: .82rem;
  color: var(--red);
  line-height: 1.5;
}

/* Responsive */
@media (max-width: 768px) {
  .ai-showcase {
    padding: 60px 20px;
  }

  .ai-drawer {
    width: 100%;
  }
}

/* ============================================================
   COMPANY INTELLIGENCE AI — New CSS
   Paste at the BOTTOM of style.css
   ============================================================ */

/* Step badge */
.cstep-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  background: rgba(79, 142, 247, .12);
  border: 1px solid rgba(79, 142, 247, .25);
  border-radius: 20px;
  font-size: .72rem;
  font-weight: 700;
  color: var(--blue);
  margin-bottom: 14px;
}

/* Company found info box */
.company-found {
  background: var(--card);
  border: 1px solid rgba(52, 211, 153, .25);
  border-radius: 10px;
  padding: 14px 16px;
  margin-bottom: 4px;
}

.company-found .cf-name {
  font-family: var(--font-head);
  font-size: 1rem;
  font-weight: 700;
  color: var(--green);
  margin-bottom: 4px;
}

.company-found .cf-meta {
  font-size: .78rem;
  color: var(--muted);
  line-height: 1.5;
}

/* PDF Upload Area */
.pdf-upload-area {
  border: 2px dashed var(--border2);
  border-radius: 12px;
  padding: 28px 20px;
  text-align: center;
  cursor: pointer;
  transition: var(--transition);
  background: var(--card);
}

.pdf-upload-area:hover {
  border-color: var(--blue);
  background: rgba(79, 142, 247, .05);
}

.pdf-upload-area i {
  font-size: 2rem;
  color: var(--red);
  margin-bottom: 10px;
  display: block;
}

.pdf-upload-area p {
  font-size: .88rem;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 4px;
}

.pdf-upload-area span {
  font-size: .76rem;
  color: var(--muted);
}

/* PDF upload status */
.pdf-status {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: rgba(52, 211, 153, .1);
  border: 1px solid rgba(52, 211, 153, .25);
  border-radius: 8px;
  font-size: .84rem;
  color: var(--green);
  font-weight: 600;
}

/* Skip button */
.btn-skip {
  background: transparent;
  border: 1px solid var(--border2);
  border-radius: 8px;
  padding: 9px 16px;
  color: var(--muted);
  font-family: var(--font-body);
  font-size: .82rem;
  cursor: pointer;
  transition: var(--transition);
  width: 100%;
  text-align: center;
}

.btn-skip:hover {
  color: var(--text);
  border-color: var(--blue);
}

/* Result Tabs */
.result-tabs {
  display: flex;
  gap: 0;
  border-bottom: 1px solid var(--border);
  margin-bottom: 14px;
  overflow-x: auto;
}

.result-tabs::-webkit-scrollbar {
  height: 0;
}

.rtab {
  padding: 8px 14px;
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  color: var(--muted);
  font-family: var(--font-body);
  font-size: .75rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: var(--transition);
}

.rtab.active {
  color: var(--blue);
  border-bottom-color: var(--blue);
}

.rtab:hover {
  color: var(--text);
}

/* Result Panels */
.result-panel {
  display: none;
}

.result-panel.active {
  display: block;
}

/* Skill Gap Score */
.gap-score-wrap {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px;
  background: var(--card);
  border-radius: 10px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.gap-score-circle {
  position: relative;
  width: 70px;
  height: 70px;
  flex-shrink: 0;
}

.gap-score-circle svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.gap-ring-bg {
  fill: none;
  stroke: var(--card2);
  stroke-width: 8;
}

.gap-ring-fill {
  fill: none;
  stroke-width: 8;
  stroke-linecap: round;
  stroke-dasharray: 251.2;
  transition: stroke-dashoffset 1s ease;
}

.gap-score-num {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-family: var(--font-head);
  font-size: 1rem;
  font-weight: 800;
}

.gap-score-info {
  flex: 1;
}

.gap-score-title {
  font-family: var(--font-head);
  font-size: .95rem;
  font-weight: 700;
  margin-bottom: 4px;
}

.gap-score-sub {
  font-size: .78rem;
  color: var(--muted);
}

/* Language Tags */
.lang-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.lang-tag {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: .78rem;
  font-weight: 700;
}

.lang-tag.must {
  background: rgba(79, 142, 247, .15);
  color: var(--blue);
  border: 1px solid rgba(79, 142, 247, .3);
}

.lang-tag.good {
  background: rgba(52, 211, 153, .12);
  color: var(--green);
  border: 1px solid rgba(52, 211, 153, .25);
}

.lang-tag.bonus {
  background: rgba(251, 191, 36, .12);
  color: var(--gold);
  border: 1px solid rgba(251, 191, 36, .25);
}

.lang-tag .lt-badge {
  font-size: .65rem;
  opacity: .8;
}

/* Result actions */
.result-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--border);
}

/* Drag & Drop highlight */
.pdf-upload-area.dragover {
  border-color: var(--blue);
  background: rgba(79, 142, 247, .08);
  transform: scale(1.01);
}

/* ════════════════════════════════════════════════════
   FEATURE 1 — PROFILE PHOTO UPLOAD
   ════════════════════════════════════════════════════ */

.photo-upload-wrap {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 16px;
  background: var(--bg2);
  border: 1px solid var(--border2);
  border-radius: 12px;
}

.photo-preview {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: var(--card2);
  border: 2px dashed var(--border2);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  cursor: pointer;
  overflow: hidden;
  flex-shrink: 0;
  transition: var(--transition);
}

.photo-preview:hover {
  border-color: var(--blue);
}

.photo-preview i {
  font-size: 2rem;
  color: var(--muted);
}

.photo-preview span {
  font-size: .65rem;
  color: var(--muted);
}

.photo-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}

.photo-upload-info {
  flex: 1;
}

.photo-upload-info p {
  font-size: .88rem;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 4px;
}

.photo-upload-info span {
  font-size: .74rem;
  color: var(--muted);
  display: block;
  margin-bottom: 10px;
}

.photo-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  background: rgba(79, 142, 247, .12);
  border: 1px solid rgba(79, 142, 247, .3);
  border-radius: 7px;
  color: var(--blue);
  font-family: var(--font-body);
  font-size: .8rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
}

.photo-btn:hover {
  background: rgba(79, 142, 247, .2);
}

.photo-remove-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  background: rgba(248, 113, 113, .1);
  border: 1px solid rgba(248, 113, 113, .25);
  border-radius: 7px;
  color: var(--red);
  font-family: var(--font-body);
  font-size: .8rem;
  cursor: pointer;
  transition: var(--transition);
  margin-left: 8px;
}

/* Photo in resume templates */
.r-photo {
  width: 75px;
  height: 75px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #2563eb;
  flex-shrink: 0;
}

.r-photo-placeholder {
  width: 75px;
  height: 75px;
  border-radius: 50%;
  background: #e8ecf8;
  border: 3px solid #2563eb;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  color: #2563eb;
  flex-shrink: 0;
}


/* ════════════════════════════════════════════════════
   FEATURE 2 — IT KEYWORD SUGGESTER
   ════════════════════════════════════════════════════ */

.keyword-suggester {
  margin-top: 20px;
  background: var(--card2);
  border: 1px solid var(--border2);
  border-radius: 14px;
  padding: 20px;
}

.ks-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.ks-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-head);
  font-size: .95rem;
  font-weight: 700;
}

.ks-title i {
  color: var(--gold);
}

.ks-badge {
  padding: 3px 10px;
  background: rgba(52, 211, 153, .12);
  border: 1px solid rgba(52, 211, 153, .25);
  border-radius: 20px;
  font-size: .7rem;
  font-weight: 700;
  color: var(--green);
}

.ks-role-select select {
  width: 100%;
  margin-bottom: 14px;
}

.ks-section {
  margin-bottom: 12px;
}

.ks-sec-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: .75rem;
  font-weight: 700;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: .05em;
  margin-bottom: 8px;
}

.ks-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}

.ks-dot.must {
  background: var(--red);
}

.ks-dot.good {
  background: var(--green);
}

.ks-dot.trending {
  background: var(--gold);
}

.ks-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.ks-tag {
  padding: 4px 10px;
  border-radius: 6px;
  font-size: .75rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  display: flex;
  align-items: center;
  gap: 5px;
  user-select: none;
}

.ks-tag.must {
  background: rgba(248, 113, 113, .12);
  border: 1px solid rgba(248, 113, 113, .3);
  color: var(--red);
}

.ks-tag.good {
  background: rgba(52, 211, 153, .12);
  border: 1px solid rgba(52, 211, 153, .25);
  color: var(--green);
}

.ks-tag.trending {
  background: rgba(251, 191, 36, .1);
  border: 1px solid rgba(251, 191, 36, .25);
  color: var(--gold);
}

.ks-tag.added {
  opacity: .5;
  cursor: default;
  text-decoration: line-through;
}

.ks-tag:not(.added):hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(0, 0, 0, .2);
}

.ks-actions {
  display: flex;
  gap: 8px;
  margin-top: 14px;
  flex-wrap: wrap;
}

.ks-add-all {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  background: var(--grad);
  border: none;
  border-radius: 8px;
  color: #fff;
  font-family: var(--font-body);
  font-size: .8rem;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition);
}

.ks-add-all:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 16px rgba(79, 142, 247, .3);
}

.ks-ai-suggest {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  background: rgba(167, 139, 250, .12);
  border: 1px solid rgba(167, 139, 250, .3);
  border-radius: 8px;
  color: var(--purple);
  font-family: var(--font-body);
  font-size: .8rem;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition);
}

.ks-result {
  margin-top: 14px;
  padding: 14px;
  background: var(--bg2);
  border-radius: 10px;
  border: 1px solid var(--border);
}

.ks-result-title {
  font-size: .8rem;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 7px;
}


/* ════════════════════════════════════════════════════
   FEATURE 3 — GRAMMAR CHECKER
   ════════════════════════════════════════════════════ */

.grammar-btn {
  margin-top: 8px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 16px;
  background: rgba(52, 211, 153, .1);
  border: 1px solid rgba(52, 211, 153, .25);
  border-radius: 8px;
  color: var(--green);
  font-family: var(--font-body);
  font-size: .82rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
}

.grammar-btn:hover {
  background: rgba(52, 211, 153, .18);
}

.grammar-result {
  margin-top: 12px;
  background: var(--card2);
  border: 1px solid var(--border2);
  border-radius: 12px;
  padding: 16px;
}

.gr-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-head);
  font-size: .9rem;
  font-weight: 700;
  margin-bottom: 14px;
}

.gr-header i {
  color: var(--green);
}

.gr-score-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px;
  background: var(--bg2);
  border-radius: 10px;
  margin-bottom: 14px;
}

.gr-score {
  font-family: var(--font-head);
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--green);
  min-width: 60px;
  text-align: center;
}

.gr-score-info {
  flex: 1;
}

.gr-score-info>div:first-child {
  font-weight: 700;
  font-size: .88rem;
  margin-bottom: 3px;
}

.gr-score-sub {
  font-size: .74rem;
  color: var(--muted);
}

.gr-issues {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 250px;
  overflow-y: auto;
  margin-bottom: 12px;
}

.gr-issue {
  padding: 10px 12px;
  background: var(--bg2);
  border-radius: 8px;
  border-left: 3px solid var(--red);
}

.gr-issue.suggestion {
  border-left-color: var(--gold);
}

.gr-issue.ok {
  border-left-color: var(--green);
}

.gi-type {
  font-size: .68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .05em;
  margin-bottom: 4px;
}

.gr-issue .gi-type {
  color: var(--red);
}

.gr-issue.suggestion .gi-type {
  color: var(--gold);
}

.gr-issue.ok .gi-type {
  color: var(--green);
}

.gi-original {
  font-size: .8rem;
  color: var(--text);
  margin-bottom: 3px;
}

.gi-original span {
  background: rgba(248, 113, 113, .2);
  color: var(--red);
  padding: 1px 4px;
  border-radius: 3px;
  font-weight: 600;
}

.gi-fix {
  font-size: .78rem;
  color: var(--green);
}

.gi-fix span {
  background: rgba(52, 211, 153, .15);
  padding: 1px 4px;
  border-radius: 3px;
  font-weight: 600;
}

.gr-apply-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 9px 16px;
  background: var(--grad);
  border: none;
  border-radius: 8px;
  color: #fff;
  font-family: var(--font-body);
  font-size: .84rem;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition);
  width: 100%;
}

.gr-apply-btn:hover {
  transform: translateY(-1px);
}


/* ════════════════════════════════════════════════════
   FEATURE 4 — LIVE INTERVIEW MODAL
   ════════════════════════════════════════════════════ */

.interview-modal {
  position: fixed;
  inset: 0;
  z-index: 500;
  background: rgba(0, 0, 0, .95);
  display: none;
  align-items: stretch;
  backdrop-filter: blur(10px);
}

.interview-modal.open {
  display: flex;
}

.im-wrap {
  width: 100%;
  display: flex;
  flex-direction: column;
}

.im-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 24px;
  background: var(--card);
  border-bottom: 1px solid var(--border2);
  flex-shrink: 0;
  flex-wrap: wrap;
}

.im-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-head);
  font-size: 1rem;
  font-weight: 700;
  flex-shrink: 0;
}

.im-live-dot {
  width: 10px;
  height: 10px;
  background: var(--red);
  border-radius: 50%;
  animation: blink 1s ease infinite;
}

.im-stats {
  display: flex;
  gap: 20px;
  flex: 1;
  justify-content: center;
  flex-wrap: wrap;
}

.im-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.im-stat i {
  color: var(--muted);
  font-size: .75rem;
}

.im-stat span {
  font-family: var(--font-head);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--cyan);
}

.im-stat label {
  font-size: .62rem;
  color: var(--muted);
}

.im-close {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  background: rgba(248, 113, 113, .12);
  border: 1px solid rgba(248, 113, 113, .3);
  border-radius: 8px;
  color: var(--red);
  font-family: var(--font-body);
  font-size: .82rem;
  cursor: pointer;
  transition: var(--transition);
  flex-shrink: 0;
}

.im-body {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  flex: 1;
  overflow: hidden;
}

.im-left {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  border-right: 1px solid var(--border);
  background: #000;
}

.im-camera-wrap {
  position: relative;
  flex: 1;
  background: #0a0a0a;
  border-radius: 12px;
  overflow: hidden;
  min-height: 300px;
}

#interviewVideo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;
  transform: scaleX(-1);
}

#faceCanvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  transform: scaleX(-1);
}

.face-indicator {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.fi-box {
  position: absolute;
  border: 2px solid var(--green);
  border-radius: 4px;
  transition: all .1s ease;
  display: none;
  box-shadow: 0 0 20px rgba(52, 211, 153, .4);
}

.camera-overlay {
  position: absolute;
  bottom: 10px;
  left: 10px;
  right: 10px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.co-metric {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(0, 0, 0, .6);
  border-radius: 6px;
  padding: 5px 8px;
  backdrop-filter: blur(4px);
}

.co-bar {
  flex: 1;
  height: 4px;
  background: rgba(255, 255, 255, .1);
  border-radius: 2px;
  overflow: hidden;
}

.co-fill {
  height: 100%;
  background: var(--blue);
  border-radius: 2px;
  transition: width .3s ease;
}

.co-fill.green {
  background: var(--green);
}

.co-fill.purple {
  background: var(--purple);
}

.co-metric span {
  font-size: .65rem;
  color: rgba(255, 255, 255, .7);
  white-space: nowrap;
}

.recording-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background: rgba(248, 113, 113, .9);
  border-radius: 20px;
  font-size: .72rem;
  font-weight: 700;
  color: #fff;
}

.rec-dot {
  width: 7px;
  height: 7px;
  background: #fff;
  border-radius: 50%;
  animation: blink 1s ease infinite;
}

.audio-visualizer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  height: 36px;
  background: var(--card);
  border-radius: 8px;
  padding: 0 12px;
}

.av-bar {
  width: 4px;
  background: var(--blue);
  border-radius: 2px;
  height: 6px;
  transition: height .1s ease;
}

.im-controls {
  display: flex;
  gap: 8px;
}

.imc-btn {
  flex: 1;
  padding: 10px 8px;
  border: none;
  border-radius: 9px;
  font-family: var(--font-body);
  font-size: .8rem;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

.imc-btn:disabled {
  opacity: .4;
  cursor: not-allowed;
}

.imc-btn.start {
  background: var(--green);
  color: #fff;
}

.imc-btn.mic {
  background: var(--blue);
  color: #fff;
}

.imc-btn.mic.active {
  background: var(--red);
  animation: pulse-btn .8s ease infinite;
}

.imc-btn.next {
  background: var(--card2);
  color: var(--muted);
  border: 1px solid var(--border2);
}

.imc-btn.submit {
  background: var(--grad);
  color: #fff;
}

@keyframes pulse-btn {

  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(248, 113, 113, .4);
  }

  50% {
    box-shadow: 0 0 0 8px rgba(248, 113, 113, 0);
  }
}

/* Right panel */
.im-right {
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  padding: 20px;
  background: var(--ink2);
}

.im-setup {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-align: center;
  max-width: 440px;
  margin: 0 auto;
  padding: 20px 0;
}

.setup-icon {
  font-size: 3rem;
}

.im-setup h3 {
  font-family: var(--font-head);
  font-size: 1.2rem;
  font-weight: 700;
}

.im-setup>p {
  color: var(--muted);
  font-size: .88rem;
}

.setup-list {
  list-style: none;
  text-align: left;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.setup-list li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: .84rem;
  color: var(--muted);
}

.setup-list li i {
  color: var(--green);
  font-size: .78rem;
}

.setup-options {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: var(--card);
  border-radius: 10px;
  padding: 14px;
}

.so-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.so-row label {
  font-size: .8rem;
  color: var(--muted);
  font-weight: 600;
  flex-shrink: 0;
}

.so-row select {
  flex: 1;
}

.setup-start-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px 24px;
  background: var(--grad);
  border: none;
  border-radius: 10px;
  color: #fff;
  font-family: var(--font-body);
  font-size: .95rem;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition);
  width: 100%;
  box-shadow: 0 4px 20px rgba(79, 142, 247, .3);
}

.setup-start-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 28px rgba(79, 142, 247, .4);
}

.im-progress {
  margin-bottom: 16px;
}

.imp-text {
  font-size: .78rem;
  color: var(--muted);
  margin-bottom: 6px;
}

.imp-bar {
  height: 4px;
  background: var(--card2);
  border-radius: 2px;
  overflow: hidden;
}

.imp-fill {
  height: 100%;
  background: var(--grad);
  border-radius: 2px;
  transition: width .4s ease;
}

.im-question {
  background: var(--card);
  border-radius: 12px;
  padding: 18px;
  margin-bottom: 14px;
  border: 1px solid var(--border2);
}

.iq-category {
  display: inline-block;
  padding: 3px 10px;
  background: rgba(79, 142, 247, .12);
  border: 1px solid rgba(79, 142, 247, .25);
  border-radius: 20px;
  font-size: .7rem;
  color: var(--blue);
  font-weight: 700;
  margin-bottom: 10px;
}

.iq-text {
  font-size: .95rem;
  line-height: 1.6;
  color: var(--text);
  font-weight: 500;
  margin-bottom: 10px;
}

.iq-audio-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: .78rem;
  color: var(--cyan);
  cursor: pointer;
  font-weight: 600;
  transition: var(--transition);
}

.iq-audio-btn:hover {
  opacity: .8;
}

.im-transcript {
  background: var(--card);
  border-radius: 10px;
  padding: 14px;
  margin-bottom: 12px;
  border: 1px solid var(--border);
}

.imt-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: .74rem;
  font-weight: 700;
  color: var(--muted);
  text-transform: uppercase;
  margin-bottom: 8px;
}

.imt-text {
  font-size: .85rem;
  line-height: 1.6;
  color: var(--text);
  min-height: 60px;
  font-style: italic;
}

.imt-status {
  font-size: .72rem;
  color: var(--green);
  margin-top: 6px;
  font-weight: 600;
}

.im-realtime {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.irt-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  background: var(--card);
  border-radius: 7px;
  font-size: .78rem;
  color: var(--muted);
}

.irt-item i {
  color: var(--blue);
  width: 14px;
}

.irt-item.good {
  color: var(--green);
}

.irt-item.bad {
  color: var(--red);
}

/* Feedback panel */
.if-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 30px;
  text-align: center;
}

.if-loading p {
  color: var(--muted);
  font-size: .88rem;
}

.if-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.if-scores {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.ifs-item {
  background: var(--card);
  border-radius: 10px;
  padding: 12px 8px;
  text-align: center;
}

.ifs-num {
  font-family: var(--font-head);
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--cyan);
}

.ifs-label {
  font-size: .64rem;
  color: var(--muted);
  margin-top: 3px;
}

.if-comparison {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.ifc-section {
  background: var(--card);
  border-radius: 10px;
  padding: 12px;
}

.ifc-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: .74rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.ifc-section.your .ifc-label {
  color: var(--blue);
}

.ifc-section.ideal .ifc-label {
  color: var(--gold);
}

.ifc-text {
  font-size: .78rem;
  color: var(--muted);
  line-height: 1.5;
}

.if-suggestions {
  background: var(--card);
  border-radius: 10px;
  padding: 14px;
}

.ifs-tip {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 6px 0;
  border-bottom: 1px solid var(--border);
  font-size: .8rem;
}

.ifs-tip:last-child {
  border: none;
}

.ifs-tip i {
  color: var(--gold);
  margin-top: 2px;
}

.if-next-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  background: var(--grad);
  border: none;
  border-radius: 10px;
  color: #fff;
  font-family: var(--font-body);
  font-size: .92rem;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition);
}

.if-next-btn:hover {
  transform: translateY(-1px);
}

/* Final Report */
.im-report {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 10px;
}

.ir-title {
  font-family: var(--font-head);
  font-size: 1.4rem;
  font-weight: 800;
  text-align: center;
}

.ir-overall {
  background: var(--card);
  border-radius: 14px;
  padding: 20px;
  text-align: center;
}

.ir-breakdown {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.irb-item {
  background: var(--card);
  border-radius: 10px;
  padding: 14px;
  text-align: center;
}

.irb-num {
  font-family: var(--font-head);
  font-size: 2rem;
  font-weight: 800;
}

.irb-label {
  font-size: .75rem;
  color: var(--muted);
}

.ir-tips {
  background: var(--card);
  border-radius: 12px;
  padding: 16px;
}

.ir-actions {
  display: flex;
  gap: 10px;
}

.ir-btn {
  flex: 1;
  padding: 12px;
  border: none;
  border-radius: 9px;
  font-family: var(--font-body);
  font-size: .88rem;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
}

.ir-btn.primary {
  background: var(--grad);
  color: #fff;
}

.ir-btn.secondary {
  background: var(--card2);
  color: var(--muted);
  border: 1px solid var(--border2);
}

/* Responsive interview */
@media (max-width: 900px) {
  .im-body {
    grid-template-columns: 1fr;
  }

  .im-left {
    max-height: 350px;
  }

  .if-scores {
    grid-template-columns: repeat(2, 1fr);
  }

  .if-comparison {
    grid-template-columns: 1fr;
  }
}

/* ============================================================
   HYPERLINKS FEATURE — CSS
   Paste at BOTTOM of style.css
   ============================================================ */

/* LeetCode / GFG stats row */
.leet-stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-top: 8px;
}

@media(max-width:600px) {
  .leet-stats-row {
    grid-template-columns: 1fr 1fr;
  }
}

/* Coding Profile Card */
.coding-profile-card {
  background: var(--bg2);
  border: 1px solid var(--border2);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.cpc-platform {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: .78rem;
  font-weight: 700;
  flex-shrink: 0;
}

.cpc-platform.leetcode {
  background: rgba(255, 161, 22, .12);
  border: 1px solid rgba(255, 161, 22, .3);
  color: #ffa116;
}

.cpc-platform.gfg {
  background: rgba(52, 211, 153, .12);
  border: 1px solid rgba(52, 211, 153, .25);
  color: var(--green);
}

.cpc-preview {
  flex: 1;
  font-size: .82rem;
  color: var(--muted);
  line-height: 1.5;
}

.cpc-fetch-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  background: var(--card2);
  border: 1px solid var(--border2);
  border-radius: 8px;
  color: var(--muted);
  font-family: var(--font-body);
  font-size: .78rem;
  cursor: pointer;
  transition: var(--transition);
  flex-shrink: 0;
}

.cpc-fetch-btn:hover {
  color: var(--text);
  border-color: var(--blue);
}

/* Hyperlinks in resume */
.r-link {
  color: inherit;
  text-decoration: none;
  border-bottom: 1px dotted currentColor;
  cursor: pointer;
  transition: var(--transition);
}

.r-link:hover {
  opacity: .75;
  border-bottom-style: solid;
}

.r-link.leet {
  color: #ffa116 !important;
}

.r-link.gfg {
  color: #2f8d46 !important;
}

.r-link.li {
  color: #0077b5 !important;
}

.r-link.gh {
  color: #6e40c9 !important;
}

.r-link.edu {
  color: #2563eb !important;
}

/* Achievement badges in resume */
.r-coding-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}

.r-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 6px;
  font-size: .7rem;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  transition: var(--transition);
}

.r-badge:hover {
  transform: translateY(-1px);
}

.r-badge.leet {
  background: rgba(255, 161, 22, .1);
  color: #ffa116;
  border: 1px solid rgba(255, 161, 22, .25);
}

.r-badge.gfg {
  background: rgba(47, 141, 70, .1);
  color: #2f8d46;
  border: 1px solid rgba(47, 141, 70, .25);
}

/* Profile Modal */
.profile-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 400;
  background: rgba(0, 0, 0, .7);
  backdrop-filter: blur(8px);
  display: none;
}

.profile-modal-overlay.open {
  display: block;
}

.profile-modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) scale(.95);
  z-index: 410;
  width: min(600px, 94vw);
  max-height: 88vh;
  background: var(--card);
  border: 1px solid var(--border2);
  border-radius: 20px;
  box-shadow: 0 24px 72px rgba(0, 0, 0, .6);
  display: none;
  flex-direction: column;
  overflow: hidden;
  transition: transform .25s ease, opacity .25s ease;
  opacity: 0;
}

.profile-modal.open {
  display: flex;
  transform: translate(-50%, -50%) scale(1);
  opacity: 1;
}

.pm-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 22px;
  border-bottom: 1px solid var(--border);
  background: var(--card2);
  flex-shrink: 0;
}

.pm-title {
  font-family: var(--font-head);
  font-size: 1rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;
}

.pm-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pm-visit-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: var(--grad);
  border-radius: 8px;
  color: #fff;
  font-family: var(--font-body);
  font-size: .8rem;
  font-weight: 700;
  text-decoration: none;
  transition: var(--transition);
}

.pm-visit-btn:hover {
  opacity: .85;
}

.pm-close {
  background: none;
  border: none;
  color: var(--muted);
  font-size: 1.4rem;
  cursor: pointer;
  transition: var(--transition);
  line-height: 1;
}

.pm-close:hover {
  color: var(--text);
}

.pm-body {
  padding: 22px;
  overflow-y: auto;
  flex: 1;
}

/* Stats Grid in modal */
.pm-stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 12px;
  margin-bottom: 20px;
}

.pm-stat-card {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 14px 10px;
  text-align: center;
}

.pm-stat-num {
  font-family: var(--font-head);
  font-size: 1.8rem;
  font-weight: 800;
  margin-bottom: 4px;
}

.pm-stat-lbl {
  font-size: .7rem;
  color: var(--muted);
}

.pm-difficulty-bars {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
}

.pm-diff-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pm-diff-label {
  font-size: .78rem;
  font-weight: 700;
  width: 60px;
  flex-shrink: 0;
}

.pm-diff-bar {
  flex: 1;
  height: 8px;
  background: var(--card2);
  border-radius: 4px;
  overflow: hidden;
}

.pm-diff-fill {
  height: 100%;
  border-radius: 4px;
  transition: width .8s ease;
}

.pm-diff-val {
  font-size: .76rem;
  font-weight: 700;
  width: 35px;
  text-align: right;
  flex-shrink: 0;
}

.pm-info-section {
  background: var(--bg2);
  border-radius: 10px;
  padding: 14px;
  margin-bottom: 14px;
}

.pm-info-title {
  font-size: .76rem;
  font-weight: 700;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: .05em;
  margin-bottom: 10px;
}

.pm-info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
  border-bottom: 1px solid var(--border);
  font-size: .82rem;
}

.pm-info-row:last-child {
  border: none;
}

.pm-info-key {
  color: var(--muted);
}

.pm-info-val {
  font-weight: 700;
  color: var(--text);
}

.pm-no-data {
  text-align: center;
  padding: 30px;
  color: var(--muted);
  font-size: .88rem;
}

.pm-no-data i {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 12px;
  opacity: .4;
}

/* College/School link in resume */
.r-edu-link {
  cursor: pointer;
  border-bottom: 1px dotted #2563eb;
  color: inherit;
  text-decoration: none;
  transition: var(--transition);
}

.r-edu-link:hover {
  color: #2563eb;
}

/* ── DRIVE LINK FEATURE ── */
.drive-hint {
  font-size: .72rem;
  color: var(--muted);
  margin-top: 5px;
  display: flex;
  align-items: flex-start;
  gap: 5px;
  line-height: 1.5;
  padding: 8px 10px;
  background: rgba(79, 142, 247, .06);
  border: 1px solid rgba(79, 142, 247, .12);
  border-radius: 7px;
}

.drive-hint i {
  color: var(--blue);
  margin-top: 2px;
  flex-shrink: 0;
}

/* Drive link in resume preview */
.r-drive-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  background: rgba(66, 133, 244, .1);
  border: 1px solid rgba(66, 133, 244, .3);
  border-radius: 5px;
  font-size: .7rem;
  font-weight: 700;
  color: #4285f4;
  text-decoration: none;
  margin-top: 4px;
  cursor: pointer;
  transition: all .2s ease;
}

.r-drive-link:hover {
  background: rgba(66, 133, 244, .2);
  transform: translateY(-1px);
}

.r-drive-link img {
  width: 12px;
  height: 12px;
}

/* Drive link warning in form */
.drive-warning {
  font-size: .72rem;
  color: var(--red);
  margin-top: 4px;
  display: none;
  align-items: center;
  gap: 5px;
}

.drive-warning.show {
  display: flex;
}
