export const parseURL = (path, params) => {
  const parts = path.split('/');

  return parts.map((part) => {
    return part.indexOf(':') === 0 ? params[part.substring(1)] : part;
  }).join('/');
};
