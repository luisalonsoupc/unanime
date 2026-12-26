const TOPICS = {
  es: `Mamíferos|Aves|Reptiles|Anfibios|Peces|Insectos|Arácnidos|Crustáceos|Moluscos|Dinosaurios|Marsupiales|Cetáceos|Primates|Felinos|Cánidos|Roedores|Ungulados|Rapaces|Aves marinas|Aves acuáticas|Cosas que flotan|Cosas que se hunden|Cosas que se desplazan en grupo|Cosas que construyen refugios|Cosas que viven en agua dulce|Cosas que viven en zonas húmedas|Cosas que producen sonidos|Cosas que cambian de forma|Cosas que se almacenan|Cosas que se conservan|Cosas que se transportan
Árboles|Arbustos|Hierbas|Helechos|Musgos|Algas|Hongos|Líquenes|Coníferas|Palmeras|Cactus|Suculentas|Plantas acuáticas|Plantas medicinales|Plantas aromáticas|Plantas carnívoras|Plantas trepadoras|Plantas tropicales|Plantas alpinas|Árboles frutales|Árboles caducifolios|Árboles perennes|Bambúes|Cereales|Legumbres|Hortalizas|Verduras|Frutas|Bayas|Cítricos|Frutos secos|Semillas|Raíces|Tubérculos|Flores|Pétalos|Hojas|Tallos|Raíces comestibles|Especias|Plantas textiles|Plantas ornamentales|Plantas silvestres|Plantas del desierto|Plantas de interior
Frutas|Hierbas culinarias|Setas|Quesos|Embutidos|Panes|Pasteles|Galletas|Postres|Sopas|Ensaladas|Salsas|Guisos|Arroces|Pastas|Carnes|Pescados|Mariscos|Huevos|Lácteos|Aceites|Vinagres|Mermeladas|Conservas|Fermentados|Chocolates|Caramelos|Helados|Bocadillos|Aperitivos|Cocinas|Recetas|Bebidas|Zumos|Infusiones|Cafés|Tés|Vinos|Cervezas|Licores|Refrescos|Aguas minerales
Herramientas|Utensilios|Muebles|Electrodomésticos|Vajillas|Cubiertos|Recipientes|Contenedores|Envases|Tejidos|Prendas|Calzado|Sombreros|Joyas|Accesorios|Juguetes|Instrumentos musicales|Instrumentos de cuerda|Instrumentos de viento|Instrumentos de percusión|Vehículos|Bicicletas|Motocicletas|Automóviles|Camiones|Barcos|Aviones|Trenes|Máquinas|Motores|Materiales|Metales|Maderas|Piedras|Minerales|Plásticos|Vidrios|Cerámicas|Papeles|Cartones|Libros|Documentos|Monedas|Sellos|Relojes|Lámparas|Cerraduras|Armas|Herramientas eléctricas|Materiales de construcción
Profesiones|Oficios|Artesanías|Ciencias|Humanidades|Disciplinas|Especialidades|Medicina|Enfermería|Farmacia|Veterinaria|Biología|Botánica|Zoología|Ecología|Geología|Astronomía|Química|Física|Matemáticas|Informática|Ingeniería|Arquitectura|Carpintería|Fontanería|Electricidad|Agricultura|Ganadería|Pesca|Minería|Periodismo|Docencia|Derecho|Economía|Filosofía|Psicología|Sociología|Historia|Lingüística|Traducción|Música|Pintura|Escultura|Fotografía|Cinematografía|Teatro|Danza|Diseño|Gastronomía|Navegación
Ciudades|Países|Islas|Continentes|Capitales|Pueblos|Barrios|Regiones|Provincias|Municipios|Montañas|Volcanes|Valles|Desiertos|Bosques|Selvas|Praderas|Humedales|Lagos|Ríos|Mares|Océanos|Playas|Cuevas|Cascadas|Glaciares|Parques|Jardines|Reservas naturales|Hoteles|Hospitales|Escuelas|Universidades|Bibliotecas|Museos|Teatros|Estadios|Mercados|Aeropuertos|Estaciones|Puertos|Fábricas|Talleres|Laboratorios|Granjas|Castillos|Palacios|Parlamentos|Templos|Monasterios
Períodos históricos|Prehistoria|Edad Media|Renacimiento|Barroco|Ilustración|Antigüedad|Edad Moderna|Edad Contemporánea|Imperio romano|Antiguo Egipto|Grecia clásica|Civilizaciones|Culturas|Mitologías|Arqueología|Dinastías|Imperios|Reinos|Repúblicas|Revoluciones|Guerras|Tratados|Monarquías|Democracias|Colonialismo|Feudalismo|Capitalismo|Socialismo|Comunismo|Liberalismo|Feminismo|Ecologismo|Pacifismo|Ideologías|Religiones|Filosofías|Leyes|Instituciones|Gobiernos|Sistemas políticos|Sistemas económicos|Derechos|Deberes|Tradiciones|Costumbres|Idiomas|Alfabetos|Escrituras|Símbolos
Emociones|Sentimientos|Colores|Formas|Texturas|Sonidos|Olores|Sabores|Ideas|Conceptos|Valores|Virtudes|Defectos|Personalidades|Relaciones|Amistades|Familias|Comunidades|Sociedades|Identidades|Memorias|Sueños|Miedos|Deseos|Esperanzas|Conflictos|Acuerdos|Celebraciones|Ceremonias|Festividades|Rituales|Juegos|Deportes|Competiciones|Pasatiempos|Aficiones|Artes|Géneros literarios|Géneros musicales|Estilos artísticos|Técnicas|Materiales artísticos|Instrumentos|Canciones|Poemas|Novelas|Cuentos|Leyendas|Fábulas|Mitos|Personajes
Tecnologías|Programas informáticos|Aplicaciones|Redes|Protocolos|Dispositivos|Ordenadores|Teléfonos|Sensores|Robots|Algoritmos|Bases de datos|Lenguajes de programación|Sistemas operativos|Inteligencia artificial|Telecomunicaciones|Ciberseguridad|Energías|Combustibles|Fuentes renovables|Magnetismo|Radiación|Partículas|Elementos químicos|Compuestos químicos|Reacciones químicas|Materiales sintéticos|Tejidos biológicos|Órganos|Sistemas corporales|Enfermedades|Tratamientos|Medicamentos|Vacunas|Microorganismos|Bacterias|Virus|Parásitos|Ecosistemas|Hábitats|Climas|Fenómenos meteorológicos|Fenómenos geológicos|Constelaciones|Planetas|Satélites|Estrellas|Galaxias|Misiones espaciales
Deportes|Atletismo|Natación|Gimnasia|Fútbol|Baloncesto|Balonmano|Voleibol|Tenis|Bádminton|Pádel|Rugby|Hockey|Béisbol|Críquet|Golf|Boxeo|Esgrima|Judo|Karate|Taekwondo|Escalada|Senderismo|Ciclismo|Esquí|Patinaje|Surf|Remo|Vela|Piragüismo|Ajedrez|Juegos de cartas|Rompecabezas|Manualidades|Coleccionismo|Jardinería|Cocina|Costura|Cerámica|Bricolaje|Camping|Viajes|Lectura|Escritura|Baile|Canto|Actuación|Modelismo|Videojuegos|Cosas que vuelan|Cosas que nadan|Cosas que reptan|Cosas que viven bajo tierra|Cosas que viven en grupo|Cosas que migran|Cosas que polinizan|Cosas que brillan|Cosas que crecen en medios acuáticos|Cosas que crecen en árboles|Cosas que se cultivan|Cosas que se recolectan|Cosas que se encuentran en bosques|Cosas que se encuentran en ríos|Cosas que se encuentran en mares|Cosas que se usan en granjas|Cosas que ayudan a orientarse|Cosas que sirven para medir|Cosas que producen energía|Cosas que se reciclan|Cosas que se pueden reparar|Cosas que se pueden construir|Cosas que se pueden coleccionar|Cosas que se usan para cocinar|Cosas que abrigan|Paleontología|Oceanografía|Meteorología|Demografía|Heráldica|Apicultura|Viticultura|Urbanismo|Ornitología|Entomología|Mineralogía|Etnografía|Cartografía|Numismática|Filatelia|Sericicultura|Silvicultura`.split(/[|\r\n]+/),
  en: `Mammals|Birds|Reptiles|Amphibians|Fish|Insects|Arachnids|Crustaceans|Mollusks|Dinosaurs|Marsupials|Cetaceans|Primates|Felines|Canines|Rodents|Ungulates|Birds of prey|Seabirds|Waterfowl|Things that float|Things that sink|Things that move in groups|Things that build shelters|Things that live in freshwater|Things that live in wetlands|Things that make sounds|Things that change shape|Things that are stored|Things that are preserved|Things that are transported
Trees|Shrubs|Herbs|Ferns|Mosses|Algae|Fungi|Lichens|Conifers|Palms|Cacti|Succulents|Aquatic plants|Medicinal plants|Aromatic plants|Carnivorous plants|Climbing plants|Tropical plants|Alpine plants|Fruit trees|Deciduous trees|Evergreen trees|Bamboo|Cereals|Legumes|Vegetables|Greens|Fruits|Berries|Citrus fruits|Nuts|Seeds|Roots|Tubers|Flowers|Petals|Leaves|Stems|Edible roots|Spices|Fiber crops|Ornamental plants|Wild plants|Desert plants|Houseplants
Fruits|Culinary herbs|Mushrooms|Cheeses|Cold cuts|Breads|Cakes|Cookies|Desserts|Soups|Salads|Sauces|Stews|Rice dishes|Pastas|Meats|Fish dishes|Seafood|Eggs|Dairy products|Oils|Vinegars|Jams|Preserves|Fermented foods|Chocolates|Candies|Ice creams|Sandwiches|Snacks|Cuisines|Recipes|Beverages|Juices|Herbal teas|Coffees|Teas|Wines|Beers|Spirits|Soft drinks|Mineral waters
Tools|Utensils|Furniture|Appliances|Dinnerware|Cutlery|Containers|Storage boxes|Packaging|Fabrics|Clothing|Footwear|Hats|Jewelry|Accessories|Toys|Musical instruments|String instruments|Wind instruments|Percussion instruments|Vehicles|Bicycles|Motorcycles|Cars|Trucks|Ships|Aircraft|Trains|Machines|Engines|Materials|Metals|Woods|Stones|Minerals|Plastics|Glassware|Ceramics|Papers|Cardboard|Books|Documents|Coins|Stamps|Watches|Lamps|Locks|Weapons|Power tools|Building materials
Professions|Trades|Crafts|Sciences|Humanities|Disciplines|Specialties|Medicine|Nursing|Pharmacy|Veterinary medicine|Biology|Botany|Zoology|Ecology|Geology|Astronomy|Chemistry|Physics|Mathematics|Computing|Engineering|Architecture|Carpentry|Plumbing|Electrical work|Agriculture|Livestock farming|Fishing|Mining|Journalism|Teaching|Law|Economics|Philosophy|Psychology|Sociology|History|Linguistics|Translation|Music|Painting|Sculpture|Photography|Film|Theater|Dance|Design|Gastronomy|Navigation
Cities|Countries|Islands|Continents|Capitals|Towns|Neighborhoods|Regions|Provinces|Municipalities|Mountains|Volcanoes|Valleys|Deserts|Forests|Jungles|Grasslands|Wetlands|Lakes|Rivers|Seas|Oceans|Beaches|Caves|Waterfalls|Glaciers|Parks|Gardens|Nature reserves|Hotels|Hospitals|Schools|Universities|Libraries|Museums|Theaters|Stadiums|Markets|Airports|Stations|Harbors|Factories|Workshops|Laboratories|Farms|Castles|Palaces|Parliaments|Temples|Monasteries
Historical periods|Prehistory|Middle Ages|Renaissance|Baroque|Enlightenment|Antiquity|Early modern period|Modern era|Roman Empire|Ancient Egypt|Classical Greece|Civilizations|Cultures|Mythologies|Archaeology|Dynasties|Empires|Kingdoms|Republics|Revolutions|Wars|Treaties|Monarchies|Democracies|Colonialism|Feudalism|Capitalism|Socialism|Communism|Liberalism|Feminism|Environmentalism|Pacifism|Ideologies|Religions|Philosophies|Laws|Institutions|Governments|Political systems|Economic systems|Rights|Duties|Traditions|Customs|Languages|Alphabets|Scripts|Symbols
Emotions|Feelings|Colors|Shapes|Textures|Sounds|Smells|Tastes|Ideas|Concepts|Values|Virtues|Flaws|Personalities|Relationships|Friendships|Families|Communities|Societies|Identities|Memories|Dreams|Fears|Desires|Hopes|Conflicts|Agreements|Celebrations|Ceremonies|Festivals|Rituals|Games|Sports|Competitions|Pastimes|Hobbies|Arts|Literary genres|Music genres|Art movements|Techniques|Art materials|Instruments|Songs|Poems|Novels|Stories|Legends|Fables|Myths|Characters
Technologies|Software|Applications|Networks|Protocols|Devices|Computers|Phones|Sensors|Robots|Algorithms|Databases|Programming languages|Operating systems|Artificial intelligence|Telecommunications|Cybersecurity|Energies|Fuels|Renewable sources|Electricity|Magnetism|Radiation|Particles|Chemical elements|Chemical compounds|Chemical reactions|Synthetic materials|Biological tissues|Organs|Body systems|Diseases|Treatments|Medicines|Vaccines|Microorganisms|Bacteria|Viruses|Parasites|Ecosystems|Habitats|Climates|Weather phenomena|Geological phenomena|Constellations|Planets|Satellites|Stars|Galaxies|Space missions
Sports|Track and field|Swimming|Gymnastics|Soccer|Basketball|Handball|Volleyball|Tennis|Badminton|Paddle tennis|Rugby|Hockey|Baseball|Cricket|Golf|Boxing|Fencing|Judo|Karate|Taekwondo|Climbing|Hiking|Cycling|Skiing|Skating|Surfing|Rowing|Sailing|Canoeing|Chess|Card games|Puzzles|Collecting|Gardening|Cooking|Sewing|Woodworking|Camping|Travel|Reading|Writing|Dancing|Singing|Acting|Model making|Video games|Things that fly|Things that swim|Things that crawl|Things that live underground|Things that live in groups|Things that migrate|Things that pollinate|Things that glow|Things that grow in water|Things that grow on trees|Things that are cultivated|Things that can be harvested|Things found in forests|Things found in rivers|Things found in oceans|Things used on farms|Things that help with navigation|Things used to measure|Things that produce energy|Things that can be recycled|Things that can be repaired|Things that can be built|Things that can be collected|Things used for cooking|Things that provide warmth|Paleontology|Oceanography|Meteorology|Demography|Heraldry|Apiculture|Viticulture|Urban planning|Ornithology|Entomology|Mineralogy|Ethnography|Cartography|Numismatics|Philately|Sericulture|Silviculture|Childcare`.split(/[|\r\n]+/),
  ca: `Mamífers|Ocells|Rèptils|Amfibis|Peixos|Insectes|Aràcnids|Crustacis|Mol·luscs|Dinosaures|Marsupials|Cetacis|Primats|Fèlids|Cànids|Rosegadors|Ungulats|Rapinyaires|Ocells marins|Aus aquàtiques|Coses que suren|Coses que s'enfonsen|Coses que es desplacen en grup|Coses que construeixen refugis|Coses que viuen en aigua dolça|Coses que viuen en zones humides|Coses que produeixen sons|Coses que canvien de forma|Coses que s'emmagatzemen|Coses que es conserven|Coses que es transporten
Arbres|Arbustos|Herbes|Falgueres|Molses|Algues|Fongs|Líquens|Coníferes|Palmeres|Cactus|Suculentes|Plantes aquàtiques|Plantes medicinals|Plantes aromàtiques|Plantes carnívores|Plantes enfiladisses|Plantes tropicals|Plantes alpines|Arbres fruiters|Arbres caducifolis|Arbres perennifolis|Bambús|Cereals|Llegums|Hortalisses|Verdures|Fruites|Baies|Cítrics|Fruita seca|Llavors|Arrels|Tubercles|Flors|Pètals|Fulles|Tiges|Arrels comestibles|Espècies|Plantes tèxtils|Plantes ornamentals|Plantes silvestres|Plantes del desert|Plantes d'interior
Fruites|Herbes culinàries|Bolets|Formatges|Embotits|Pans|Pastissos|Galetes|Postres|Sopes|Amanides|Salses|Estofats|Arrossos|Pastes|Carns|Plats de peix|Marisc|Ous|Productes lactis|Olis|Vinagres|Melmelades|Conserves|Fermentats|Xocolates|Caramels|Gelats|Entrepans|Aperitius|Cuines|Receptes|Begudes|Sucs|Infusions|Cafès|Tes|Vins|Cerveses|Licors|Refrescos|Aigües minerals
Eines|Estris|Mobles|Electrodomèstics|Vaixelles|Coberts|Recipients|Contenidors|Envasos|Teixits|Peces de vestir|Calçat|Barrets|Joies|Complements|Joguines|Instruments musicals|Instruments de corda|Instruments de vent|Instruments de percussió|Vehicles|Bicicletes|Motocicletes|Automòbils|Camions|Vaixells|Aeronaus|Trens|Màquines|Motors|Materials|Metalls|Fustes|Pedres|Minerals|Plàstics|Vidres|Ceràmiques|Papers|Cartrons|Llibres|Documents|Monedes|Segells|Rellotges|Llums|Panys|Armes|Eines elèctriques|Materials de construcció
Professions|Oficis|Artesanies|Ciències|Humanitats|Disciplines|Especialitats|Medicina|Infermeria|Farmàcia|Veterinària|Biologia|Botànica|Zoologia|Ecologia|Geologia|Astronomia|Química|Física|Matemàtiques|Informàtica|Enginyeria|Arquitectura|Fusteria|Fontaneria|Electricitat|Agricultura|Ramaderia|Pesca|Mineria|Periodisme|Docència|Dret|Economia|Filosofia|Psicologia|Sociologia|Història|Lingüística|Traducció|Música|Pintura|Escultura|Fotografia|Cinematografia|Teatre|Dansa|Disseny|Gastronomia|Navegació
Ciutats|Països|Illes|Continents|Capitals|Pobles|Barris|Regions|Províncies|Municipis|Muntanyes|Volcans|Valls|Deserts|Boscos|Selves|Praderies|Aiguamolls|Llacs|Rius|Mars|Oceans|Platges|Coves|Cascades|Glaceres|Parcs|Jardins|Reserves naturals|Hotels|Hospitals|Escoles|Universitats|Biblioteques|Museus|Teatres|Estadis|Mercats|Aeroports|Estacions|Ports|Fàbriques|Tallers|Laboratoris|Granges|Castells|Palaus|Parlaments|Temples|Monestirs
Períodes històrics|Prehistòria|Edat mitjana|Renaixement|Barroc|Il·lustració|Antiguitat|Edat moderna|Edat contemporània|Imperi romà|Antic Egipte|Grècia clàssica|Civilitzacions|Cultures|Mitologies|Arqueologia|Dinasties|Imperis|Regnes|Repúbliques|Revolucions|Guerres|Tractats|Monarquies|Democràcies|Colonialisme|Feudalisme|Capitalisme|Socialisme|Comunisme|Liberalisme|Feminisme|Ecologisme|Pacifisme|Ideologies|Religions|Filosofies|Lleis|Institucions|Governs|Sistemes polítics|Sistemes econòmics|Drets|Deures|Tradicions|Costums|Llengües|Alfabets|Escriptures|Símbols
Emocions|Sentiments|Colors|Formes|Textures|Sons|Olors|Sabors|Idees|Conceptes|Valors|Virtuts|Defectes|Personalitats|Relacions|Amistats|Famílies|Comunitats|Societats|Identitats|Records|Somnis|Pors|Desitjos|Esperances|Conflictes|Acords|Celebracions|Cerimònies|Festivitats|Rituals|Jocs|Esports|Competicions|Passatemps|Aficions|Arts|Gèneres literaris|Gèneres musicals|Corrents artístics|Tècniques|Materials artístics|Instruments|Cançons|Poemes|Novel·les|Contes|Llegendes|Faules|Mites|Personatges
Tecnologies|Programes informàtics|Aplicacions|Xarxes|Protocols|Dispositius|Ordinadors|Telèfons|Sensors|Robots|Algorismes|Bases de dades|Llenguatges de programació|Sistemes operatius|Intel·ligència artificial|Telecomunicacions|Ciberseguretat|Energies|Combustibles|Fonts renovables|Magnetisme|Radiació|Partícules|Elements químics|Compostos químics|Reaccions químiques|Materials sintètics|Teixits biològics|Òrgans|Sistemes corporals|Malalties|Tractaments|Medicaments|Vacunes|Microorganismes|Bacteris|Virus|Paràsits|Ecosistemes|Hàbitats|Climes|Fenòmens meteorològics|Fenòmens geològics|Constel·lacions|Planetes|Satèl·lits|Estrelles|Galàxies|Missions espacials
Esports|Atletisme|Natació|Gimnàstica|Futbol|Bàsquet|Handbol|Voleibol|Tennis|Bàdminton|Pàdel|Rugbi|Hoquei|Beisbol|Criquet|Golf|Boxa|Esgrima|Judo|Karate|Taekwondo|Escalada|Senderisme|Ciclisme|Esquí|Patinatge|Surf|Rem|Vela|Piragüisme|Escacs|Jocs de cartes|Trencaclosques|Manualitats|Col·leccionisme|Jardineria|Cuina|Costura|Ceràmica|Càmping|Viatges|Lectura|Escriptura|Ball|Cant|Interpretació|Maquetisme|Videojocs|Coses que volen|Coses que neden|Coses que s'arrosseguen|Coses que viuen sota terra|Coses que viuen en grup|Coses que migren|Coses que pol·linitzen|Coses que brillen|Coses que creixen en medis aquàtics|Coses que creixen en arbres|Coses que es cultiven|Coses que es recol·lecten|Coses que es troben en boscos|Coses que es troben en rius|Coses que es troben en mars|Coses que s'utilitzen en granges|Coses que ajuden a orientar-se|Coses que serveixen per mesurar|Coses que produeixen energia|Coses que es reciclen|Coses que es poden reparar|Coses que es poden construir|Coses que es poden col·leccionar|Coses que s'utilitzen per cuinar|Coses que abriguen|Paleontologia|Oceanografia|Meteorologia|Demografia|Heràldica|Apicultura|Viticultura|Urbanisme|Ornitologia|Entomologia|Mineralogia|Etnografia|Cartografia|Numismàtica|Filatèlia|Sericicultura|Silvicultura|Puericultura`.split(/[|\r\n]+/)
};

function normalizeWord(value) {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toUpperCase()
    .replace(/[^A-Z]/g, "");
}

function validateWords(values) {
  if (!Array.isArray(values) || values.length !== 8) {
    return { ok: false, error: "invalid_words" };
  }

  const words = values.map(normalizeWord);
  if (words.some((word) => word.length === 0 || word.length > 32)) {
    return { ok: false, error: "invalid_words" };
  }
  if (new Set(words).size !== words.length) {
    return { ok: false, error: "duplicate_words" };
  }

  return { ok: true, words };
}

function normalizeDraftWords(values) {
  if (!Array.isArray(values) || values.length > 8 || values.some((value) => typeof value !== "string")) {
    return { ok: false, error: "invalid_words" };
  }
  const words = [];
  for (const value of values) {
    const word = normalizeWord(value);
    if (!word) {
      continue;
    }
    if (word.length > 32) {
      return { ok: false, error: "invalid_words" };
    }
    if (!words.includes(word)) {
      words.push(word);
    }
  }
  return { ok: true, words };
}

function scoreRound(
  submissions,
  rewardSubmissionOrder = false,
  orderedPlayerIds = [...submissions.keys()],
  deadlinePlayerIds = []
) {
  const counts = new Map();
  for (const words of submissions.values()) {
    for (const word of words) {
      counts.set(word, (counts.get(word) || 0) + 1);
    }
  }

  const results = new Map();
  for (const [playerId, words] of submissions) {
    const wordScores = words.map((word) => {
      const basePoints = (counts.get(word) || 0) - 1;
      const submissionIndex = orderedPlayerIds.indexOf(playerId);
      const orderBonus = rewardSubmissionOrder && submissionIndex !== -1
        ? orderedPlayerIds.slice(submissionIndex + 1)
            .filter((otherPlayerId) => submissions.get(otherPlayerId)?.includes(word)).length +
          deadlinePlayerIds.filter((otherPlayerId) => submissions.get(otherPlayerId)?.includes(word)).length
        : 0;
      return rewardSubmissionOrder
        ? { word, points: basePoints + orderBonus, orderBonus }
        : { word, points: basePoints };
    });
    results.set(playerId, {
      words: wordScores,
      score: wordScores.reduce((total, entry) => total + entry.points, 0)
    });
  }

  return results;
}

function pickTopic(language, usedTopics = []) {
  const available = (TOPICS[language] || TOPICS.es).filter(
    (topic) => !usedTopics.includes(topic)
  );
  const choices = available.length ? available : TOPICS[language] || TOPICS.es;
  return choices[Math.floor(Math.random() * choices.length)];
}

module.exports = { TOPICS, normalizeWord, validateWords, normalizeDraftWords, scoreRound, pickTopic };
