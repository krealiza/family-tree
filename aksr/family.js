/* ------------------------------------------------------------------
   THIS TREE'S FAMILY. Edit this file to change the tree.
   - title: the name shown at the top of the page
   - people: one entry per person
       id: short unique name, used in links (#karl-realiza)
       parents: ids of the parents
       spouse: id of their partner (only needed on one of the two)
       born / died: years, when you know them (shown on the card)
       note: one line about them (shown beside their photos)
       photos: [{src:'photos/karl-1990.jpg', caption:'Karl, 1990'}, ...]
         Put photo files in the "photos" folder next to this file.
         The first photo is the one shown on the tree.
   ------------------------------------------------------------------ */
window.FAMILY = {
  title: 'AKSR',
  people: [
    // Aziraj and Awesome, and their parents
    {id: 'aziraj-kent-realiza', name: 'Aziraj Kent Realiza', parents: ['karl-realiza', 'syve-suma-realiza']},
    {id: 'awesome-karlett-realiza', name: 'Awesome Karlett Realiza', parents: ['karl-realiza', 'syve-suma-realiza']},
    {id: 'karl-realiza', name: 'Karl Realiza', parents: ['cel-realiza', 'melchora-carabuena-realiza'], spouse: 'syve-suma-realiza'},
    {id: 'syve-suma-realiza', name: 'Syve Suma Realiza', parents: ['urbano-suma', 'avelina-andus-suma']},

    // Karl's brothers and sisters, and Syve's
    {id: 'kimmy-pagador', name: 'Kimmy Pagador', parents: ['cel-realiza', 'melchora-carabuena-realiza']},
    {id: 'kris-realiza', name: 'Kris Realiza', parents: ['cel-realiza', 'melchora-carabuena-realiza']},
    {id: 'maizelyn-suma', name: 'Maizelyn Suma', parents: ['urbano-suma', 'avelina-andus-suma']},

    // Grandparents
    {id: 'cel-realiza', name: 'Cel Realiza', parents: ['cirilo-realiza', 'felicisima-baje-realiza'], spouse: 'melchora-carabuena-realiza'},
    {id: 'melchora-carabuena-realiza', name: 'Melchora Carabuena Realiza', parents: ['teodoro-carabuena', 'pineda-navarro-carabuena']},
    {id: 'urbano-suma', name: 'Urbano Suma', parents: ['galing-suma', 'kapin-dawal-suma'], spouse: 'avelina-andus-suma'},
    {id: 'avelina-andus-suma', name: 'Avelina Andus Suma', parents: ['datu-tangkilan-andus', 'klet-bacang-andus']},

    // Great-grandparents
    {id: 'cirilo-realiza', name: 'Cirilo Realiza', parents: ['jose-realiza', 'josefa-estera-realiza'], spouse: 'felicisima-baje-realiza'},
    {id: 'felicisima-baje-realiza', name: 'Felicisima Baje Realiza', parents: ['alfonso-malacat-baje', 'esperanza-dangcalan-baje']},
    {id: 'teodoro-carabuena', name: 'Teodoro Carabuena', parents: ['marcelino-carabuena', 'colasa-abillo-carabuena'], spouse: 'pineda-navarro-carabuena'},
    {id: 'pineda-navarro-carabuena', name: 'Piñeda Navarro Carabuena', parents: ['clemente-echavez-navarro', 'flores-sarsoza-navarro']},
    {id: 'galing-suma', name: 'Galing Suma', spouse: 'kapin-dawal-suma'},
    {id: 'kapin-dawal-suma', name: 'Kapin Dawal Suma'},
    {id: 'datu-tangkilan-andus', name: 'Tangkilan Conce Andus', spouse: 'klet-bacang-andus'},
    {id: 'klet-bacang-andus', name: 'Klet Bacang Andus'},

    // Great-great-grandparents
    {id: 'jose-realiza', name: 'Jose Realiza', parents: ['gregorio-realiza', 'ana-sorronda-realiza'], spouse: 'josefa-estera-realiza'},
    {id: 'josefa-estera-realiza', name: 'Josefa Estera Realiza'},
    {id: 'alfonso-malacat-baje', name: 'Alfonso Malacat Baje', spouse: 'esperanza-dangcalan-baje'},
    {id: 'esperanza-dangcalan-baje', name: 'Esperanza Dangcalan Baje'},
    {id: 'marcelino-carabuena', name: 'Marcelino Carabuena', spouse: 'colasa-abillo-carabuena'},
    {id: 'colasa-abillo-carabuena', name: 'Colasa Abillo Carabuena'},
    {id: 'clemente-echavez-navarro', name: 'Clemente Echavez Navarro', spouse: 'flores-sarsoza-navarro'},
    {id: 'flores-sarsoza-navarro', name: 'Flores Sarsoza Navarro'},

    // Great-great-great-grandparents
    {id: 'gregorio-realiza', name: 'Gregorio Realiza', spouse: 'ana-sorronda-realiza'},
    {id: 'ana-sorronda-realiza', name: 'Ana Sorronda Realiza'},
  ],
};
