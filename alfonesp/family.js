/* ------------------------------------------------------------------
   THIS TREE'S FAMILY. Edit this file to change the tree.
   - title: the name shown at the top of the page
   - subtitle: a smaller line under the title (leave it out for none)
   - people: one entry per person
       id: short unique name, used in links (#alfonso-malacat-baje)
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
  title: 'Alfonso Baje - Esperanza Dancalan',
  subtitle: 'AlfonEsp',
  people: [
    // Alfonso and Esperanza
    {id: 'alfonso-malacat-baje', name: 'Alfonso Malacat Baje', spouse: 'esperanza-dangcalan-baje'},
    {id: 'esperanza-dangcalan-baje', name: 'Esperanza Dangcalan Baje'},

    // Their daughter Felicisima (Lola Sima), and Cirilo (Lolo Eloy)
    {id: 'felicisima-baje-realiza', name: 'Felicisima Baje Realiza', birthday: '08-06', parents: ['alfonso-malacat-baje', 'esperanza-dangcalan-baje'], spouse: 'cirilo-estera-realiza', note: 'Known as Lola Sima.', photos: [{src: 'photos/felicisima-baje-realiza-myheritage.jpg'}]},
    {id: 'cirilo-estera-realiza', name: 'Cirilo Estera Realiza', birthday: '07-04', note: 'Known as Lolo Eloy.', photos: [{src: 'photos/cirilo-estera-realiza-myheritage.jpg'}, {src: 'photos/cirilo-estera-realiza-myheritage-2.jpg'}]},

    // Their daughters Caridad and Desamparados, and their husbands
    {id: 'caridad-baje-acoymo', name: 'Caridad Baje Acoymo', birthday: '03-06', parents: ['alfonso-malacat-baje', 'esperanza-dangcalan-baje'], spouse: 'lorenzo-quizo-acoymo', note: 'Known as Lola Yaya Carid.'},
    {id: 'lorenzo-quizo-acoymo', name: 'Lorenzo Quizo Acoymo', birthday: '08-10', note: 'Known as Lolo Insoy (Tatay Insoy) and Lolo Byo.'},
    {id: 'desamparados-baje-gahum', name: 'Desamparados Baje Gahum', parents: ['alfonso-malacat-baje', 'esperanza-dangcalan-baje'], spouse: 'tiburcio-gahum', note: 'Known as Lola Ados.'},
    {id: 'tiburcio-gahum', name: 'Tiburcio Gahum', note: 'Known as Lolo Bo.'},

    // Grandchildren, and the people they married
    {id: 'cel-realiza', name: 'Cel Realiza', birthday: '07-28', parents: ['cirilo-estera-realiza', 'felicisima-baje-realiza'], spouse: 'melchora-carabuena-realiza', photos: [{src: 'photos/cel-realiza-myheritage.jpg'}]},
    {id: 'melchora-carabuena-realiza', name: 'Melchora Carabuena Realiza', birthday: '01-06', photos: [{src: 'photos/melchora-carabuena-realiza-myheritage.jpg'}, {src: 'photos/melchora-carabuena-realiza-myheritage-2.jpg'}]},
    {id: 'nerio-realiza', name: 'Nerio Realiza', birthday: '05-12', parents: ['cirilo-estera-realiza', 'felicisima-baje-realiza'], spouse: 'arlene-mar-realiza', photos: [{src: 'photos/nerio-realiza.jpg', caption: 'With the family'}, {src: 'photos/nerio-realiza-2.jpg', caption: 'With Arlene'}, {src: 'photos/nerio-realiza-3.jpg', caption: 'At NASA\'s Johnson Space Center'}, {src: 'photos/nerio-realiza-myheritage.jpg'}]},
    {id: 'arlene-mar-realiza', name: 'Arlene Mar Realiza', birthday: '05-11', photos: [{src: 'photos/arlene-mar-realiza.jpg', caption: 'With the family'}, {src: 'photos/arlene-mar-realiza-2.jpg', caption: 'With Nerio in Houston'}, {src: 'photos/arlene-mar-realiza-3.jpg', caption: 'Family photo'}, {src: 'photos/arlene-mar-realiza-myheritage.jpg'}]},
    {id: 'luchi-realiza', name: 'Luchi Realiza', parents: ['cirilo-estera-realiza', 'felicisima-baje-realiza']},
    {id: 'cariza-realiza-esmade', name: 'Cariza Realiza Esmade', birthday: '04-16', parents: ['cirilo-estera-realiza', 'felicisima-baje-realiza'], photos: [{src: 'photos/cariza-realiza-esmade.jpg', caption: 'Profile picture'}, {src: 'photos/cariza-realiza-esmade-2.jpg', caption: 'Among the bamboo'}, {src: 'photos/cariza-realiza-esmade-3.jpg', caption: 'At the Temple of Leah'}, {src: 'photos/cariza-realiza-esmade-myheritage.jpg'}]},
    {id: 'gemma-realiza-elumba', name: 'Gemma Realiza Elumba', birthday: '04-28', parents: ['cirilo-estera-realiza', 'felicisima-baje-realiza'], spouse: 'sherwin-elumba', photos: [{src: 'photos/gemma-realiza-elumba.jpg', caption: 'Profile picture'}, {src: 'photos/gemma-realiza-elumba-3.jpg', caption: 'Profile picture'}, {src: 'photos/gemma-realiza-elumba-2.jpg', caption: 'At the beach'}, {src: 'photos/gemma-realiza-elumba-myheritage.jpg'}]},
    {id: 'sherwin-elumba', name: 'Sherwin Elumba', birthday: '06-17', photos: [{src: 'photos/sherwin-elumba.jpg', caption: 'Profile picture'}, {src: 'photos/sherwin-elumba-2.jpg', caption: 'With Gemma'}, {src: 'photos/sherwin-elumba-3.jpg', caption: 'Profile picture'}, {src: 'photos/sherwin-elumba-myheritage.jpg'}]},

    // Great-grandchildren, and the people they married
    {id: 'karl-realiza', name: 'Karl Realiza', birthday: '11-02', parents: ['cel-realiza', 'melchora-carabuena-realiza'], spouse: 'syve-suma-realiza', photos: [{src: 'photos/karl-realiza-2.jpg', caption: 'At Camp Wagi, Bantayan Island'}, {src: 'photos/karl-realiza-3.jpg', caption: 'On the mangrove boardwalk, Bantayan Island'}, {src: 'photos/karl-realiza-myheritage.jpg'}]},
    {id: 'syve-suma-realiza', name: 'Syve Suma Realiza', birthday: '08-03', photos: [{src: 'photos/syve-suma-realiza.jpg', caption: 'Profile picture'}, {src: 'photos/syve-suma-realiza-2.jpg', caption: 'Family trip to Bantayan Island'}, {src: 'photos/syve-suma-realiza-3.jpg', caption: 'In the recording studio'}, {src: 'photos/syve-suma-realiza-myheritage.jpg'}, {src: 'photos/syve-suma-realiza-myheritage-2.jpg'}]},
    {id: 'kimmy-pagador', name: 'Kimmy Pagador', birthday: '07-08', parents: ['cel-realiza', 'melchora-carabuena-realiza'], spouse: 'roy-pagador', photos: [{src: 'photos/kimmy-pagador.jpg', caption: 'Profile picture'}, {src: 'photos/kimmy-pagador-2.jpg', caption: 'With Roy'}, {src: 'photos/kimmy-pagador-3.jpg', caption: 'With Roy and the kids'}, {src: 'photos/kimmy-pagador-myheritage.jpg'}]},
    {id: 'roy-pagador', name: 'Roy Pagador', birthday: '01-11', photos: [{src: 'photos/roy-pagador.jpg', caption: 'In a barong'}, {src: 'photos/roy-pagador-2.jpg', caption: 'With Kimmy'}, {src: 'photos/roy-pagador-3.jpg', caption: 'Christmas with the family'}, {src: 'photos/roy-pagador-myheritage.jpg'}]},
    {id: 'kris-realiza', name: 'Kris Realiza', birthday: '09-21', parents: ['cel-realiza', 'melchora-carabuena-realiza'], photos: [{src: 'photos/kris-realiza.jpg', caption: 'By the sea'}, {src: 'photos/kris-realiza-2.jpg', caption: 'In the California desert'}, {src: 'photos/kris-realiza-3.jpg', caption: 'On a bike ride'}, {src: 'photos/kris-realiza-myheritage.jpg'}]},
    {id: 'francis-patrick-mar-realiza', name: 'Francis Patrick Mar Realiza', birthday: '07-22', parents: ['nerio-realiza', 'arlene-mar-realiza'], photos: [{src: 'photos/francis-patrick-mar-realiza-3.jpg', caption: 'Profile picture'}, {src: 'photos/francis-patrick-mar-realiza-2.jpg', caption: 'Profile picture'}, {src: 'photos/francis-patrick-mar-realiza.jpg', caption: 'Profile picture'}, {src: 'photos/francis-patrick-mar-realiza-myheritage.jpg'}]},
    {id: 'feliche-mae-mar-realiza', name: 'Feliche Mae Mar Realiza', birthday: '04-11', parents: ['nerio-realiza', 'arlene-mar-realiza'], photos: [{src: 'photos/feliche-mae-mar-realiza.jpg', caption: 'Profile picture'}, {src: 'photos/feliche-mae-mar-realiza-2.jpg', caption: 'Pinktober 2025'}, {src: 'photos/feliche-mae-mar-realiza-3.jpg', caption: 'Graduation, Doctor of Medicine, 2025'}, {src: 'photos/feliche-mae-mar-realiza-myheritage.jpg'}]},
    {id: 'erech-realiza-esmade', name: 'Erech Realiza Esmade', birthday: '02-16', parents: ['cariza-realiza-esmade'], spouse: 'milagros-solamillo-banagua-esmade', photos: [{src: 'photos/erech-realiza-esmade.jpg', caption: 'At work'}, {src: 'photos/erech-realiza-esmade-2.jpg', caption: 'Profile picture'}, {src: 'photos/erech-realiza-esmade-myheritage.jpg'}]},
    {id: 'milagros-solamillo-banagua-esmade', name: 'Milagros Solamillo Banagua Esmade'},
    {id: 'whelster-realiza-esmade', name: 'Whelster Realiza Esmade', birthday: '06-28', parents: ['cariza-realiza-esmade'], photos: [{src: 'photos/whelster-realiza-esmade.jpg', caption: 'Profile picture'}, {src: 'photos/whelster-realiza-esmade-2.jpg', caption: 'Profile picture'}, {src: 'photos/whelster-realiza-esmade-3.jpg', caption: 'Profile picture'}, {src: 'photos/whelster-realiza-esmade-myheritage.jpg'}]},
    {id: 'james-erwin-elumba', name: 'James Erwin R. Elumba', birthday: '09-24', parents: ['gemma-realiza-elumba', 'sherwin-elumba'], spouse: 'christine-jackie-taala-elumba', photos: [{src: 'photos/james-erwin-elumba.jpg', caption: 'Profile picture'}, {src: 'photos/james-erwin-elumba-2.jpg', caption: 'Profile picture'}, {src: 'photos/james-erwin-elumba-3.jpg', caption: 'Profile picture'}, {src: 'photos/james-erwin-elumba-myheritage.jpg'}]},
    {id: 'christine-jackie-taala-elumba', name: 'Christine Jackie Taala Elumba', birthday: '02-23', photos: [{src: 'photos/christine-jackie-taala-elumba.jpg', caption: 'Profile picture'}, {src: 'photos/christine-jackie-taala-elumba-3.jpg', caption: 'Profile picture'}, {src: 'photos/christine-jackie-taala-elumba-2.jpg', caption: 'In her wedding dress'}]},
    {id: 'erika-claire-elumba', name: 'Erika Claire Elumba', birthday: '01-23', note: 'Known as Aika.', parents: ['gemma-realiza-elumba', 'sherwin-elumba'], photos: [{src: 'photos/erika-claire-elumba-myheritage.jpg'}]},

    // Great-great-grandchildren
    {id: 'aziraj-kent-realiza', name: 'Aziraj Kent Realiza', birthday: '07-02', parents: ['karl-realiza', 'syve-suma-realiza'], photos: [{src: 'photos/aziraj-kent-realiza-myheritage.jpg'}]},
    {id: 'awesome-karlett-realiza', name: 'Awesome Karlett Realiza', birthday: '10-31', parents: ['karl-realiza', 'syve-suma-realiza'], photos: [{src: 'photos/awesome-karlett-realiza-myheritage.jpg'}]},
    {id: 'pauleen-kate-pagador', name: 'Pauleen Kate Pagador', birthday: '06-22', parents: ['kimmy-pagador', 'roy-pagador'], photos: [{src: 'photos/pauleen-kate-pagador-myheritage.jpg'}]},
    {id: 'keizha-kaye-pagador', name: 'Keizha Kaye Pagador', birthday: '11-27', parents: ['kimmy-pagador', 'roy-pagador'], photos: [{src: 'photos/keizha-kaye-pagador-3.jpg', caption: 'Profile picture'}, {src: 'photos/keizha-kaye-pagador.jpg', caption: 'As a little girl'}, {src: 'photos/keizha-kaye-pagador-2.jpg', caption: 'As a little girl'}, {src: 'photos/keizha-kaye-pagador-myheritage.jpg'}]},
    {id: 'king-pagador', name: 'King Pagador', birthday: '12-22', parents: ['kimmy-pagador', 'roy-pagador'], photos: [{src: 'photos/king-pagador.jpg', caption: 'At the beach'}, {src: 'photos/king-pagador-myheritage.jpg'}]},
    {id: 'kayleen-pagador', name: 'Kayleen Pagador', birthday: '02-20', parents: ['kimmy-pagador', 'roy-pagador'], photos: [{src: 'photos/kayleen-pagador.jpg', caption: 'Profile picture'}, {src: 'photos/kayleen-pagador-2.jpg', caption: 'Group photo'}]},
    {id: 'aiden-taala-elumba', name: 'Aiden Nicklaus Taala Elumba', birthday: '05-19', parents: ['james-erwin-elumba', 'christine-jackie-taala-elumba']},
  ],
};
