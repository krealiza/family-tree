/* ------------------------------------------------------------------
   THIS TREE'S FAMILY. Edit this file to change the tree.
   - title: the name shown at the top of the page
   - people: one entry per person
       id: short unique name, used in links (#gregorio-realiza)
       parents: ids of the parents
       spouse: id of their partner (only needed on one of the two)
       born / died: years, when you know them (shown on the card)
       birthday: 'MM-DD', month and day only (shown on the card)
       note: one line about them (shown beside their photos)
       photos: [{src:'photos/eloy-1960.jpg', caption:'Lolo Eloy, 1960'}, ...]
         Put photo files in the "photos" folder next to this file.
         The first photo is the one shown on the tree.
   ------------------------------------------------------------------ */
window.FAMILY = {
  title: 'GregorioAna',
  people: [
    // Gregorio and Ana
    {id: 'gregorio-realiza', name: 'Gregorio Realiza', spouse: 'ana-sorronda-realiza'},
    {id: 'ana-sorronda-realiza', name: 'Ana Sorronda Realiza'},

    // Their son Jose, and Josefa
    {id: 'jose-realiza', name: 'Jose Realiza', parents: ['gregorio-realiza', 'ana-sorronda-realiza'], spouse: 'josefa-estera-realiza'},
    {id: 'josefa-estera-realiza', name: 'Josefa Estera Realiza'},

    // Grandson Cirilo (Lolo Eloy), and Felicisima (Lola Sima)
    {id: 'cirilo-estera-realiza', name: 'Cirilo Estera Realiza', birthday: '07-04', parents: ['jose-realiza', 'josefa-estera-realiza'], spouse: 'felicisima-baje-realiza', note: 'Known as Lolo Eloy.'},
    {id: 'felicisima-baje-realiza', name: 'Felicisima Baje Realiza', birthday: '08-06', note: 'Known as Lola Sima.'},

    // Great-grandchildren, and the people they married
    {id: 'cel-realiza', name: 'Cel Realiza', birthday: '07-28', parents: ['cirilo-estera-realiza', 'felicisima-baje-realiza'], spouse: 'melchora-carabuena-realiza'},
    {id: 'melchora-carabuena-realiza', name: 'Melchora Carabuena Realiza', birthday: '01-06'},
    {id: 'nerio-realiza', name: 'Nerio Realiza', birthday: '05-12', parents: ['cirilo-estera-realiza', 'felicisima-baje-realiza'], spouse: 'arlene-mar-realiza'},
    {id: 'arlene-mar-realiza', name: 'Arlene Mar Realiza', birthday: '05-11'},
    {id: 'luchi-realiza', name: 'Luchi Realiza', parents: ['cirilo-estera-realiza', 'felicisima-baje-realiza']},
    {id: 'cariza-realiza-esmade', name: 'Cariza Realiza Esmade', birthday: '04-16', parents: ['cirilo-estera-realiza', 'felicisima-baje-realiza']},
    {id: 'gemma-realiza-elumba', name: 'Gemma Realiza Elumba', birthday: '04-28', parents: ['cirilo-estera-realiza', 'felicisima-baje-realiza'], spouse: 'sherwin-elumba'},
    {id: 'sherwin-elumba', name: 'Sherwin Elumba', birthday: '06-17'},

    // Great-great-grandchildren, and the people they married
    {id: 'karl-realiza', name: 'Karl Realiza', birthday: '11-02', parents: ['cel-realiza', 'melchora-carabuena-realiza'], spouse: 'syve-suma-realiza', photos: [{src: 'photos/karl-realiza.jpg', caption: 'Profile picture'}]},
    {id: 'syve-suma-realiza', name: 'Syve Suma Realiza', birthday: '08-03'},
    {id: 'kimmy-pagador', name: 'Kimmy Pagador', birthday: '07-08', parents: ['cel-realiza', 'melchora-carabuena-realiza'], spouse: 'roy-pagador'},
    {id: 'roy-pagador', name: 'Roy Pagador', birthday: '01-11'},
    {id: 'kris-realiza', name: 'Kris Realiza', birthday: '09-21', parents: ['cel-realiza', 'melchora-carabuena-realiza']},
    {id: 'francis-patrick-mar-realiza', name: 'Francis Patrick Mar Realiza', birthday: '07-22', parents: ['nerio-realiza', 'arlene-mar-realiza']},
    {id: 'feliche-mae-mar-realiza', name: 'Feliche Mae Mar Realiza', birthday: '04-11', parents: ['nerio-realiza', 'arlene-mar-realiza']},
    {id: 'erech-realiza-esmade', name: 'Erech Realiza Esmade', birthday: '02-16', parents: ['cariza-realiza-esmade'], spouse: 'milagros-solamillo-banagua-esmade'},
    {id: 'milagros-solamillo-banagua-esmade', name: 'Milagros Solamillo Banagua Esmade'},
    {id: 'whelster-realiza-esmade', name: 'Whelster Realiza Esmade', birthday: '06-28', parents: ['cariza-realiza-esmade']},
    {id: 'james-erwin-elumba', name: 'James Erwin R. Elumba', birthday: '09-24', parents: ['gemma-realiza-elumba', 'sherwin-elumba'], spouse: 'christine-jackie-taala-elumba'},
    {id: 'christine-jackie-taala-elumba', name: 'Christine Jackie Taala Elumba', birthday: '02-23'},
    {id: 'erika-claire-elumba', name: 'Erika Claire Elumba', birthday: '01-23', note: 'Known as Aika.', parents: ['gemma-realiza-elumba', 'sherwin-elumba']},

    // Great-great-great-grandchildren
    {id: 'aziraj-kent-realiza', name: 'Aziraj Kent Realiza', birthday: '07-02', parents: ['karl-realiza', 'syve-suma-realiza']},
    {id: 'awesome-karlett-realiza', name: 'Awesome Karlett Realiza', birthday: '10-31', parents: ['karl-realiza', 'syve-suma-realiza']},
    {id: 'pauleen-kate-pagador', name: 'Pauleen Kate Pagador', birthday: '06-22', parents: ['kimmy-pagador', 'roy-pagador']},
    {id: 'keizha-kaye-pagador', name: 'Keizha Kaye Pagador', birthday: '11-27', parents: ['kimmy-pagador', 'roy-pagador']},
    {id: 'king-pagador', name: 'King Pagador', birthday: '12-22', parents: ['kimmy-pagador', 'roy-pagador']},
    {id: 'kayleen-pagador', name: 'Kayleen Pagador', birthday: '02-20', parents: ['kimmy-pagador', 'roy-pagador']},
    {id: 'aiden-taala-elumba', name: 'Aiden Nicklaus Taala Elumba', birthday: '05-19', parents: ['james-erwin-elumba', 'christine-jackie-taala-elumba']},
  ],
};
