/* =============================================================
   GLIFOS — configuración editable
   =============================================================
   Este es el ÚNICO archivo que tocarás para el día a día.
   Tiene tres partes: (1) el concurso activo, (2) el glifo del día,
   (3) los patrocinadores. Todo está explicado abajo.

   IDIOMAS · IMPORTANTE
   --------------------
   Cualquier TEXTO de este archivo puede escribirse de dos formas:
     a) Una sola frase  ->  "Texto igual en los tres idiomas"
     b) Traducido        ->  { es: "...", gl: "...", ca: "..." }
   Si usas la forma (b), la web mostrará cada idioma según el que elija
   el visitante. Si dejas una sola frase, saldrá igual en los tres.
   (Los enlaces, imágenes, fechas numéricas, etc. no se traducen.)
   ============================================================= */
(function () {
  "use strict";

  window.__CONFIG__ = {

    // Próximo concurso (sale en la cabecera de la portada). Deja "" para ocultarlo.
    // Puedes poner una sola frase o traducirla con { es, gl, ca } (ver nota de idiomas arriba).
    nextContest: "",

    instagram: "https://instagram.com/glifos.juego",
    instagramHandle: "@glifos.juego",

    /* ---------------------------------------------------------
       (1) CONCURSO ACTIVO
       ---------------------------------------------------------
       Cuando haya un concurso en marcha, rellena esto para que
       la web lo anuncie. Cuando NO haya concurso, déjalo en null:
           activeContest: null,
       y la web mostrará automáticamente el último concurso pasado.
       - season: "verano" (Personajes) o "navidad" (Películas)
       - week / glyphNo: opcionales, solo para el cartelito de la portada.
    --------------------------------------------------------- */
    activeContest: { year: 2026, category: "peliculas", started: true },
    // La nueva edición (Navidad 2026 · Películas) todavía NO ha empezado:
    //   con started:false la clasificación sale en blanco ("Próximamente").
    // Cuando arranque, cambia a started:true (o quítalo) y se mostrará el ranking.
    // Si en algún momento no hay ninguna edición en el horizonte, pon activeContest: null
    //   y la web mostrará automáticamente el último concurso pasado.
    //   formato:  { year, category:"personajes"|"peliculas", started:true/false, week, glyphNo }

    /* ---------------------------------------------------------
       (2) GLIFO DEL DÍA
       ---------------------------------------------------------
       Solo tiene sentido cuando hay concurso en marcha.
       Pon la imagen del jeroglífico de hoy en assets/img/ y su ruta aquí.
       NO pongas la respuesta mientras el concurso está en marcha:
       la web enseñará el glifo y mandará a responder a Instagram.
       Cuando no haya glifo del día, déjalo en null:
           dailyGlyph: null,
    --------------------------------------------------------- */
    dailyGlyph: { date: "2026-12-25", image: "assets/img/glifos/2026-peliculas-10.webp", number: 10 },
    // Cuando haya glifo del día, rellena aquí:  { date, image, number }
    // Cuando no haya glifo del día (p. ej. entre semanas), déjalo en null.

    /* ---------------------------------------------------------
       (3) PATROCINADORES
       ---------------------------------------------------------
       Marcas y negocios amigos que dan premios. Añade los que quieras.
       Campos de cada patrocinador (solo "name" es obligatorio; el resto,
       si lo dejas en "" o lo quitas, simplemente no se muestra).
       Los textos (description, prize) se pueden traducir con { es, gl, ca }:
         - name:        nombre del negocio (no se traduce)
         - description:  frase breve que lo describe (se puede traducir)
         - prize:        qué premio aporta (se puede traducir)
         - photo:        foto del negocio/producto; sale como cabecera de
                         la tarjeta. Guárdala en assets/img/sponsors/ y pon
                         aquí su ruta. Si no hay, se usa un fondo decorativo.
         - photos:       si tienes varias fotos, usa este campo (una lista)
                         en vez de "photo" y saldrán como galería deslizable:
                         photos: ["ruta/foto1.webp", "ruta/foto2.webp"]
         - logo:         logo cuadrado; sale como chapa sobre la foto.
                         Si no hay, se usa la inicial del nombre.
         - web:          enlace a su página web
         - instagram:    enlace a su perfil de Instagram
       Estos también aparecen salpicados en la portada.
       (Consejo: convierte las imágenes a .webp, igual que los glifos.)
    --------------------------------------------------------- */
    // Plantilla completa (copia este bloque y rellénalo para un patrocinador real).
    // Fíjate en "description"/"prize": se pueden dejar como una frase o traducir con { es, gl, ca }.
    // {
    //   name: "Nombre del negocio",
    //   description: { es: "Frase en castellano", gl: "Frase en galego", ca: "Frase en català" },
    //   prize: "Qué premio aporta",   // (o traducido con { es, gl, ca })
    //   photos: ["assets/img/sponsors/foto1.webp", "assets/img/sponsors/foto2.webp"],
    //   logo:  "assets/img/sponsors/logo.webp",
    //   web:       "https://susitio.com",
    //   instagram: "https://instagram.com/suusuario"
    // },
    sponsors: [
      {
        name: "Cazoliñas",
        description: { es: "Decoración artesanal hecha en Galicia", gl: "Decoración artesanal feita en Galicia", ca: "Decoració artesanal feta a Galícia" },
        prize:       { es: "Pieza artesanal de decoración",         gl: "Peza artesanal de decoración",          ca: "Peça artesanal de decoració" },
        photos: ["assets/img/sponsors/cazolinas_premio1.webp", "assets/img/sponsors/cazolinas_premio2.webp", "assets/img/sponsors/cazolinas_premio3.webp"],
        logo: "assets/img/sponsors/logo_cazolinas.webp",
        web: "https://drive.google.com/file/d/1PoT_g1AhMI_F0SoCO5lc5nbAH6-agHpv/view?fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQPOTM2NjE5NzQzMzkyNDU5AAGnV3PgQd9kK0supz7KSM9AohmVyCMQWm1vaIroxEgYXXBtoi2Xw7hsgN1H4uM_aem_cnPZ5eI7ZT4IZCyveosvtA", instagram: "https://instagram.com/cazolinhas", tiktok:"https://www.tiktok.com/@cazolinhas"
      },
      {
        name: "Rhapsody in Art",
        description: { es: "Estampados, totes y pegatinas inspirados en la naturaleza", gl: "Estampados, totes e pegatinas inspirados na natureza", ca: "Estampats, totes i adhesius inspirats en la natura" },
        prize:       { es: "Ilustraciones, pegatinas y una tote",                       gl: "Ilustracións, pegatinas e unha tote",                     ca: "Il·lustracions, adhesius i una tote" },
        photos: ["assets/img/sponsors/rhapsody_1.webp", "assets/img/sponsors/rhapsody_2.webp", "assets/img/sponsors/rhapsody_3.webp"],
        logo: "assets/img/sponsors/logo_rhapsody.webp",
        web: "https://rhapsodyinart.my.canva.site/rhapsody-in-art",
        instagram: "https://www.instagram.com/rhapsody_in_art/",
        etsy: "https://www.etsy.com/uk/shop/RhapsodylnArt"
      },
      {
        name: "Rabudarte",
        description: { es: "Diseño gráfico con rabia creativa", gl: "Deseño gráfico con rabia creativa", ca: "Disseny gràfic amb ràbia creativa" },
        prize:       { es: "Ilustración y tote",               gl: "Ilustración e tote",              ca: "Il·lustració i tote" },
        photos: ["assets/img/sponsors/rabudarte_2.webp", "assets/img/sponsors/rabudarte_3.webp", "assets/img/sponsors/rabudarte_1.webp"],
        logo: "assets/img/sponsors/logo_rabudarte.webp",
        instagram: "https://www.instagram.com/rabud.arte"
      },
      {
        name: "Thebes Moda",
        description: { es: "Tiendas multimarca", gl: "Tendas multimarca", ca: "Botigues multimarca" },
        prize:       { es: "Prenda de ropa",     gl: "Peza de roupa",     ca: "Peça de roba" },
        photos: ["assets/img/sponsors/thebes_1.webp", "assets/img/sponsors/thebes_2.webp", "assets/img/sponsors/thebes_3.webp"],
        logo: "assets/img/sponsors/logo_thebes.webp",
        web: "https://thebesmoda.com/",
        instagram: "https://www.instagram.com/thebesmoda",
        tiktok: "https://www.tiktok.com/@thebes.moda"
      },
      {
        name: "Ana Banana Craft",
        description: { es: "Crochet para los más peques", gl: "Crochet para os máis peques", ca: "Ganxet per als més menuts" },
        prize:       { es: "Una pieza de crochet",        gl: "Unha peza de crochet",       ca: "Una peça de ganxet" },
        photos: ["assets/img/sponsors/anabanana_1.webp", "assets/img/sponsors/anabanana_2.webp", "assets/img/sponsors/anabanana_3.webp"],
        logo: "assets/img/sponsors/logo_anabanana.webp",
        instagram: "https://www.instagram.com/anabanana.craft"
      }
    ],

    /* ---------------------------------------------------------
       (4) PATROCINADORES ANTERIORES
       ---------------------------------------------------------
       Negocios que colaboraron en ediciones pasadas y ya no están.
       Salen al final de la página de Premios como agradecimiento,
       con su logo y su nombre (sin enlace). Solo "name" y "logo".
    --------------------------------------------------------- */
    oldSponsors: [
      { name: "Ceramiques Morte",   logo: "assets/img/sponsors/ant_morte.webp", fill: true },
      { name: "Boira Atelier",      logo: "assets/img/sponsors/ant_boira.webp" },
      { name: "Abstract by Lin",    logo: "assets/img/sponsors/ant_lin.webp" },
      { name: "Aphrodite",          logo: "assets/img/sponsors/ant_aphrodite.webp" },
      { name: "Identik3d",          logo: "assets/img/sponsors/ant_identik.webp" },
      { name: "Painfully Accurated", logo: "assets/img/sponsors/ant_painfully.webp" },
      { name: "Cycling Champion",   logo: "assets/img/sponsors/ant_cycling.webp" },
      { name: "Rodrigo Ramos",      logo: "assets/img/sponsors/ant_rodrigo.webp" },
      { name: "Whitenu",            logo: "assets/img/sponsors/ant_whitenu.webp" },
      { name: "Rare",               logo: "assets/img/sponsors/ant_rare.webp" }
    ]
  };
})();
