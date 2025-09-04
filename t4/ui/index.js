(async () => {
  const messageNode = document.getElementById("message");

  const url = `http://${window.location.hostname}:3000/message`;

  const res = await fetch(url);

  const json = await res.json();

  const message = json.message;

  messageNode.textContent = message;
})();
