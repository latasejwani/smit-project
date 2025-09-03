    gsap.utils.toArray("h2").forEach((heading, i) => {
      gsap.to(heading, {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: i * 0.2,
        scrollTrigger: {
          trigger: heading,
          start: "top 80%",
        }
      });
    });

    // Navbar toggle with GSAP
    let time = gsap.timeline({ paused: true });
    time.to(".second", { right: 0, duration: 0.6, ease: "power2.out" })
      .from(".second ul li", { x: 250, stagger: 0.15, opacity: 0 });

    let menu = document.querySelector(".first i");
    let cross = document.querySelector(".second i");
    menu.addEventListener("click", () => time.play());
    cross.addEventListener("click", () => time.reverse());

    // Hero animation
    gsap.from(".hero-title", { y: -100, opacity: 0, duration: 1 });
    gsap.from(".hero-text", { y: 50, opacity: 0, duration: 1, delay: 0.5 });

    // Destinations animation
    gsap.utils.toArray(".destination-card").forEach(card => {
      gsap.to(card, {
        scrollTrigger: { trigger: card, start: "top 85%" },
        opacity: 1, y: 0, duration: 1
      });
    });
    const swiper = new Swiper(".swiper", {
      slidesPerView: 3, spaceBetween: 20, loop: true,
      autoplay: { delay: 2500, disableOnInteraction: false },
      pagination: { el: ".swiper-pagination", clickable: true },
      breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
      }
    });


    const slides = document.querySelector(".slides");
    const slide = document.querySelectorAll(".slide");
    let index = 0;

    function showSlide(i) {
      if (i >= slide.length) index = 0;
      if (i < 0) index = slide.length - 1;
      slides.style.transform = `translateX(${-index * 100}%)`;
    }

    document.querySelector(".next").addEventListener("click", () => { index++; showSlide(index); });
    document.querySelector(".prev").addEventListener("click", () => { index--; showSlide(index); });
    setInterval(() => { index++; showSlide(index); }, 4000);

    // Contact form validation
    const form = document.getElementById("contactForm");
    const msg = document.getElementById("formMsg");

    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        msg.textContent = "Please fill in all fields.";
        msg.style.color = "red";
        return;
      }

      msg.textContent = "Message sent successfully! (demo)";
      msg.style.color = "green";
      form.reset();
    });

    // Contact form ScrollTrigger animation
    gsap.utils.toArray(".contact input, .contact textarea, .contact button").forEach((el, i) => {
      gsap.to(el, {
        scrollTrigger: { trigger: el, start: "top 85%" },
        opacity: 1, y: 0, duration: 0.6, delay: i * 0.2
      });
    });
