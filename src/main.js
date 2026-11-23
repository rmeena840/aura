import './styles.css';
import { initHeroScene } from './scene.js';

const sceneContainer = document.querySelector('[data-hero-scene]');

if (sceneContainer instanceof HTMLElement) {
  const disposeScene = initHeroScene(sceneContainer);
  import.meta.hot?.dispose(disposeScene);
}
