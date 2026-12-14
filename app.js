
const prices = {
  50: 200,
  100: 400,
  200: 800,
  500: 2000,
  1000: 4000
};

function selectPackage(coins) {
  document.getElementById("package").value = String(coins);
  updateTotal();

  document.getElementById("order").scrollIntoView({
    behavior: "smooth"
  });
}

function updateTotal() {
  const coins = document.getElementById("package").value;

  document.getElementById("total").textContent =
    prices[coins].toLocaleString("en-US") + " Birr";
}

function searchPackages() {
  const query = document.getElementById("searchBox")
    .value.toLowerCase().trim();

  let found = 0;

  document.querySelectorAll(".package-card").forEach(card => {
    const match = card.dataset.coins.includes(query);
    card.style.display = match ? "" : "none";
    if (match) found++;
  });

  document.getElementById("noResults").hidden = found > 0;
}

document.getElementById("orderForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const username = document.getElementById("username").value.trim();
  const coins = document.getElementById("package").value;
  const payment = document.getElementById("payment").value;
  const reference = document.getElementById("reference").value.trim();

  if (!name || !username) {
    alert("Maqaa fi TikTok Username guuti.");
    return;
  }

  const total = prices[coins];

  const message =
    "💎 MAME TIKTOK COINS\n\n" +
    "🛒 AJAAJA MAAMILAA HAARAA\n\n" +
    "Maqaa: " + name + "\n" +
    "TikTok Username: " + username + "\n" +
    "Coins: " + coins + "\n" +
    "Gatii: " + total + " Birr\n" +
    "Kaffaltii: " + payment + "\n" +
    "Reference: " + (reference || "Hin galchine") + "\n" +
    "Haala ajajaa: Pending\n\n" +
    "Maaloo ajaja koo mirkaneessaa.";

  const telegramURL =
    "https://t.me/share/url?url=" +
    encodeURIComponent("https://t.me/") +
    "&text=" + encodeURIComponent(message);

  window.location.href = telegramURL;
});

updateTotal();
