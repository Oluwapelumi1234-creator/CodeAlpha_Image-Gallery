// Load gallery from localStorage
document.addEventListener("DOMContentLoaded", loadGallery);

function loadGallery() {
  let gallery = document.getElementById("gallery");
  gallery.innerHTML = "";

  let savedImages = JSON.parse(localStorage.getItem("galleryImages")) || [];
  savedImages.forEach((src, index) => {
    createImageCard(src, index);
  });
}

// Handle file upload
document.getElementById("imageUpload").addEventListener("change", function () {
  let files = this.files;
  let galleryImages = JSON.parse(localStorage.getItem("galleryImages")) || [];

  Array.from(files).forEach(file => {
    let reader = new FileReader();
    reader.onload = function (e) {
      galleryImages.push(e.target.result);
      localStorage.setItem("galleryImages", JSON.stringify(galleryImages));
      createImageCard(e.target.result, galleryImages.length - 1);
    };
    reader.readAsDataURL(file);
  });
});

// Create image card
function createImageCard(src, index) {
  let gallery = document.getElementById("gallery");

  let card = document.createElement("div");
  card.classList.add("image-card");

  let img = document.createElement("img");
  img.src = src;

  let actions = document.createElement("div");
  actions.classList.add("image-actions");

  // Download button
  let downloadBtn = document.createElement("button");
  downloadBtn.textContent = "⬇ Download";
  downloadBtn.onclick = () => downloadImage(src);

  // Delete button
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑 Delete";
  deleteBtn.onclick = () => deleteImage(index);

  actions.appendChild(downloadBtn);
  actions.appendChild(deleteBtn);

  card.appendChild(img);
  card.appendChild(actions);

  gallery.appendChild(card);
}

// Delete image
function deleteImage(index) {
  let galleryImages = JSON.parse(localStorage.getItem("galleryImages")) || [];
  galleryImages.splice(index, 1);
  localStorage.setItem("galleryImages", JSON.stringify(galleryImages));
  loadGallery();
}

// Clear gallery
document.getElementById("clearGalleryBtn").addEventListener("click", function () {
  if (confirm("Are you sure you want to clear the gallery?")) {
    localStorage.removeItem("galleryImages");
    document.getElementById("gallery").innerHTML = "";
    alert("Gallery cleared successfully!");
  }
});

// Download image
function downloadImage(src) {
  let link = document.createElement("a");
  link.href = src;
  link.download = "image.png";
  link.click();
}
