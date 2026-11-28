# Hyperframes Composition Brief: Aura Homoeos

## Objective
Create a short launch-style brag video for Aura Homoeos (`aura-homoeos`), the 3D-interactive constitutional homeopathic clinic website for Dr. Jyoti Kanwat in Jaipur.

## Output
- Composition directory: `brag-output/composition/`
- Rendered video: `brag-output/brag.mp4`
- Poster frame: `brag-output/brag.jpg` (baked into frame 0 of `brag.mp4`)
- Format: landscape — 1920x1080 at 30fps
- Duration: 20 seconds

## Source Material
- Project root: `/Users/ravindra/Desktop/Project/aura`
- Primary files read: `index.html`, `src/styles.css`, `src/scene.js`, `src/main.js`, `README.md`, `package.json`, `public/aura-mark.svg`, `public/hero-plant.svg`, `public/approach-medicine.svg`, `public/practitioner-medicine.svg`
- Product name: Aura Homoeos
- Tagline / strongest claim: "Care that begins with listening." / "A journey to better health"
- Key UI or visual moment to recreate:
  1. Split editorial hero with status pill (`Dr. Jyoti Kanwat • Reg. 8955`), italic serif `listening.`, condition quick-tags, daily clinic hours bar, and floating botanical plant + concentric brass orbital rings.
  2. Our Approach section (`01 Our approach — Your story is part of the conversation.`) with rotating apothecary bottle and 3 Roman-numeral pillar cards (`I. Root-Cause Focus`, `II. Gentle & Safe`, `III. Individualized Care`).
  3. Conditions Treated 3-column featured grid (`Diabetes (Sugar Management)`, `Blood Pressure (Hypertension)`, `High Cholesterol & Lipids`) with exact clinical bullet lists.
  4. Dark forest-green practitioner showcase (`Dr. Jyoti Kanwat`, `B.H.M.S. | Reg. No. 8955`) paired with the Jaipur daily clinic hours card (`9:30 AM to 12:30 PM`, `7:00 PM to 9:00 PM`) and simulated click on `Book Consultation • 8003510073`.
- Copy that must appear verbatim:
  - "Aura Homoeos"
  - "A journey to better health"
  - "Care that begins with listening."
  - "Dr. Jyoti Kanwat • Reg. 8955"
  - "Your story is part of the conversation."
  - "Root-Cause Focus" / "Gentle & Safe" / "Individualized Care"
  - "Common conditions we treat & help cure."
  - "Diabetes (Sugar Management)" / "Blood Pressure (Hypertension)" / "High Cholesterol & Lipids"
  - "B.H.M.S. | Reg. No. 8955"
  - "Open Every Day" / "9:30 AM - 12:30 PM" / "7:00 PM - 9:00 PM"
  - "16, Ratan Nagar, Dahar Ka Balaji, Sikar Road, Jaipur, Rajasthan 302039"
  - "Book Consultation • 8003510073"

## Creative Direction
- Tone preset: `polished`
- Creative direction: Quiet premium editorial healthcare film
- Interpretation: Uses restraint, warm paper textures, high-contrast serif headlines, and smooth beat-locked arrivals so the clinic's constitutional care story feels authoritative and calming.
- Angle: Showcase how Aura Homoeos elevates a local Jaipur homeopathic practice into a serene, tactile digital experience combining editorial typography with 3D botanical and apothecary visuals.
- Hook: "Care that begins with *listening.*" framed by the live status badge (`Dr. Jyoti Kanwat • Reg. 8955`) and orbital botanical illustration in the first 2 seconds.
- Outro / punchline: "Aura Homoeos — A journey to better health." with daily Jaipur clinic hours and direct consultation number `8003510073`.
- Avoid:
  - Generic SaaS language
  - Abstract filler visuals
  - Unrelated visual redesign

## Visual Identity
- Background: `#f6f3eb` (`--paper`), `#fbf9f4` (`--paper-elevated`), `#ece6d8` (`--paper-deep`), `#1d3128` (`--green-dark`)
- Text: `#1f332a` (`--ink`), `#546359` (`--ink-soft`), `#f6f3eb` (on dark green section)
- Accent: `#2d4c3d` (`--green`), `#86663d` (`--brass`), `#d7c19a` (`--brass-light`)
- Display font: `Cormorant Garamond`, Georgia, serif
- Body font: `Plus Jakarta Sans`, -apple-system, sans-serif
- Visual references from the project: `public/aura-mark.svg`, `public/hero-plant.svg`, `public/approach-medicine.svg`, `public/practitioner-medicine.svg`, and the Three.js botanical/apothecary meshes in `src/scene.js`.

## Storyboard
Use the storyboard in `brag-output/brag-plan.md` as the creative contract.

Scene summary:
1. **Care That Begins With Listening (Hero)** — 4.39s (`0.00s–4.39s`) — Header, Jaipur eyebrow, `Dr. Jyoti Kanwat • Reg. 8955` status pill, "Care that begins with *listening.*", 6 condition quick-tags, daily hours bar, and orbital botanical visual.
2. **A Space To Be Heard (Our Approach)** — 4.35s (`4.39s–8.74s`) — "Your story is part of the conversation.", rotating apothecary bottle visual, and sequential beat-grid reveal of Pillars I, II, III (`4.91s`, `6.00s`, `7.09s`).
3. **Holistic Healing & Management (Conditions Treated)** — 4.37s (`8.74s–13.11s`) — Beat-locked reveal at `8.74s` of "Common conditions we treat & help cure." and sequential arrival of the 3 featured cards (`Diabetes`, `Blood Pressure`, `High Cholesterol & Lipids`) at `9.29s`, `10.37s`, `11.46s` plus secondary condition tags.
4. **Meet Your Doctor & Daily Clinic Access** — 4.36s (`13.11s–17.47s`) — Beat-locked dark-green contrast shift at `13.11s` featuring Dr. Jyoti Kanwat (`B.H.M.S. | Reg. No. 8955`), glass globule jar, daily clinic hours card (`9:30 AM to 12:30 PM`, `7:00 PM to 9:00 PM`), and simulated cursor click on `Book Consultation • 8003510073` at `15.84s`.
5. **Aura Homoeos Outro** — 2.53s (`17.47s–20.00s`) — Beat-locked finale at `17.47s` with `aura-mark.svg` crest, "Aura Homoeos — A journey to better health", Jaipur address, and `8003510073`.

## Audio
- Audio role: Warm editorial bed with sparse, low-HF-risk professional accents
- Audio arc: Gentle fade-in over the hero hook, rhythmic wood/soft-thud accents on sequential pillar and condition cards, crisp consultation button click, and resonant bell on the final logo lockup as the music fades out.
- Music: `happy-beats-business-moves-vol-12-by-ende-dot-app.mp3`
- Music treatment: Volume `0.32`, 0.8s fade-in from `0.0s`, smooth fade-out from `18.2s` to `20.0s`.
- Music cue guidance: Bundled preset `/Users/ravindra/.gemini/config/skills/brag/assets/music/cues/happy-beats-business-moves-vol-12-by-ende-dot-app.music-cues.json` (109.96 BPM).
  - Beat-locked major reveals: `8.74s`, `13.11s`, `17.47s` (`// beat-locked`)
  - Beat-grid sequential reveals: Pillars at `4.91s, 6.00s, 7.09s`; Condition cards at `9.29s, 10.37s, 11.46s` (`// beat-grid`)
- Audio-reactive treatment: Subtle; music RMS/bass energy modulates `--audio-rms` and `--audio-bass` CSS properties to make the hero orbital rings and apothecary aura glow breathe gently.
- Audio-coupled moments:
  - Scene 1 (`0.15s`, `3.27s`) — Hero headline settle (`impactSoft_medium_001.ogg`) & quick-tag/CTA focus (`click_003.ogg`)
  - Scene 2 (`4.91s`, `6.00s`, `7.09s`) — Sequential pillar cards (`footstep_wood_000.ogg`, `footstep_wood_001.ogg`, `footstep_wood_002.ogg`)
  - Scene 3 (`8.74s`, `9.29s`, `10.37s`, `11.46s`) — Scene transition (`impactSoft_medium_002.ogg`) & 3 featured condition cards (`drop_001.ogg`, `drop_002.ogg`, `drop_003.ogg`)
  - Scene 4 (`13.11s`, `15.84s`) — Practitioner reveal (`impactSoft_medium_004.ogg`) & simulated click on `Book Consultation • 8003510073` (`click_003.ogg`)
  - Scene 5 (`17.47s`) — Final logo & clinic lockup (`impactBell_heavy_000.ogg`)
- SFX selection guidance: Follow `/Users/ravindra/.gemini/config/skills/brag/assets/sfx/sfx-analysis.md` — low/medium HF risk only.
- Audio files: Copy chosen music and SFX into `brag-output/composition/assets/`.
