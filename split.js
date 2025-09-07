function getQueryParam(name) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

const url = getQueryParam('url');
if (url) {
  document.getElementById('left').src = url;
  document.getElementById('right').src = url;
} else {
  document.body.innerHTML = '<p style="margin:auto;">No URL provided.</p>';
} 