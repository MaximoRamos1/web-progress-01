const images = [
  {
    src: "images/porsche-911-carrera.jpg",
    title: "Porsche 911 Carrera 4S",
    tag: "sports car",
  },
  {
    src: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fcdn-images.motor.es%2Fimage%2Fm%2F1320w.webp%2Ffotos-noticias%2F2022%2F10%2Fporsche-911-turbo-gts-gt3-techart-202290838-1666977928_3.jpg&f=1&nofb=1&ipt=ea63d49c8f0d9fdba1c68294183eb1ee0be6073da0e98efac13c4f1a1a4f33b6&ipo=images",
    title: "Porsche foto coooool 911 Carrera 4S :)",
    tag: "sports car",
  },
  {
    src: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fcdn-images.motor.es%2Fimage%2Fm%2F1320w.webp%2Ffotos-noticias%2F2023%2F10%2Fporsche-911-202397814-1696843787_5.jpg&f=1&nofb=1&ipt=bead2a274af0522c4b62b8f213230fecce30f625cda4cda25ea7c358a21d2242&ipo=images",
    title: "Porsche Amarillo 911 Carrera 4S",
    tag: "sports car",
  },
];

console.log("the script is running");

document.querySelector(".filter-container").innerHTML = `
        <article class="card">
                    <img src="${images[2].src}">
                    <h3>${images[2].title}</h3>
                    <span>2018 sports car</span>
    </article>

`;
