import './styles.css';
import { initScrollScene } from './scene.js';
import { initMotionUI } from './motion-ui.js';

const sceneContainer = document.querySelector('[data-scroll-scene]');
const targets = {
  hero: document.querySelector('[data-scene-target="hero"]'),
  approach: document.querySelector('[data-scene-target="approach"]'),
  practitioner: document.querySelector('[data-scene-target="practitioner"]'),
};

let disposeMotion = initMotionUI();

if (
  sceneContainer instanceof HTMLElement
  && targets.hero instanceof HTMLElement
  && targets.approach instanceof HTMLElement
  && targets.practitioner instanceof HTMLElement
) {
  let disposeScene;

  const mountScene = () => {
    disposeScene?.();
    disposeScene = initScrollScene(sceneContainer, targets);
  };

  const handlePageHide = () => {
    disposeScene?.();
    disposeMotion?.();
  };
  const handlePageShow = (event) => {
    if (event.persisted) {
      mountScene();
      disposeMotion = initMotionUI();
    }
  };

  mountScene();
  window.addEventListener('pagehide', handlePageHide);
  window.addEventListener('pageshow', handlePageShow);

  import.meta.hot?.dispose(() => {
    window.removeEventListener('pagehide', handlePageHide);
    window.removeEventListener('pageshow', handlePageShow);
    disposeScene?.();
    disposeMotion?.();
  });
}
