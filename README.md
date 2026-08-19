# Geo Visualizer: An Evidence-led World History Atlas

Geo Visualizer is an interactive, cinematic map atlas for tracing human dispersal, cultural transmission, imperial power, political fragmentation, and historical afterlives at world scale. Its culture module keeps the Indian subcontinent and its global connections in focus; its Origins and Empires modules widen the view from deep human history to modern state and continental systems.

<img width="1434" height="1035" alt="Screenshot 2026-04-07 at 5 45 46 PM" src="https://github.com/user-attachments/assets/a9a3b173-a1e7-4d37-854c-261a1b821ff2" />

## Features

- **Interactive Timeline (3300 BCE – 1900 CE):** Scrub through history using a responsive timeline grouped into 5 distinct historical eras.
- **Cinematic Dark Map:** Beautiful, distraction-free map built on MapLibre GL and OpenFreeMap.
- **Dynamic Filtering:** Toggle categories of influence (Trade, Religion, Political, Migration, Language, Art & Architecture, Knowledge & Science).
- **GPU-Accelerated Data Overlays:** High-performance rendering of historical nodes and animated routes powered by `deck.gl`.
- **Rich Historical Context:** Click on any node or route to open a detailed narrative panel, complete with modern legacy insights.
- **Comparative Mythology Research Trail:** Follow 11 evidence-scored claims from Indo-European inheritance through Indo-Greek contact, Silk Road art, translation networks, and modern mass media.
- **Human Origins Module:** Follow 12 guided chapters from pan-African *Homo sapiens* history through archaic admixture, Sahul, Beringia, regional food-production pathways, early urban worlds, and steppe-language dispersal models.
- **Empires & Legacies Module:** Follow 14 evidence-led chapters from Akkad through ancient, connected, oceanic, and industrial empires to decolonization and today’s state, federal, continental, and international systems.
- **Imperial Mechanism Map:** Read conquest, administration, exchange, religion/language, coerced movement, extraction, and successor influence as distinct routes instead of mistaking maximum territorial extent for a complete history.
- **Deep-Time Navigation:** Switch from the historical year slider to a chapter-based chronology that keeps 315,000 years of history legible without compressing the first cities into a few pixels.
- **Agricultural Evidence Labels:** Distinguish strong independent domestication cases, connected development zones, regional innovations, and mixed local/introduced food systems.
- **Transparent Evidence Model:** Research routes distinguish shared inheritance, documented contact, translation, local adaptation, convergence, and modern reception, with counter-arguments and linked scholarship.
- **Ancestry Is Not Identity:** Origins evidence cards keep genetic ancestry, language, crops, material culture, and political formation analytically separate.
- **Smooth Visual Transitions:** Opacity-based temporal fading ensures a fluid, immersive experience without jarring pop-ins.
- **Keyboard Controls:** Play/Pause using `Space`, scrub culture time with `Left Arrow` / `Right Arrow`, or step through Origins and Empires chapters with the same arrows. Every evidence mark is also available in a keyboard-focusable list.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Map Engine:** MapLibre GL JS + `react-map-gl`
- **Visualization:** `deck.gl` (PathLayer, ScatterplotLayer)
- **State Management:** Zustand
- **Styling:** Vanilla CSS with custom design tokens (Glassmorphism UI)

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### Installation & Execution

1. Clone the repository:
   ```bash
   git clone https://github.com/ChinmayA301/Geo-Visualizer.git
   cd Geo-Visualizer
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:5173`.

## Building for Production

To create a production build:
```bash
npm run build
```
The optimized bundle will be available in the `dist` directory.

## Project Structure
- `src/components/MapCanvas/`: The core deck.gl rendering and map layers.
- `src/components/Origins*/`: The deep-time map, guided analysis, chronology, evidence panel, and legend.
- `src/components/Empires*/`: The empire-cycle explorer, chronology, evidence panel, and mechanism legend.
- `src/components/Timeline/`: The custom time-scrubber and playback controls.
- `src/data/`: Static research data holding cultural routes, origins chapters, evidence nodes, and publication anchors.
- `src/store/`: Global state management with Zustand.
- `src/hooks/useFilteredData.ts`: Central logic for processing active objects and fade transitions.

## Future Plans (Phase 2)
- **Story Mode:** Curated "auto-played" historical sequences.
- **Modern Legacy Overlays:** Toggle contemporary borders and modern city names.
- **Search & Explore:** Text-based search for specific empires, routes, or nodes.
- **Directional Animations:** Enhanced data flow animations for migration and trade routes.

## Research dossier

The methodology, analytical route, comparative matrix, and annotated reading library for the mythology and cultural-transmission layer are documented in [RESEARCH_DOSSIER.md](RESEARCH_DOSSIER.md). The dossier explicitly avoids one-directional diffusion claims and separates strong evidence from debated reconstruction.

The Origins module's interpretive corrections, evidence streams, chronological boundary, and chapter-by-chapter route are documented in [ORIGINS_RESEARCH.md](ORIGINS_RESEARCH.md).

The Empires module’s Akkad-to-modern route, collapse guardrails, imperial mechanism grammar, and source strategy are documented in [EMPIRES_RESEARCH.md](EMPIRES_RESEARCH.md).

## License
MIT License
