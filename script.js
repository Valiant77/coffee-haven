// =============================
// Coffee Shop Rating Script
// =============================

// Ambil rating dari sessionStorage atau buat array baru
let ratings = JSON.parse(sessionStorage.getItem("ratings")) || [];

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("ratingForm");
  const ratingDisplay = document.getElementById("ratingDisplay");

  // FORM SUBMIT (Beri Rating)
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const menu = document.getElementById("menu").value;
      const rating = parseInt(document.getElementById("rating").value);

      // Tambahkan rating ke array dan simpan di sessionStorage
      ratings.push({ menu, rating });
      sessionStorage.setItem("ratings", JSON.stringify(ratings));

      alert(`Terima kasih atas penilaian untuk "${menu}"! ☕`);
      form.reset();
      renderRatings(); // Update tampilan
    });
  }

  // Tampilkan rating di halaman lihat-rating.html
  function renderRatings() {
    if (!ratingDisplay) return;

    if (ratings.length === 0) {
      ratingDisplay.innerHTML = "<p>Belum ada rating yang diberikan.</p>";
      return;
    }

    ratingDisplay.innerHTML = "";

    ratings.forEach((r, index) => {
      // Buat elemen div untuk rating item
      const div = document.createElement("div");
      div.className = "rating-item";

      // Buat string bintang sesuai rating
      let stars = "⭐".repeat(r.rating);

      div.innerHTML = `
        <span><span class="stars">${stars}</span> (${r.rating}/5) ${r.menu}</span>
        <span class="rating-buttons">
          <button class="edit-btn">Edit</button>
          <button class="delete-btn">Hapus</button>
        </span>
      `;

      // Tombol Edit
      div.querySelector(".edit-btn").addEventListener("click", () => {
        const newRating = prompt(`Ubah rating untuk "${r.menu}" (1-5):`, r.rating);
        const num = parseInt(newRating);
        if (!isNaN(num) && num >= 1 && num <= 5) {
          ratings[index].rating = num;
          sessionStorage.setItem("ratings", JSON.stringify(ratings));
          renderRatings();
        } else {
          alert("Rating tidak valid! Masukkan angka 1-5.");
        }
      });

      // Tombol Hapus
      div.querySelector(".delete-btn").addEventListener("click", () => {
        if (confirm(`Hapus rating untuk "${r.menu}"?`)) {
          ratings.splice(index, 1);
          sessionStorage.setItem("ratings", JSON.stringify(ratings));
          renderRatings();
        }
      });

      ratingDisplay.appendChild(div);
    });
  }

  // Render awal
  renderRatings();
});
