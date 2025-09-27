document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("communityForm");
  const thankYou = document.getElementById("thanksMsg");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const data = {
      personality: document.getElementById("personality").value,
      interests: document.getElementById("interests").value,
      sleep: document.getElementById("sleep").value,
      cleanliness: document.getElementById("cleanliness").value,
    };

    // Store data in localStorage (optional)
    localStorage.setItem("communityPrefs", JSON.stringify(data));

    // Hide form and show thank-you message
    form.style.display = "none";
    thankYou.style.display = "block";
  });
});
