window.addEventListener("load", function () {
  const loader = document.getElementById("loader");

  if (loader) {
    setTimeout(function () {
      loader.classList.add("hide");
    }, 1200);
  }
});

const header = document.getElementById("header");

if (header) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 80) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

const slides = document.querySelectorAll(".nosotros-slide");
const dots = document.querySelectorAll(".dot");
let slideActual = 0;

function mostrarSlide(index) {
  if (slides.length === 0) return;

  slides.forEach(function (slide) {
    slide.classList.remove("active");
  });

  dots.forEach(function (dot) {
    dot.classList.remove("active");
  });

  slides[index].classList.add("active");

  if (dots[index]) {
    dots[index].classList.add("active");
  }

  slideActual = index;
}

if (slides.length > 0) {
  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      const index = Number(dot.dataset.slide);
      mostrarSlide(index);
    });
  });

  setInterval(function () {
    let siguiente = slideActual + 1;

    if (siguiente >= slides.length) {
      siguiente = 0;
    }

    mostrarSlide(siguiente);
  }, 3500);
}

const videosPreview = document.querySelectorAll(".video-item video");

videosPreview.forEach(function (video) {
  video.addEventListener("mouseenter", function () {
    video.play();
  });

  video.addEventListener("mouseleave", function () {
    video.pause();
    video.currentTime = 0;
  });
});

const items = document.querySelectorAll(".item");

items.forEach(function (item) {
  item.addEventListener("click", function () {
    const lightbox = document.createElement("div");
    lightbox.classList.add("lightbox");

    const img = item.querySelector("img");
    const video = item.querySelector("video");

    if (img) {
      const foto = document.createElement("img");
      foto.src = img.src;
      lightbox.appendChild(foto);
    }

    if (video) {
      const videoGrande = document.createElement("video");
      videoGrande.src = video.src;
      videoGrande.controls = true;
      videoGrande.autoplay = true;
      lightbox.appendChild(videoGrande);
    }

    document.body.appendChild(lightbox);

    lightbox.addEventListener("click", function () {
      lightbox.remove();
    });
  });
});

const form = document.getElementById("formCotizacion");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const apellido = document.getElementById("apellido").value;
    const comuna = document.getElementById("comuna").value;
    const celular = document.getElementById("celular").value;
    const servicio = document.getElementById("servicio").value;
    const mensaje = document.getElementById("mensaje").value;

    const texto =
`Hola Constructora R&S 👋

Quiero solicitar un presupuesto.

Nombre: ${nombre} ${apellido}
Comuna/Ciudad: ${comuna}
Celular: ${celular}
Servicio: ${servicio}

Detalle del proyecto:
${mensaje}`;

    const textoCodificado = encodeURIComponent(texto);

    window.open(`https://wa.me/56937270597?text=${textoCodificado}`, "_blank");
  });
}