export const isCurrentPath = (
  _browserPath,
  _currentPath
) => {
  // Note: Safe for SSR (e.g., Next.js)
  if (typeof window === 'undefined') return false;

  return _currentPath === _browserPath
    // Check if a long child path is belong to a parent path
    || (_currentPath.length > 1 && _browserPath.includes(_currentPath))
}