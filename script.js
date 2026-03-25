const gallerySlider = document.getElementById('gallerySlider');
let currentIndex = 0;

// Fully plug-and-play: load all images named gallery1.jpg, gallery2.jpg, ...
const totalGalleryImages = 20; // Set higher than your current images

for (let i = 1; i <= totalGalleryImages; i++) {
  const img = document.createElement('img');
  img.src = `gallery/gallery${i}.jpg`;
  img.alt = `Gallery image ${i}`;
  img.onload = () => {}; // ignore if loads fine
  img.onerror = () => img.remove(); // remove broken/missing images automatically
  if(i === 1) img.classList.add('active');
  gallerySlider.appendChild(img);
}

const images = gallerySlider.querySelectorAll('img');

document.getElementById('next').addEventListener('click', () => {
  images[currentIndex].classList.remove('active');
  currentIndex = (currentIndex + 1) % images.length;
  images[currentIndex].classList.add('active');
});

document.getElementById('prev').addEventListener('click', () => {
  images[currentIndex].classList.remove('active');
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  images[currentIndex].classList.add('active');
});