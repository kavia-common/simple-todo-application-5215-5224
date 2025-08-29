export const getURL = () => {
  let url =
    process.env.REACT_APP_SITE_URL ||
    (process.env.NODE_ENV === 'development'
      ? 'http://localhost:3000/'
      : window.location.origin + '/');

  url = url.startsWith('http') ? url : `https://${url}`;
  url = url.endsWith('/') ? url : `${url}/`;
  return url;
};
