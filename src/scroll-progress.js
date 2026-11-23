export function getDocumentScrollProgress(scrollTop, scrollHeight, viewportHeight) {
  const scrollRange = scrollHeight - viewportHeight;
  if (scrollRange <= 0) {
    return 0;
  }

  return Math.min(1, Math.max(0, scrollTop / scrollRange));
}
