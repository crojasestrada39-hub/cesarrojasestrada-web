/* ============================================================
   MÚSICA DEL DR. CESAR ROJAS ESTRADA: edite solo este archivo.
   - "publicado": true cuando el volumen ya está en las plataformas.
   - "escuchar_es" / "escuchar_en": pegue el enlace del álbum en Spotify.
     Si queda null, el botón lleva a su página de artista en Spotify.
   ============================================================ */
window.ARTISTA = {
 spotify: "https://open.spotify.com/artist/0XASq0JXahAAog2EVMMOn1",
 youtube: "https://www.youtube.com/@CesarRojasEstrada",
 tiktok:  "https://www.tiktok.com/@cesarrojasestrada"
};

/* ============================================================
   CANCIONES DEL LIBRO «EL SECRETO DE LA MARCA DEL AMOR» (página del QR)
   Cada capítulo se abre con una canción. Una línea por capítulo:
     ["capítulo", "VOLUMEN-NÚMERO"]   (capítulo: "Prólogo", "1"... "38", "Epílogo")
   El capítulo N abre en cesarrojasestrada.com/musica/la-marca-del-amor/#N
   (#prologo y #epilogo para los otros dos). "III-02" = Vol. III, canción 2
   según el catálogo. Opcional, enlace propio: ["5", "IV-06", "https://es", "https://en"]
   ============================================================ */
window.LIBRO = [
 ["Prólogo", "I-02"],
 ["1", "III-02"],
 ["2", "II-03"],
 ["3", "I-01"],
 ["4", "III-03"],
 ["5", "IV-06"],
 ["6", "IV-01"],
 ["7", "IX-08"],
 ["8", "II-05"],
 ["9", "III-04"],
 ["10", "IV-08"],
 ["11", "II-06"],
 ["12", "V-08"],
 ["13", "V-10"],
 ["14", "II-11"],
 ["15", "II-07"],
 ["16", "IV-03"],
 ["17", "V-11"],
 ["18", "IX-10"],
 ["19", "V-05"],
 ["20", "V-06"],
 ["21", "III-13"],
 ["22", "III-01"],
 ["23", "I-11"],
 ["24", "II-12"],
 ["25", "I-04"],
 ["26", "VI-08"],
 ["27", "VI-07"],
 ["28", "III-08"],
 ["29", "VII-06"],
 ["30", "IX-05"],
 ["31", "VII-14"],
 ["32", "III-09"],
 ["33", "IX-09"],
 ["34", "II-09"],
 ["35", "VIII-15"],
 ["36", "IX-13"],
 ["37", "IX-06"],
 ["38", "IX-01"],
 ["Epílogo", "I-12"]
];

/* ============================================================
   EXTRAS DE LA PÁGINA DEL LIBRO
   - amazon: pegue el enlace del libro en Amazon cuando esté publicado.
   - mensaje_video: nombre del video del autor (ej. "mensaje.mp4") cuando lo tenga.
   ============================================================ */
window.LIBRO_EXTRA = {
 amazon: null,
 mensaje_video: null
};

window.VOLUMENES = [
{"vol": "I", "es": "Soy lo que soy", "en": "I Am What I Am", "publicado": true, "escuchar_es": null, "escuchar_en": null, "canciones": [["Soy lo que soy", "I Am What I Am"], ["La Marca del Amor", "The Mark of Love"], ["Porque Luché por la Vida", "Because I Fought for Life"], ["Solo Fue un Sueño", "It Was Just a Dream"], ["Consejo de Amor", "Advice on Love"], ["Para Ti Mujer", "For You, Woman"], ["Para Mi Mosa Linda", "For My Beautiful Mosa"], ["Así Será, Así Debe Ser", "This Is How It'll Be"], ["El Último Romántico", "The Last Romantic"], ["Por Siempre Te Amaré", "I Will Always Love You - For You"], ["La Noche Rosa", "Pink Night"], ["Por Siempre Juntos", "Forever Together"], ["Nuestra Noche de Ensueño", "Our Night of Dreams"], ["Admirador de Siempre", "Forever Your Admirer"], ["Dimensiones del Amor", "Dimensions of Love"]]},
{"vol": "II", "es": "Latidos del Destino", "en": "Destiny's Beat", "publicado": true, "escuchar_es": null, "escuchar_en": null, "canciones": [["El Último Que Cree en el Amor", "The Last One Who Believes in Love"], ["Olor a Canela", "Scent of Cinnamon"], ["Reto Funky (c)", "Groove of Love"], ["Te Añoro en Silencio", "I Miss You in Silence"], ["Latidos del Destino", "Heartbeats of Destiny"], ["Sígueme al Mar Azul", "Follow Me to the Blue Sea"], ["Tu Aroma de Café", "Scent of Coffee"], ["Adiós por Ti, Adiós por Mí", "Goodbye for You, Goodbye for Me"], ["Resistiré por Ti", "I Will Resist for You"], ["Princesa de Mi Vida", "Princess of My Life"], ["Rompe el Hielo", "Break the Ice"], ["Día de Flores Negras", "Day of Black Flowers"], ["Otro Horizonte", "Another Horizon"], ["Hasta el Infinito", "To Infinity"], ["Hoy Soy el Hombre Feliz", "Today I Am the Happy Man"]]},
{"vol": "III", "es": "Crucero del Amor", "en": "The Cruise of Love", "publicado": true, "escuchar_es": null, "escuchar_en": null, "canciones": [["Crucero del Amor", "The Cruise of Love"], ["Nuestra Década de Oro", "Our Golden Decade"], ["La Llamada que lo Cambió Todo", "The Call That Changed Everything"], ["Cita Bajo la Luna", "Moonlight Rendezvous"], ["Tentación Sublime", "Sublime Temptation"], ["Solo Tú", "Only You"], ["Mi Primavera Eterna", "My Eternal Spring"], ["Tesoro Escondido", "Hidden Treasure"], ["Nuevos Rumbos", "New Paths"], ["Minutos de Paraíso", "Minutes of Paradise"], ["Reina de Mi Fiesta", "Queen of My Party"], ["Mujer de Cincuenta", "Fifty-Year-Old Woman"], ["Cicatrices que Hablan", "Scars That Speak"], ["Elegir con los Ojos Abiertos", "Choosing with Open Eyes"], ["Juicio del Amor", "The Judgment of Love"]]},
{"vol": "IV", "es": "Aeropuerto de Papel", "en": "Paper Airport", "publicado": true, "escuchar_es": null, "escuchar_en": null, "canciones": [["Límites de la Ética", "Boundaries of Ethics"], ["Amor Imposible", "Impossible Love"], ["No Vuelvas", "Don't Come Back"], ["Mujer Escondida", "Hidden Woman"], ["Amor Efímero", "Fleeting Love"], ["Mujer del Mañana", "Woman of Tomorrow"], ["Feliz Día de la Mujer", "Happy Women's Day"], ["Aeropuerto de Papel", "Paper Airport"], ["La Puerta Abierta", "The Open Door"], ["Volverás a Mi Tierra  (Cambiar voz)", "You Will Return to My Homeland"], ["Lo Que Tenía Que Pasar  (Cambiar voz)", "What Had to Happen"], ["Preso en Tu Libertad", "Prisoner of Your Freedom"], ["Resurrección (mejorar)", "Resurrection"], ["Liberación del Amor", "Liberation of Love"], ["Una Sola Dirección", "One Single Direction"]]},
{"vol": "V", "es": "Eres Mi Todo", "en": "You Are My Everything", "publicado": false, "escuchar_es": null, "escuchar_en": null, "canciones": [["Ponte Bella", "Be Beautiful"], ["No Fui Tu Único Hombre", "I Wasn't Your Only Man"], ["Renovar los Votos", "Renewing Our Vows"], ["Te Esperé Demasiado", "I Waited Too Long for You"], ["Nuestros Pasados Nos Ganaron", "Our Past Overtook Us"], ["Hoy Salgo de Aquí", "Today I Leave This Place"], ["Sanar Para Amar", "Heal to Love"], ["Una Noche en Español", "One Night in Spanish"], ["La Solté con Amor", "I Let Her Go with Love"], ["Música del Ayer", "Music of Yesterday"], ["Te Busqué en el Viento", "I Looked for You in the Wind"], ["El Día del Encuentro", "The Day of Our Encounter"], ["Tu Vuelo, Mi Tierra", "Your Flight, My Home"], ["Te Ofrezco Mi Corazón", "I Offer You My Heart"], ["Eres Mi Todo", "You Are My Everything"]]},
{"vol": "VI", "es": "Libres por Siempre", "en": "Free Forever", "publicado": false, "escuchar_es": null, "escuchar_en": null, "canciones": [["Mi Destino Eres Tú", "You Are My Destiny"], ["Contigo, Todo Está Bien", "With You, Everything Is Fine"], ["Contigo Aprendí a Amar", "I Learned to Love With You"], ["Bajo la Misma Estrella", "Under the Same Star"], ["Nacimos Para Estar Juntos", "We Were Born to Be Together"], ["Contigo Aprendí a Ser", "With You I Learned to Be"], ["Libres Por Siempre", "Free Forever"], ["No Estás Derrotado", "You're Not Defeated"], ["La Llama de Tu Amor", "The Flame of Your Love"], ["El Amor Eres Tú", "Love Is You"], ["Mientras Tú Existas", "As Long As You Exist"], ["Preso de Tu Libertad", "Prisoner of Your Freedom"], ["Eres Mi Realidad", "You Are My Reality"], ["Bella", "Beautiful"], ["Pienso en Ti", "I Think of You"]]},
{"vol": "VII", "es": "Enamorado", "en": "In Love", "publicado": false, "escuchar_es": null, "escuchar_en": null, "canciones": [["Te Quiero Por Todo", "I Love You For Everything"], ["Déjame Que Te Quiera", "Let Me Love You"], ["Blancura que Respira", "Whiteness That Breathes"], ["Dos Almas en la Noche", "Two Souls in the Night"], ["Barra Libre de Poesía", "Open Bar of Poetry"], ["El Signo del Amor", "The Sign of Love"], ["Tu Verano Eterno", "Your Eternal Summer"], ["Tu Nombre en Mi Boca", "Your Name in My Mouth"], ["Enamorado", "In Love"], ["Juntos en el Tiempo", "Together in Time"], ["Vanguardia", "Avant-Garde"], ["Llegarás Distinta", "You'll Arrive Different"], ["Después del Amor", "After Love"], ["Era Yo", "It Was Me"], ["Te Quiero Como Selva Virgen", "I Love You Like a Virgin Jungle"]]},
{"vol": "VIII", "es": "La Travesía del Amor", "en": "The Journey of Love", "publicado": false, "escuchar_es": null, "escuchar_en": null, "canciones": [["Somos Más Que Dos", "We Are More Than Two"], ["Amor Hallado", "Found Love"], ["Tinta en la Piel", "Ink on Your Skin"], ["No Te Escribo Tanto", "I Don't Write to You So Often"], ["Mano a Mano", "Hand in Hand"], ["La Travesía del Amor", "The Journey of Love"], ["No Me Separes", "Don't Push Me Away"], ["Me Quieres", "Do You Love Me"], ["Radiante", "Radiant"], ["Libre Este Sábado", "Free This Saturday"], ["Mi Habitación Es Pista", "My Room Is the Dancefloor"], ["Naceré de Nuevo", "I Will Be Born Again"], ["Hoy Es Tu Gran Día", "Today Is Your Great Day"], ["Para Siempre", "Forever"], ["Superando Al Enemigo Interior", "Overcoming the Inner Enemy"], ["No Soy de Tu Mundo", "I'm Not of Your World"]]},
{"vol": "IX", "es": "Solo para Ti", "en": "Only for You", "publicado": false, "escuchar_es": null, "escuchar_en": null, "canciones": [["Solo Para Ti", "Only For You"], ["Solo Por Ahora", "Just For Now"], ["Mi Nena Amada", "My Beloved Girl"], ["No Puedo Soltarte Esta Noche", "Can't Let Go Tonight"], ["Mujer Sabia", "Wise Woman"], ["Toco el Vidrio", "I Touch the Glass"], ["Hoy en Tu Cumpleaños", "On Your Birthday"], ["Amor Prohibido", "Forbidden Love"], ["Horas de Amor y Odio", "Hours of Love and Hate"], ["Recuerdos Eternos", "Eternal Memories"], ["Insistiré por Tu Amor", "I Will Strive For Your Love"], ["Recuerdos que Viven en Mí", "Memories That Live Within Me"], ["Hasta el Silencio Canta", "Even Silence Sings"], ["Te Conocí Tarde", "I Met You Late"], ["Parte del Archivo", "Part of the Archive"], ["Fuiste Tú", "It Was You"]]}
];
