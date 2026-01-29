const videos = document.querySelectorAll(".hoverVideo");

videos.forEach(video => {
  video.addEventListener("mouseenter", () => {
    video.play();
  });

  video.addEventListener("mouseleave", () => {
    video.pause();
    video.currentTime = 0;
  });
});

const videos2 = document.querySelectorAll(".hoverVideo2");

videos2.forEach(video => {
  video.addEventListener("mouseenter", () => {
    video.play();
  });

  video.addEventListener("mouseleave", () => {
    video.pause();
    video.currentTime = 0;
  });
});
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');

    
      setTimeout(() => {
        entry.target.classList.remove('show');
      }, 1000);

      observer.unobserve(entry.target);
    }
  });
});

document.querySelectorAll('.scroll-image').forEach(el => {
  observer.observe(el);


  });


  