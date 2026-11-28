# Brag Plan: Aura Homoeos

## What is this app?
Aura Homoeos is a responsive, 3D-interactive clinic website for Dr. Jyoti Kanwat's constitutional homeopathic practice in Jaipur, built with Vite and Three.js with graceful SVG fallbacks.

## The angle
Medical clinic websites are usually sterile templates or cluttered directories. Aura Homoeos treats constitutional homeopathy like an editorial experience: warm cream paper (`#f6f3eb`), deep forest green (`#1f332a`), antique brass (`#86663d`), and a single shared Three.js canvas that anchors a botanical stem and apothecary glass bottles to the scroll—starting with one promise: *"Care that begins with listening."*

## Hook (first 2-3 seconds)
A warm cream editorial frame opens with the pulsing green status pill (`Dr. Jyoti Kanwat • Reg. 8955`) and the hero headline slamming in with italicized serif emphasis: **"Care that begins with *listening.*"** while the botanical plant and concentric brass rings gently orbit on the right.

## Key moments (the middle)
- **The 3 Pillars & Apothecary Visual:** "Your story is part of the conversation." Three numbered Roman-numeral pillar cards (`I. Root-Cause Focus`, `II. Gentle & Safe`, `III. Individualized Care`) slide in one by one on the beat grid alongside the rotating amber glass remedy bottle.
- **Constitutional Care for Chronic Conditions:** The 3 featured condition cards (`Metabolic Care — Diabetes`, `Cardiovascular — Blood Pressure`, `Lipid & Liver — High Cholesterol & Lipids`) deal in sequentially with their clinical bullet points and quick-tag pills (`Thyroid`, `Skin & Hair`, `Joint Pain`).
- **The Practitioner & Daily Access:** A rich dark-forest (`#1d3128`) contrast shift introducing **Dr. Jyoti Kanwat** (`B.H.M.S. | Reg. No. 8955`) alongside the unlabelled glass globule jar, transitioning to the daily Jaipur clinic hours (`Open Every Day • 9:30 AM – 12:30 PM & 7:00 PM – 9:00 PM`) and simulated click on `Book Consultation • 8003510073`.

## Outro / punchline
**"Aura Homoeos — A journey to better health."**
`16, Ratan Nagar, Dahar Ka Balaji, Sikar Road, Jaipur • Open Every Day`

## User flow worth showing
1. **Entry:** Landing on the editorial hero (`Care that begins with listening.`) with condition quick-tags (`Diabetes`, `Blood Pressure`, `Cholesterol`, `Thyroid`, `Skin & Hair`, `Joint Pain`) and floating botanical visual.
2. **Key Action:** Exploring the 3-pillar constitutional approach (`Root-Cause Focus`, `Gentle & Safe`, `Individualized Care`) and selecting a featured chronic care card (`Diabetes`, `Blood Pressure`, `High Cholesterol & Lipids`).
3. **Result:** Meeting the practitioner (`Dr. Jyoti Kanwat, B.H.M.S. | Reg. No. 8955`) and clicking `Book Consultation • 8003510073` with daily morning and evening clinic hours in Jaipur.

## Tone
- Preset: `polished`
- Creative direction: Quiet premium editorial healthcare film
- Interpretation: Warm, unhurried serif typography paired with crisp beat-aligned card arrivals, tactile soft-wood and bell accents, and gentle botanical motion—never loud or salesy.

## Format: landscape — 1920x1080
## Duration: 20 seconds

## Visual identity (from the project)
- Background: `#f6f3eb` (`--paper`), `#fbf9f4` (`--paper-elevated`), `#1d3128` (`--green-dark` for the practitioner section)
- Accent: `#2d4c3d` (`--green`) and `#86663d` (`--brass`) / `#d7c19a` (`--brass-light`)
- Text: `#1f332a` (`--ink`) and `#546359` (`--ink-soft`)
- Display font: `Cormorant Garamond` (500/600, italic 400 emphasis)
- Body font: `Plus Jakarta Sans` (400/500/600/700)
- Strongest visual element: The split editorial hero with concentric brass/green orbital rings, botanical plant & apothecary glass globule bottles, and the warm cream-and-brass condition cards.

## Share copy (draft)
Introducing Aura Homoeos: a calm, 3D-interactive homeopathic clinic experience for Dr. Jyoti Kanwat in Jaipur—where care begins with listening. Built with Vite and Three.js.

## Audio direction
- Role: Warm editorial bed with sparse, tactile professional accents
- Music: `happy-beats-business-moves-vol-12-by-ende-dot-app.mp3` (steady, clean, 109.96 BPM)
- Music treatment: Starts at 0.0s at volume `0.32`, gentle 0.8s fade-in, sustains warm steady pulse, soft fade-out over the final 1.8s so the closing bell accent rings cleanly.
- Music cue guidance: Precomputed preset `happy-beats-business-moves-vol-12-by-ende-dot-app.music-cues.md` read (109.96 BPM, ~0.545s per beat).
  - Target strong cues: `8.74s` (0.99, strong_beat — Conditions grid reveal), `13.11s` (0.98, strong_beat — Practitioner dark-green section shift), `17.47s` (0.99, strong_beat — Final brand & Jaipur clinic outro reveal).
  - Beat-grid windows:
    - Scene 2 pillar cards (every other beat, ~1.09s apart for reading comfort): `4.91s`, `6.00s`, `7.09s`
    - Scene 3 featured condition cards (every other beat, ~1.09s apart): `9.29s`, `10.37s`, `11.46s`
- Audio-reactive treatment: Subtle; use music RMS/bass energy to gently modulate the hero concentric orbital ring glow and apothecary radial aura warmth. No waveform or equalizer bars.
- SFX posture: Sparse, low-HF-risk, motion-matched restraint (`impactSoft_medium_001.ogg`, `footstep_wood_000/001/002.ogg`, `click_003.ogg`, `impactBell_heavy_000.ogg`).
- Audio-coupled moments: Sequential arrival of the 3 approach pillars, sequential deal of the 3 featured chronic condition cards, simulated cursor click on `Book Consultation • 8003510073`, and final brand mark chime.
- Restraint rule: Never stack harsh high-frequency clicks or rush readable medical copy faster than the 0.8s–1.2s reading floor.

## Storyboard

### Scene 1 — Care That Begins With Listening (Hero) — 4.39s (0.00s – 4.39s)
On screen: The real Aura Homoeos sticky header (`Aura Homoeos | A journey to better health`, nav items `Approach`, `Conditions`, `Doctor`, `Visit`, and `Call clinic` pill) frames the split hero. Top badges appear (`HOMEOPATHIC CARE / JAIPUR` and green pulsing status pill `Dr. Jyoti Kanwat • Reg. 8955`). The headline **"Care that begins with *listening.*"** animates in cleanly, followed by the subtitle ("Gentle, root-cause homeopathic treatment tailored to your body...") and the 6 quick-tag pills (`Diabetes`, `Blood Pressure`, `Cholesterol`, `Thyroid`, `Skin & Hair`, `Joint Pain`). On the right, the botanical stem with floating golden orbs and rotating concentric brass rings breathes with the music.
Sequential/interaction: Quick-tag pills ripple in across `1.64s–2.73s`; at `3.27s`, a subtle pointer highlights `Explore treatments`.
Audio intent: Establish immediate calm editorial authority and warmth.
Audio-coupled idea: Soft entrance thud (`impactSoft_medium_001.ogg`) at `0.15s` as the hero headline settles; subtle UI click (`click_003.ogg`) at `3.27s`.
Music: `happy-beats-business-moves-vol-12-by-ende-dot-app.mp3` (steady and clean)
Transition mood: Soft editorial slide/crossfade → Scene 2 at `4.39s`

### Scene 2 — A Space To Be Heard (Our Approach + 3 Pillars) — 4.35s (4.39s – 8.74s)
On screen: Section kicker `01 OUR APPROACH` and eyebrow `A SPACE TO BE HEARD` with headline **"Your story is part of the conversation."** On the left, the amber glass homeopathic bottle with white globules (`approach-medicine.svg` / 3D bottle representation) rotates gently in its cream card. On the right, the three Roman-numeral pillar cards arrive one by one and stay settled together:
- `I — Root-Cause Focus: Addressing underlying triggers rather than temporarily masking symptoms.`
- `II — Gentle & Safe: Natural remedies suitable for children, adults, and senior citizens.`
- `III — Individualized Care: Every prescription is matched to your constitution, lifestyle, and medical history.`
Sequential/interaction: Yes — the 3 pillar cards slide up sequentially on every other beat (`4.91s`, `6.00s`, `7.09s`), holding the full set settled until `8.74s`.
Audio intent: Reinforce structure and thoughtful individualized care.
Audio-coupled idea: Beat-grid sequential reveal at `4.91s`, `6.00s`, `7.09s` paired with warm low-risk wood taps (`footstep_wood_000.ogg`, `footstep_wood_001.ogg`, `footstep_wood_002.ogg`).
Transition mood: Clean editorial wipe beat-locked to strong cue `8.74s` → Scene 3

### Scene 3 — Holistic Healing & Management (Conditions Treated) — 4.37s (8.74s – 13.11s)
On screen: Section kicker `02 CONDITIONS TREATED` and headline **"Common conditions we treat & help cure."** Below, the 3 featured constitutional care cards deal into a 3-column grid:
1. `Metabolic Care` — **Diabetes (Sugar Management)**: Blood sugar stabilization • Diabetic fatigue & nerve care • Metabolic harmony
2. `Cardiovascular` — **Blood Pressure (Hypertension)**: Stress & anxiety linked BP • Vascular & heart rhythm calm • Headache & dizziness relief
3. `Lipid & Liver` — **High Cholesterol & Lipids**: LDL & triglyceride balance • Fatty liver & metabolic support • Weight & lipid regulation
Below the grid, the secondary condition pills (`Thyroid & PCOD / PCOS`, `Arthritis, Uric Acid & Joint Pain`, `Skin & Hair Disorders`, `Allergies, Sinus & Asthma`, `Digestive, Acidity & Renal Stones`, `Migraine, Sleep & Child Immunity`) frame the bottom bar.
Sequential/interaction: Yes — the 3 featured cards arrive on the beat grid at `9.29s`, `10.37s`, and `11.46s`, holding settled for reading.
Audio intent: Show clinical breadth with crisp, reassuring rhythm.
Audio-coupled idea: Beat-locked entrance at `8.74s` (`impactSoft_medium_002.ogg`) followed by card arrivals at `9.29s`, `10.37s`, `11.46s`.
Transition mood: Dramatic dark-forest curtain wipe beat-locked to strong cue `13.11s` → Scene 4

### Scene 4 — Meet Your Doctor & Daily Clinic Access — 4.36s (13.11s – 17.47s)
On screen: Rich dark forest green (`#1d3128`) section from `#doctor` paired with the `#visit` hours card. On the left, the unlabelled glass globule jar (`practitioner-medicine.svg`) glows softly inside a brass-bordered frame alongside:
- `03 YOUR PRACTITIONER • MEET YOUR DOCTOR`
- **Dr. Jyoti Kanwat** (`B.H.M.S. | Reg. No. 8955`)
- Highlight badges: `B.H.M.S. — Certified Homeopathic Physician` and `Reg. 8955 — Registered Medical Practitioner`
On the right, the cream `Clinic hours` & `Book Consultation` card slides in showing `Every day (Monday – Sunday)`, `Morning Session: 9:30 AM to 12:30 PM`, `Evening Session: 7:00 PM to 9:00 PM`, and a simulated cursor clicking the green CTA button `Book Consultation • 8003510073 >`.
Sequential/interaction: Yes — credential cards appear at `13.64s`, clinic hours card arrives at `14.73s`, and cursor clicks `Book Consultation • 8003510073` at `15.84s` with a button press ripple.
Audio intent: Shift into deep trust and actionable clarity.
Audio-coupled idea: Beat-locked transition at `13.11s` (`impactSoft_medium_004.ogg`) and crisp button click (`interface/click_003.ogg`) at `15.84s`.
Transition mood: Smooth crossfade beat-locked to strong cue `17.47s` → Scene 5

### Scene 5 — Aura Homoeos Outro — 2.53s (17.47s – 20.00s)
On screen: Centered editorial brand lockup on warm cream paper (`#f6f3eb`) with subtle breathing brass aura rings: the `aura-mark.svg` botanical bottle crest, **Aura Homoeos**, uppercase tracking tagline `A JOURNEY TO BETTER HEALTH`, and the clinic footer bar:
`Dr. Jyoti Kanwat • B.H.M.S. • Reg. No. 8955`
`16, Ratan Nagar, Dahar Ka Balaji, Sikar Road, Jaipur • Open Every Day • 8003510073`
Sequential/interaction: Brand crest and title lock in at `17.47s`, address & daily hours pill settle at `18.02s` and hold completely still through `20.00s`.
Audio intent: Resonant, calm, memorable landing.
Audio-coupled idea: Beat-locked to strong cue `17.47s` with a warm resonant bell (`impactBell_heavy_000.ogg` at soft volume `0.55`) as the music gently fades out.

**Music mood for this video:** `polished` (steady, warm, restorative editorial pulse)
**Audio summary:** A steady 110 BPM warm instrumental bed (`vol-12`) carries the viewer from the quiet "listening" hook through beat-aligned pillar and condition card reveals into a deep forest-green practitioner showcase and a resonant bell-accented Jaipur clinic finale.
