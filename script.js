document.addEventListener("DOMContentLoaded", () => {

  const galleryItems = document.querySelectorAll(".gallery-item");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close-btn");


  let currentIndex = 0;

  // Filter
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {

      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      const filterValue = button.dataset.filter;

      galleryItems.forEach(item => {
        if (
          filterValue === "all" ||
          item.dataset.category === filterValue
        ) {
          item.style.display = "";
        } else {
          item.style.display = "none";
        }
      });

    });
  });

  // Click image => active
  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => {

      galleryItems.forEach(i =>
        i.classList.remove("active")
      );

      item.classList.add("active");
      currentIndex = index;

    });
  });

  // Next
  nextBtn.addEventListener("click", () => {

    galleryItems[currentIndex].classList.remove("active");

    currentIndex =
      (currentIndex + 1) % galleryItems.length;

    galleryItems[currentIndex].classList.add("active");

  });

  // Previous
  prevBtn.addEventListener("click", () => {

    galleryItems[currentIndex].classList.remove("active");

    currentIndex =
      (currentIndex - 1 + galleryItems.length) %
      galleryItems.length;

    galleryItems[currentIndex].classList.add("active");

  });
// Open Lightbox
galleryItems.forEach(item => {
  item.addEventListener("click", () => {
    const img = item.querySelector("img");

    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
  });
});
// Close Lightbox
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Click outside image
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});
});