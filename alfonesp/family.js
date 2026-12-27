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

    // Caridad and Lorenzo's children, and the people they married
    {id: 'bensueto-acoymo', name: 'Bensueto Acoymo', birthday: '04-05', parents: ['caridad-baje-acoymo', 'lorenzo-quizo-acoymo'], spouse: 'luz-tabilon-acoymo', note: 'Known as Ben.'},
    {id: 'luz-tabilon-acoymo', name: 'Luz Tabilon Acoymo', birthday: '03-23', photos: [{src: 'photos/luz-tabilon-acoymo.jpg', caption: 'Profile picture'}, {src: 'photos/luz-tabilon-acoymo-2.jpg', caption: 'Profile picture, 2022'}, {src: 'photos/luz-tabilon-acoymo-3.jpg', caption: 'By the Christmas tree'}]},
    {id: 'elena-nieves', name: 'Elena Nieves', birthday: '10-25', parents: ['caridad-baje-acoymo', 'lorenzo-quizo-acoymo'], spouse: 'edgar-nieves', note: 'Known as Len.', photos: [{src: 'photos/elena-nieves.jpg', caption: 'Profile picture'}]},
    {id: 'edgar-nieves', name: 'Edgar Nieves', birthday: '08-05', note: 'Known as Nong Edgar.', photos: [{src: 'photos/edgar-nieves.jpg', caption: 'Profile picture'}, {src: 'photos/edgar-nieves-2.jpg', caption: 'An old photo'}, {src: 'photos/edgar-nieves-3.jpg', caption: 'Profile picture, 2011'}]},
    {id: 'joselito-acoymo', name: 'Joselito Acoymo', birthday: '06-16', parents: ['caridad-baje-acoymo', 'lorenzo-quizo-acoymo'], spouse: 'leah-bael-acoymo', note: 'Known as Tedoy (Ted).'},
    {id: 'leah-bael-acoymo', name: 'Leah Bael Acoymo', birthday: '11-30', photos: [{src: 'photos/leah-bael-acoymo.jpg', caption: 'On her wedding day'}, {src: 'photos/leah-bael-acoymo-2.jpg', caption: 'Dressed up for a family occasion'}]},
    {id: 'daniel-acoymo', name: 'Daniel Acoymo', birthday: '07-21', parents: ['caridad-baje-acoymo', 'lorenzo-quizo-acoymo'], note: 'Known as Uncle Dan.'},
    {id: 'ernesto-acoymo', name: 'Ernesto Acoymo', birthday: '03-02', parents: ['caridad-baje-acoymo', 'lorenzo-quizo-acoymo'], spouse: 'mary-ann-cimatu-acoymo', note: 'Known as Ernie.', photos: [{src: 'photos/ernesto-acoymo.jpg', caption: 'Selfie'}, {src: 'photos/ernesto-acoymo-2.jpg', caption: 'At a restaurant in Mahayag'}, {src: 'photos/ernesto-acoymo-3.jpg', caption: 'Selfie, 2023'}]},
    {id: 'mary-ann-cimatu-acoymo', name: 'Mary Ann Cimatu Acoymo', birthday: '08-18', note: 'Known as An (Lola Tits).', photos: [{src: 'photos/mary-ann-cimatu-acoymo.jpg', caption: 'Profile picture, 2026'}, {src: 'photos/mary-ann-cimatu-acoymo-2.jpg', caption: 'With Ernie, 2023'}, {src: 'photos/mary-ann-cimatu-acoymo-3.jpg', caption: 'By the sea, 2020'}]},
    {id: 'paulo-acoymo', name: 'Paulo Acoymo', birthday: '08-11', parents: ['caridad-baje-acoymo', 'lorenzo-quizo-acoymo'], spouse: 'vivian-barillo', note: 'Known as Pol.', photos: [{src: 'photos/paulo-acoymo.jpg', caption: 'By the pool at night, 2026'}, {src: 'photos/paulo-acoymo-2.jpg', caption: 'At the office, 2020'}, {src: 'photos/paulo-acoymo-3.jpg', caption: 'Selfie, 2018'}]},
    {id: 'vivian-barillo', name: 'Vivian Barillo'},

    // Tiburcio and Desamparados's children, and the people they married
    {id: 'hedeliza-gahum-saldon', name: 'Hedeliza Gahum Saldon', birthday: '01-14', parents: ['tiburcio-gahum', 'desamparados-baje-gahum'], spouse: 'francisco-galugo-saldon', note: 'Known as Manay Diza.', photos: [{src: 'photos/hedeliza-gahum-saldon.jpg', caption: 'Profile picture, 2024'}]},
    {id: 'francisco-galugo-saldon', name: 'Francisco Galugo Saldon'},
    {id: 'flordeliza-gahum-sevilla', name: 'Flordeliza Gahum Sevilla', birthday: '04-24', parents: ['tiburcio-gahum', 'desamparados-baje-gahum'], spouse: 'jimmy-sevilla', note: 'Known as Manay Flor. Also married to Arteza.'},
    {id: 'jimmy-sevilla', name: 'Jimmy Sevilla'},
    {id: 'demosthenesa-gahum-de-guzman', name: 'Demosthenesa Gahum de Guzman', parents: ['tiburcio-gahum', 'desamparados-baje-gahum'], spouse: 'wilfredo-de-guzman-sr'},
    {id: 'wilfredo-de-guzman-sr', name: 'Wilfredo de Guzman Sr.', birthday: '08-10', note: 'Known as Dodoy.'},
    {id: 'emmanuel-gahum', name: 'Emmanuel Gahum', parents: ['tiburcio-gahum', 'desamparados-baje-gahum'], spouse: 'rosalie-gonzales-gahum'},
    {id: 'rosalie-gonzales-gahum', name: 'Rosalie Gonzales Gahum', birthday: '05-21', note: 'Known as Sally.', photos: [{src: 'photos/rosalie-gonzales-gahum.jpg', caption: 'In a garden, 2026'}, {src: 'photos/rosalie-gonzales-gahum-2.jpg', caption: 'By a Christmas tree, 2024'}]},
    {id: 'rizza-gonzales-gahum', name: 'Rizza Gonzales Gahum', birthday: '12-27', parents: ['emmanuel-gahum', 'rosalie-gonzales-gahum'], photos: [{src: 'photos/rizza-gonzales-gahum.jpg', caption: 'Selfie, 2023'}, {src: 'photos/rizza-gonzales-gahum-2.jpg', caption: 'Selfie, March 2023'}]},
    {id: 'rozelle-gahum', name: 'Rozelle Gahum', birthday: '01-21', parents: ['emmanuel-gahum', 'rosalie-gonzales-gahum'], note: 'Known as Zel.', photos: [{src: 'photos/rozelle-gahum.jpg', caption: 'Profile picture, 2024'}, {src: 'photos/rozelle-gahum-2.jpg', caption: 'At Nikka\'s Ridge, 2026'}, {src: 'photos/rozelle-gahum-3.jpg', caption: 'At Cebu Ocean Park, 2024'}]},

    // Bensueto and Luz's children and grandchildren
    {id: 'chanabelle-acoymo-eldian', name: 'Chanabelle Acoymo Eldian', birthday: '04-22', parents: ['bensueto-acoymo', 'luz-tabilon-acoymo'], spouse: 'banban-eldian', note: 'Known as Chana.'},
    {id: 'banban-eldian', name: 'Banban Eldian'},
    {id: 'aanya-eldian', name: 'Aanya Eldian', birthday: '01-25', parents: ['chanabelle-acoymo-eldian', 'banban-eldian']},
    {id: 'himawari-eldian', name: 'Himawari Eldian', birthday: '12-02', parents: ['chanabelle-acoymo-eldian', 'banban-eldian'], note: 'Known as Wari.'},
    {id: 'louven-tabilon-acoymo', name: 'Louven Tabilon Acoymo', birthday: '09-11', parents: ['bensueto-acoymo', 'luz-tabilon-acoymo'], spouse: 'catherine-valles', note: 'Known as Loy.', photos: [{src: 'photos/louven-tabilon-acoymo.jpg', caption: 'Playing pickleball'}, {src: 'photos/louven-tabilon-acoymo-2.jpg', caption: 'In his fire protection uniform'}, {src: 'photos/louven-tabilon-acoymo-3.jpg', caption: 'With Uno'}]},
    {id: 'catherine-valles', name: 'Catherine Valles', birthday: '08-14', note: 'Known as Cath (Ming Kath).', photos: [{src: 'photos/catherine-valles.jpg', caption: 'At her graduation'}, {src: 'photos/catherine-valles-2.jpg', caption: 'At a cafe'}, {src: 'photos/catherine-valles-3.jpg', caption: 'At a viewpoint over the hills'}]},
    {id: 'uno-joaquin-acoymo', name: 'Uno Joaquin Acoymo', birthday: '12-01', parents: ['louven-tabilon-acoymo', 'catherine-valles']},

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
