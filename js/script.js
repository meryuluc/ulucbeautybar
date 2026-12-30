document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault(); // Sayfanın yenilenmesini engeller

      const name = document.getElementById("name").value;
      const service = document.getElementById("service").value;

      alert(
        "Teşekkürler " +
          name +
          "! '" +
          service +
          "' için randevu talebiniz alındı. En kısa sürede sizinle iletişime geçeceğiz."
      );

      form.reset(); // Formu temizler
    });
  }
});
// Tema Değiştirme (Açık / Koyu)
document.addEventListener("DOMContentLoaded", () => {
  const temaBtn = document.getElementById("temaBtn");

  // Daha önce koyu tema seçildiyse hatırla
  if (localStorage.getItem("tema") === "koyu") {
    document.body.classList.add("koyu-tema");
    if (temaBtn) temaBtn.textContent = "☀️ Açık Tema";
  }

  if (temaBtn) {
    temaBtn.addEventListener("click", () => {
      document.body.classList.toggle("koyu-tema");

      if (document.body.classList.contains("koyu-tema")) {
        localStorage.setItem("tema", "koyu");
        temaBtn.textContent = "☀️ Açık Tema";
      } else {
        localStorage.setItem("tema", "acik");
        temaBtn.textContent = "🌙 Koyu Tema";
      }
    });
  }
});