<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mena Store</title>
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="icon" href="Imagenes/ori_3899851_l6al809aqpnzodmkjvs6.webp" type="">
</head>
<body>
    
    <header class="header">
        <div class="container">
            <a href="#inicio" class="logo">Mena<span>Store</span></a>
            <nav class="nav">
                <ul>
                    <li><a href="#inicio">Inicio</a></li>
                    <li><a href="#juegos">Juegos</a></li>
                    <li><a href="#contacto">Contacto</a></li>
                </ul>
            </nav>
            <div class="search-box">
                <input type="text" id="search-input" placeholder="Buscar...">
                <button id="search-button"><i class="fas fa-search"></i></button>
            </div>
        </div>
    </header>

    

    <section class="hero" id="inicio">
        <div class="container">
            <div class="hero-content">
                <h1>Los mejores juegos para PC en un solo lugar</h1>
                <p>Descarga gratis los juegos más populares y demandados del momento</p>
                <a href="#juegos" class="btn">Explorar Juegos</a>
            </div>
        </div>
    </section>

    

    <section class="games-section" id="juegos">
    <div class="container">
        <h2 class="section-title">Juegos Disponibles</h2>
        <div class="games-grid" id="games-container">
            <!-- Los juegos se cargarán dinámicamente -->
        </div>
        
        <!-- Controles de paginación -->
        <div class="pagination-container">
            <div id="pagination-controls" class="pagination-controls"></div>
        </div>
    </div>
</section>

    <section class="newsletter">
        <div class="container">
            <div class="newsletter-content">
                <h2>Suscríbete a nuestro boletín</h2>
                <p>Recibe las últimas novedades y ofertas exclusivas directamente en tu correo.</p>
                <form id="newsletter-form">
                    <input type="email" placeholder="Tu correo electrónico" required>
                    <button type="submit" class="btn">Suscribirse</button>
                </form>
            </div>
        </div>
    </section>

    

    <footer class="footer" id="contacto">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-col">
                    <h3>Mena Store</h3>
                    <p>El mejor lugar para descargar juegos para PC. Ofrecemos una amplia selección de títulos populares y clásicos.</p>
                    <div class="social-links">
                        <a href="#"><i class="fab fa-facebook"></i></a>
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-discord"></i></a>
                    </div>
                </div>
                <div class="footer-col">
                    <h3>Enlaces Rápidos</h3>
                    <ul>
                        <li><a href="#inicio">Inicio</a></li>
                        <li><a href="#juegos">Juegos</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h3>Legal</h3>
                    <ul>
                        <li><a href="#">Términos de servicio</a></li>
                        <li><a href="#">Política de privacidad</a></li>
                        <li><a href="#">Contacto</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h3>Contacto</h3>
                    <ul>
                        <li><i class="fas fa-envelope"></i> yojhanmena@gmail.com</li>
                        <li><i class="fas fa-phone"></i> +57 3206557658</li>
                        <li><i class="fas fa-map-marker-alt"></i> Ciudad Quibdó, Colombia</li>
                    </ul>
                </div>
            </div>
            <div class="copyright">
                <p>&copy; 2025 Mena Store. Todos los derechos reservados.</p>
            </div>
        </div>
    </footer>

    <div class="game-modal" id="game-modal">
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <div class="modal-body" id="modal-body">
            </div>
        </div>
    </div>

 <!-- Coloca esto antes del cierre de </body> -->
<div class="whatsapp-btn-wrapper">
    <a href="https://wa.me/5215512345678?text=Hola,%20tengo%20una%20consulta" 
       class="whatsapp-btn" 
       target="_blank"
       aria-label="Chat por WhatsApp">
       <div class="whatsapp-logo"></div>
    </a>
    <span class="whatsapp-tooltip">¿Necesitas ayuda?</span>
</div>

    <script src="script.js"></script>
</body>
</html>