import './styles.css';
import { initHeroScene } from './scene.js';

const sceneContainer = document.querySelector('[data-hero-scene]');

if (sceneContainer instanceof HTMLElement) {
  let disposeScene;

  const mountScene = () => {
    disposeScene?.();
    disposeScene = initHeroScene(sceneContainer);
  };

  const handlePageHide = () => disposeScene?.();
  const handlePageShow = (event) => {
    if (event.persisted) {
      mountScene();
    }
  };

  mountScene();
  window.addEventListener('pagehide', handlePageHide);
  window.addEventListener('pageshow', handlePageShow);

  import.meta.hot?.dispose(() => {
    window.removeEventListener('pagehide', handlePageHide);
    window.removeEventListener('pageshow', handlePageShow);
    disposeScene?.();
  });
}
