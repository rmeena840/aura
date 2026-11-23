import './styles.css';
import { initScrollScene } from './scene.js';

const sceneContainer = document.querySelector('[data-scroll-scene]');
const fallbackContainer = document.querySelector('[data-remedy-fallback]');

if (sceneContainer instanceof HTMLElement && fallbackContainer instanceof HTMLElement) {
  let disposeScene;

  const mountScene = () => {
    disposeScene?.();
    disposeScene = initScrollScene(sceneContainer, fallbackContainer);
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
