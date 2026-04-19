const button = document.getElementById("shortenBtn");
const input = document.getElementById("urlInput");
const result = document.getElementById("result");

button.addEventListener("click", async () => {
  const url = input.value;

  if (!url) {
    result.textContent = "Please enter a URL";
    return;
  }

  const response = await fetch("/api/shorten", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ url })
  });

  const data = await response.json();

  result.innerHTML = `
    Short URL:
    <a href="${data.shortUrl}" target="_blank">
      ${data.shortUrl}
    </a>
  `;
});