// Datos de juegos (simulando una base de datos)
const gamesData = [
    {
        id: 1,
        title: "Pro Evolution Soccer 2017",
        category: "Deporte",
        description: "Pro Evolution Soccer 2017 es un simulador de fútbol desarrollado por Konami, que lleva la experiencia del deporte rey a un nuevo nivel de realismo y emoción. de fútbol realista y emocionante, enfocada en el control total del balón y la inteligencia artificial avanzada. ",
        image: "Imagenes/pes2017andy-600x338.webp",
        size: "8 GB",
        developer: "Konami",
        releaseDate: "13/09/2016",
        rating: "4.5/5",
        downloadLink: "#"
    },
    {
        id: 2,
        title: "The Witcher 3: Wild Hunt",
        category: "Rpg",
        description: "Ganador de The Witcher 3: Wild Hunt es un galardonado juego de rol de mundo abierto desarrollado por CD Projekt RED, que te pone en la piel de Geralt de Rivia, un cazador de monstruos profesional.  premios como Juego del Año, The Witcher 3: Wild Hunt es un juego de rol de mundo abierto de fantasía oscura.",
        image: "Imagenes/The Witcher 3.webp",
        size: "50 GB",
        developer: "CD Projekt Red",
        releaseDate: "19/05/2015",
        rating: "5/5",
        downloadLink: "#"
    },
    {
        id: 3,
        title: "Grand Theft Auto V",
        category: "Acción",
        description: "Grand Theft Auto V, desarrollado por Rockstar Games, es uno de los videojuegos más exitosos y aclamados de todos los tiempos. Ambientado en la ciudad ficticia de Los Santos, el juego combina acción, narrativa cinematográfica y un enorme mundo abierto lleno de posibilidades. ofrece a los jugadores la opción de explorar el galardonado mundo de Los Santos y el condado de Blaine con una resolución de 4K y disfrutar del juego a 60 fotogramas por segundo.",
        image: "Imagenes/GTAV-Review.webp",
        size: "110 GB",
        developer: "Rockstar North",
        releaseDate: "14/04/2015",
        rating: "4.8/5",
        downloadLink: "https://store.rockstargames.com/es/game/buy-gta-v?_gl=1*1ykyc3n*_ga*ODM4NjA0MTAxLjE3Mzc1OTUwMDI.*_ga_PJQ2JYZDQC*czE3NTE5OTA3NjAkbzIkZzEkdDE3NTE5OTA3NzkkajQxJGwwJGgw"
    },
    {
        id: 4,
        title: "Red Dead Redemption 2",
        category: "Acción",
        description: "Arthur Red Dead Redemption 2, desarrollado por Rockstar Games, es una obra maestra del género acción-aventura de mundo abierto, que te sumerge en el ocaso del salvaje oeste americano. y la banda de Van der Linde son forajidos en fuga. Con agentes federales y los mejores cazarrecompensas de la nación pisándoles los talones, la banda deberá atracar, robar y abrirse camino a través de la América hostil para sobrevivir.",
        image: "Imagenes/Red Dead Redemption 2.webp",
        size: "150 GB",
        developer: "Rockstar Games",
        releaseDate: "05/11/2019",
        rating: "4.9/5",
        downloadLink: "#"
    },
    {
        id: 5,
        title: "Ea Sports FC™ 23",
        category: "Deporte",
        description: "FIFA 23 lleva EA Sports FC™ 23 marca el inicio de una nueva era en los videojuegos de fútbol, combinando la tradición de FIFA con una evolución en jugabilidad, licencias y realismo. Desarrollado por EA Sports, este título ofrece una experiencia completa con miles de jugadores, clubes y ligas licenciadas de todo el mundo.e World's Game a la cancha con la tecnología HyperMotion2, la FIFA World Cup masculina y femenina, características de juego mejoradas y más.",
        image: "Imagenes/fifa 23.webp",
        size: "100 GB",
        developer: "EA Sports",
        releaseDate: "30/09/2022",
        rating: "4.2/5",
        downloadLink: "#"
    },
    {
        id: 6,
        title: "Pro Evolution Soccer 2006",
        category: "Deporte",
        description: "Lucha por la Pro Evolution Soccer 6, también conocido como PES 6, es uno de los títulos más emblemáticos de la saga desarrollada por Konami. Lanzado en 2006, se convirtió en un favorito indiscutible entre los fanáticos del fútbol por su jugabilidad rápida, controles intuitivos y realismo dentro del campo. en un intenso juego de batalla real gratuito donde 150 jugadores se enfrentan en la ciudad ficticia de Verdansk.",
        image: "Imagenes/pes 6.webp",
        size: "2 GB",
        developer: "Konami",
        releaseDate: "27/10/2006",
        rating: "4.3/5",
        downloadLink: "https://www.mediafire.com/file/0hmdetaz8f8yxub/PES_6.rar/file"
    },
    {
    id: 7,
    title: "Minecraft",
    category: "Aventura",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/2x1_NSwitch_Minecraft.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "https://www.minecraft.net/es-es/store/minecraft-deluxe-collection-pc?tabs=%7B%22details%22%3A0%7D"
    },
    {
        id: 8,
        title: "Grand Theft Auto: San Andreas",
        category: "Acción",
        description: "Grand Theft Auto: San Andreas, desarrollado por Rockstar Games, es uno de los videojuegos más icónicos de todos los tiempos. Ambientado en el estado ficticio de San Andreas (inspirado en California y Nevada), sigues la historia de Carl “CJ” Johnson, quien regresa a su hogar en Los Santos tras la muerte de su madre, solo para verse envuelto en una red de traiciones, corrupción y guerras de bandas.",
        image: "Imagenes/GrandTheftAutoSanAndreasTheD.webp",
        size: "4.7 GB",
        developer: "Rockstar North",
        releaseDate: "26/09/2005",
        rating: "4.1/5",
        downloadLink: "#"
    },
    {
    id: 9,
    title: "Call of Duty - Classic",
    category: "Acción",
    description: "Un juego de Call of Duty: Classic es la versión remasterizada del Call of Duty original lanzado en 2003 por Infinity Ward y publicado por Activision. Este título marcó el nacimiento de una de las sagas de disparos más influyentes de la historia, revolucionando el género con su enfoque cinematográfico del combate bélico. con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "Imagenes/Call of Duty Classic.webp", 
    size: "2 GB",
    developer: "Activision",
    releaseDate: "29/10/2003",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 10,
    title: "Need for speed most wanted",
    category: "Carrera",
    description: "Un juego de Need for Speed: Most Wanted, lanzado en 2005 por Electronic Arts, es uno de los títulos más icónicos de la saga NFS. Mezclando velocidad, personalización y persecuciones intensas, el juego te pone en la piel de un piloto callejero que debe escalar en la Blacklist: una lista de los corredores más buscados por la policía. con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "Imagenes/need for speed most wanted.webp", // Ruta relativa a tu imagen
    size: "20 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "https://store.steampowered.com/app/1262560/Need_for_Speed_Most_Wanted/"
    },
    {
    id: 11,
    title: "Pro Evolution Soccer 2024",
    category: "Deporte",
    description: "Un juego de eFootball 2024, la evolución de la icónica saga Pro Evolution Soccer (PES) de Konami, redefine la experiencia del fútbol digital con un enfoque completamente renovado. Con un motor gráfico avanzado, jugabilidad más realista y actualizaciones constantes, este título ofrece partidos más fluidos, estrategias más profundas y un entorno competitivo global. con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/PES 2024.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 12,
    title: "Ea Sports FC™ 20",
    category: "Aventura",
    description: "Un juego FIFA 20, desarrollado por EA Sports, trajo una combinación entre el fútbol profesional y el urbano, con el regreso del modo VOLTA Football, que permite jugar partidos callejeros en todo el mundo con reglas únicas y estilo libre. construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/FIFA 20.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 13,
    title: "Pro Evolution Soccer 2025",
    category: "Deporte",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/PES 2025.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 14,
    title: "Grand Theft Auto Vice City",
    category: "Acción",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/GTA VICE CITY.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 15,
    title: "Rocket League",
    category: "Aventura",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/Rocket League.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 16,
    title: "Plantas vs Zombies 3",
    category: "Aventura",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/PLANTAS VS ZOMBIES 3.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 17,
    title: "Pro Evolution Soccer 2018",
    category: "Deporte",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/PES 2018.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 18,
    title: "Ea Sports FC™ 21",
    category: "Deporte",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/FIFA 21.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 19,
    title: "Halo 2",
    category: "Aventura",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/Halo-2.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 20,
    title: "Blur",
    category: "Carrera",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/BLUR.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 21,
    title: "Pro Evolution Soccer 2019",
    category: "Deporte",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/PES 2019.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 22,
    title: "Ea Sports FC™ 22",
    category: "Deporte",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/FIFA 22.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 23,
    title: "Halo 3",
    category: "Acción",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/HALO 3.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 24,
    title: "Pro Evolution Soccer 2020",
    category: "Deporte",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/PES 2020.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 25,
    title: "HALO 4",
    category: "Aventura",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/HALO 4.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 26,
    title: "Pro Evolution Soccer 2021",
    category: "Deporte",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/PES 2021.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 27,
    title: "Pro Evolution Soccer 2022",
    category: "Deporte",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/PES 2024.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 28,
    title: "Ea Sports FC™ 24",
    category: "Deporte",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/FIFA 24.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "https://store.steampowered.com/app/2195250/EA_SPORTS_FC_24/"
    },
    {
    id: 29,
    title: "Pro Evolution Soccer 2024",
    category: "Deporte",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/PES 2024.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 30,
    title: "Ea Sports FC™ 20",
    category: "Deporte",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/FIFA 20.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 31,
    title: "Pro Evolution Soccer 2024",
    category: "Deporte",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/PES 2024.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 32,
    title: "Ea Sports FC™ 25",
    category: "Deporte",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/FIFA 2025.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "https://store.steampowered.com/app/2669320/EA_SPORTS_FC_25/"
    },
    {
    id: 33,
    title: "Pro Evolution Soccer 2023",
    category: "Deporte",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/PES 2023.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 34,
    title: "Ea Sports FC™ 20",
    category: "Deporte",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/FIFA 20.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 35,
    title: "Pro Evolution Soccer 2024",
    category: "Deporte",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/PES 2024.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
    {
    id: 36,
    title: "Ea Sports FC™ 20",
    category: "Deporte",
    description: "Un juego de construcción con bloques donde puedes explorar mundos generados aleatoriamente y construir cosas increíbles desde las más simples casas hasta los más grandiosos castillos.",
    image: "imagenes/FIFA 20.webp", // Ruta relativa a tu imagen
    size: "2 GB",
    developer: "Mojang Studios",
    releaseDate: "18/11/2011",
    rating: "4.7/5",
    downloadLink: "#"
    },
];

// Nuevos lanzamientos (últimos 3 juegos)
const newReleasesData = gamesData.slice(-3);

// DOM Elements
const gamesContainer = document.getElementById('games-container');
const newGamesSlider = document.getElementById('new-games-slider');
const gameModal = document.getElementById('game-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close-modal');
const categoryCards = document.querySelectorAll('.category-card');
const searchInput = document.querySelector('.search-box input');
const searchButton = document.querySelector('.search-box button');
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');
const newsletterForm = document.getElementById('newsletter-form');

// Mostrar juegos en el grid
function displayGames(games) {
    gamesContainer.innerHTML = '';
    
    games.forEach(game => {
        const gameCard = document.createElement('div');
        gameCard.className = 'game-card';
        gameCard.innerHTML = `
            <img src="${game.image}" alt="${game.title}" class="game-img">
            <div class="game-info">
                <h3 class="game-title">${game.title}</h3>
                <span class="game-category">${game.category}</span>
                <p class="game-description">${game.description}</p>
                <button class="download-btn" data-id="${game.id}">Descargar</button>
            </div>
        `;
        gamesContainer.appendChild(gameCard);
    });
    
    // Añadir event listeners a los botones de descarga
    document.querySelectorAll('.download-btn').forEach(button => {
        button.addEventListener('click', () => openGameModal(button.dataset.id));
    });
}

// Mostrar nuevos lanzamientos en el slider
function displayNewReleases(games) {
    newGamesSlider.innerHTML = '';
    
    games.forEach(game => {
        const sliderGame = document.createElement('div');
        sliderGame.className = 'slider-game';
        sliderGame.innerHTML = `
            <img src="${game.image}" alt="${game.title}" class="slider-game-img">
            <div class="slider-game-info">
                <h3 class="slider-game-title">${game.title}</h3>
                <p class="slider-game-category">${game.category}</p>
                <button class="btn" data-id="${game.id}">Ver detalles</button>
            </div>
        `;
        newGamesSlider.appendChild(sliderGame);
    });
    
    // Añadir event listeners a los botones de detalles
    document.querySelectorAll('.slider-game .btn').forEach(button => {
        button.addEventListener('click', () => openGameModal(button.dataset.id));
    });
}

// Abrir modal con los detalles del juego
function openGameModal(gameId) {
    const game = gamesData.find(g => g.id == gameId);
    
    if (game) {
        modalBody.innerHTML = `
            <img src="${game.image}" alt="${game.title}" class="modal-game-img">
            <h2 class="modal-game-title">${game.title}</h2>
            <div class="modal-game-meta">
                <span><i class="fas fa-calendar-alt"></i> ${game.releaseDate}</span>
                <span><i class="fas fa-star"></i> ${game.rating}</span>
                <span><i class="fas fa-download"></i> ${game.size}</span>
            </div>
            <p class="modal-game-description">${game.description}</p>
            
            <div class="modal-game-details">
                <div class="detail-card">
                    <h4>Desarrollador</h4>
                    <p>${game.developer}</p>
                </div>
                <div class="detail-card">
                    <h4>Categoría</h4>
                    <p>${game.category}</p>
                </div>
                <div class="detail-card">
                    <h4>Tamaño</h4>
                    <p>${game.size}</p>
                </div>
                <div class="detail-card">
                    <h4>Fecha de lanzamiento</h4>
                    <p>${game.releaseDate}</p>
                </div>
            </div>
            
            <a href="${game.downloadLink}" class="modal-download-btn">Descargar ahora</a>
        `;
        
        gameModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Cerrar modal
function closeGameModal() {
    gameModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Filtrar juegos por categoría
function filterByCategory(category) {
    if (category === 'todos') {
        displayGames(gamesData);
    } else {
        const filteredGames = gamesData.filter(game => game.category.toLowerCase() === category.toLowerCase());
        displayGames(filteredGames);
    }
}

// Buscar juegos
function searchGames(query) {
    const filteredGames = gamesData.filter(game => 
        game.title.toLowerCase().includes(query.toLowerCase()) || 
        game.description.toLowerCase().includes(query.toLowerCase()) ||
        game.category.toLowerCase().includes(query.toLowerCase())
    );
    displayGames(filteredGames);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Mostrar todos los juegos al cargar la página
    displayGames(gamesData);
    displayNewReleases(newReleasesData);
    
    // Cerrar modal al hacer clic en la X
    closeModal.addEventListener('click', closeGameModal);
    
    // Cerrar modal al hacer clic fuera del contenido
    gameModal.addEventListener('click', (e) => {
        if (e.target === gameModal) {
            closeGameModal();
        }
    });
    
    // Filtrar por categoría
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            filterByCategory(card.dataset.category);
            
            // Remover clase activa de todas las tarjetas
            categoryCards.forEach(c => c.classList.remove('active'));
            
            // Añadir clase activa a la tarjeta seleccionada
            card.classList.add('active');
        });
    });
    
    // Buscar juegos al hacer clic en el botón de búsqueda
    searchButton.addEventListener('click', () => {
        searchGames(searchInput.value);
    });
    
    // Buscar juegos al presionar Enter en el input de búsqueda
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchGames(searchInput.value);
        }
    });
    
    // Slider de nuevos lanzamientos
    prevBtn.addEventListener('click', () => {
        newGamesSlider.scrollBy({ left: -300, behavior: 'smooth' });
    });
    
    nextBtn.addEventListener('click', () => {
        newGamesSlider.scrollBy({ left: 300, behavior: 'smooth' });
    });
    
    // Formulario de newsletter
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input').value;
        alert(`¡Gracias por suscribirte con el correo ${email}! Pronto recibirás nuestras novedades.`);
        newsletterForm.reset();
    });
});

// Smooth scrolling para los enlaces del menú
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Cambiar el color del header al hacer scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(41, 47, 54, 0.95)';
        header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.2)';
    } else {
        header.style.backgroundColor = 'var(--dark-color)';
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Función para buscar juegos
function searchGames(query) {
    const searchTerm = query.toLowerCase().trim();
    
    if (!searchTerm) {
        displayGames(gamesData); // Mostrar todos si la búsqueda está vacía
        return;
    }

    const filteredGames = gamesData.filter(game => 
        game.title.toLowerCase().includes(searchTerm) || 
        game.description.toLowerCase().includes(searchTerm) ||
        game.category.toLowerCase().includes(searchTerm)
    );

    if (filteredGames.length > 0) {
        displayGames(filteredGames);
    } else {
        showNoResultsMessage(searchTerm);
    }
}

// Función para mostrar mensaje cuando no hay resultados
function showNoResultsMessage(searchTerm) {
    gamesContainer.innerHTML = `
        <div class="no-results">
            <i class="fas fa-gamepad"></i>
            <h3>No se encontraron juegos para "${searchTerm}"</h3>
            <p>Intenta con otro término de búsqueda</p>
        </div>
    `;
}

// Modifica el event listener para la búsqueda
searchButton.addEventListener('click', () => {
    const searchTerm = searchInput.value;
    searchGames(searchTerm);
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const searchTerm = searchInput.value;
        searchGames(searchTerm);
    }
});

// Función para abrir el modal
function openGameModal(gameId) {
    const game = gamesData.find(g => g.id == gameId);
    
    if (game) {
        modalBody.innerHTML = `
            <img src="${game.image}" alt="${game.title}" class="modal-game-img">
            <h2 class="modal-game-title">${game.title}</h2>
            <div class="modal-game-meta">
                <span><i class="fas fa-calendar-alt"></i> ${game.releaseDate}</span>
                <span><i class="fas fa-star"></i> ${game.rating}</span>
                <span><i class="fas fa-download"></i> ${game.size}</span>
            </div>
            <p class="modal-game-description">${game.description}</p>
            
            <div class="modal-game-details">
                <div class="detail-card">
                    <h4>Desarrollador</h4>
                    <p>${game.developer}</p>
                </div>
                <div class="detail-card">
                    <h4>Categoría</h4>
                    <p>${game.category}</p>
                </div>
                <div class="detail-card">
                    <h4>Tamaño</h4>
                    <p>${game.size}</p>
                </div>
                <div class="detail-card">
                    <h4>Fecha de lanzamiento</h4>
                    <p>${game.releaseDate}</p>
                </div>
            </div>
            
            <a href="${game.downloadLink}" class="modal-download-btn">Descargar ahora</a>
        `;
        
        gameModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Añadir event listener al botón de cerrar
        document.querySelector('.close-modal').addEventListener('click', closeGameModal);
    }
}

// Función para cerrar el modal
function closeGameModal() {
    gameModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Event listener para cerrar al hacer clic fuera del contenido
gameModal.addEventListener('click', function(e) {
    if (e.target === this) {
        closeGameModal();
    }
});


// Configuración de paginación
const gamesPerPage = 12; // Juegos por página
let currentPage = 1;

// Función para mostrar juegos con paginación
function displayPaginatedGames(page) {
    const startIndex = (page - 1) * gamesPerPage;
    const endIndex = startIndex + gamesPerPage;
    const paginatedGames = gamesData.slice(startIndex, endIndex);
    
    displayGames(paginatedGames);
    updatePaginationControls();
}

// Función para actualizar los controles de paginación
function updatePaginationControls() {
    const totalPages = Math.ceil(gamesData.length / gamesPerPage);
    const paginationContainer = document.getElementById('pagination-controls');
    paginationContainer.innerHTML = '';
    
    for (let i = 1; i <= totalPages; i++) {
        const pageButton = document.createElement('button');
        pageButton.textContent = i;
        pageButton.className = `page-btn ${i === currentPage ? 'active' : ''}`;
        pageButton.addEventListener('click', () => {
            currentPage = i;
            displayPaginatedGames(currentPage);
        });
        paginationContainer.appendChild(pageButton);
    }
}

// Modifica el event listener del DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    displayPaginatedGames(currentPage);
    
    
});