const images = [
  {
    src: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.incisaledgemagazine.com%2Fwp-content%2Fuploads%2F2019%2F12%2Fhigh_911_carrera_2019_porsche_ag.jpg&f=1&nofb=1&ipt=543fb0b8e8e3b57ede836b2de09bb6ab51007d0cdf3daa0df9241c0266803ae8&ipo=images%22%20alt=%22Red%20Porsche%20911%20Carrera%204S%20seen%20from%20the%20front%20left%22%3E",
    title: "Porsche 911 Carrera 4S",
    tag: "MAXIMO",
  },
  {
    src: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fcdn-images.motor.es%2Fimage%2Fm%2F1320w.webp%2Ffotos-noticias%2F2023%2F10%2Fporsche-911-202397814-1696843787_5.jpg&f=1&nofb=1&ipt=bead2a274af0522c4b62b8f213230fecce30f625cda4cda25ea7c358a21d2242&ipo=images",
    title: "Porsche Amarillo 911 Carrera 4S",
    tag: "RAMOS",
  },
  {
    src: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fcdn-images.motor.es%2Fimage%2Fm%2F1320w.webp%2Ffotos-noticias%2F2022%2F10%2Fporsche-911-turbo-gts-gt3-techart-202290838-1666977928_3.jpg&f=1&nofb=1&ipt=ea63d49c8f0d9fdba1c68294183eb1ee0be6073da0e98efac13c4f1a1a4f33b6&ipo=images",
    title: "Porsche 911 Carrera 4S :)",
    tag: "FROM COLOMBIA",
  },
];

console.log("the script is running");
images.forEach ((image)=> {

document.querySelector(".filter-container").innerHTML += `
        <article class="card">
                    <img src="${image.src}">
                    <h3>${image.title}</h3>
                    <span>${image.tag}</span>
    </article>

`;
});


images.forEach((image) => console.log(image.title));