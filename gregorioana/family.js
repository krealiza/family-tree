/* ------------------------------------------------------------------
   THIS TREE'S FAMILY. Edit this file to make the tree yours.
   - title: the name shown at the top of the page
   - note: a small line under the title (delete it when the tree is real)
   - people: one entry per person
       id: short unique name, used in links (#maria-santos)
       parents: ids of the parents (leave out for the oldest generation
         and for people who married in)
       spouse: id of their partner (only needed on one of the two)
       photos: [{src:'photos/maria-1960.jpg', caption:'Maria, 1960'}, ...]
         Put photo files in the "photos" folder next to this file.
         The first photo is the one shown on the tree.
   The sample photos below are drawn by the page (scene, year, with).
   ------------------------------------------------------------------ */
window.FAMILY = {
  title: 'Gregorioana',
  note: 'Sample family: replace with your own names and photos.',
  people: [
    {id:'arturo-reyes', name:'Arturo Reyes', born:1921, died:1998, spouse:'lucia-reyes',
     note:'Came over by ship in 1946 with one suitcase and a guitar, and opened the corner bakery two years later.',
     look:{skin:'#c98d66', hair:'#2a2320', style:'short', shirt:'#4f6378', glasses:true},
     photos:[
       {scene:'portrait', year:1946, caption:'Arturo at 25, the year he arrived'},
       {scene:'wedding', year:1947, with:['lucia-reyes'], caption:'Marrying Lucia, June 1947'},
       {scene:'kitchen', year:1960, with:['lucia-reyes','miguel-reyes','teresa-cruz'], caption:'Sunday lunch, 1960'},
       {scene:'garden', year:1984, caption:'In his tomato garden, 1984'},
       {scene:'birthday', year:1996, with:['lucia-reyes','tomas-reyes'], caption:'His 75th birthday, 1996'}]},
    {id:'lucia-reyes', name:'Lucia Reyes', born:1925, died:2010,
     note:'Sewed the christening gown that every baby in the family has worn since 1948.',
     look:{skin:'#d39b74', hair:'#1e1916', style:'bun', shirt:'#a8483c'},
     photos:[
       {scene:'portrait', year:1950, caption:'Lucia, 1950'},
       {scene:'wedding', year:1947, with:['arturo-reyes'], caption:'Wedding day, 1947'},
       {scene:'home', year:1952, baby:'teresa-cruz', caption:'With baby Teresa, 1952'},
       {scene:'home', year:1999, with:['sofia-okafor'], caption:'Teaching Sofia to sew lace, 1999'},
       {scene:'birthday', year:2005, with:['miguel-reyes','teresa-cruz'], caption:'Her 80th birthday, 2005'}]},
    {id:'walter-hartley', name:'Walter Hartley', born:1923, died:2001, spouse:'edith-hartley',
     note:'Harbour pilot for thirty years. Could name every boat in the bay by its sail.',
     look:{skin:'#efc4a0', hair:'#7a5a3a', style:'short', shirt:'#38506b'},
     photos:[
       {scene:'portrait', year:1949, caption:'Walter, 1949'},
       {scene:'wedding', year:1949, with:['edith-hartley'], caption:'Walter and Edith, 1949'},
       {scene:'beach', year:1958, with:['edith-hartley','anne-reyes','robert-hartley'], caption:'Summer at the coast, 1958'},
       {scene:'boat', year:1975, with:['robert-hartley'], caption:'Teaching Robert to sail, 1975'}]},
    {id:'edith-hartley', name:'Edith Hartley', born:1926, died:2015,
     note:'Kept a rose bed for sixty years, and a notebook of every bloom.',
     look:{skin:'#f2cfb3', hair:'#b0703f', style:'curly', shirt:'#7c5d8c'},
     photos:[
       {scene:'portrait', year:1952, caption:'Edith, 1952'},
       {scene:'garden', year:1968, caption:'Her rose bed, 1968'},
       {scene:'snow', year:1979, with:['walter-hartley'], caption:'Winter walk with Walter, 1979'},
       {scene:'birthday', year:2006, with:['anne-reyes','robert-hartley'], caption:'Her 80th birthday, 2006'}]},
    {id:'miguel-reyes', name:'Miguel Reyes', born:1948, parents:['arturo-reyes','lucia-reyes'], spouse:'anne-reyes',
     note:'Took over the bakery in 1980 and still bakes the Christmas bread every year.',
     look:{skin:'#c48a62', hair:'#251f1b', style:'short', shirt:'#2f5d62', glasses:true},
     photos:[
       {scene:'portrait', year:1972, caption:'Miguel, 1972'},
       {scene:'wedding', year:1974, with:['anne-reyes'], caption:'Miguel and Anne, 1974'},
       {scene:'beach', year:1985, with:['anne-reyes','sofia-okafor','tomas-reyes'], caption:'Family holiday, 1985'},
       {scene:'park', year:2017, with:['mila-reyes'], caption:'Walks with Mila, 2017'}]},
    {id:'anne-reyes', name:'Anne Reyes', born:1950, parents:['walter-hartley','edith-hartley'],
     note:'Nurse for 38 years. Met Miguel when he delivered bread to her ward.',
     look:{skin:'#f0c8a6', hair:'#a8692f', style:'long', shirt:'#c4703f'},
     photos:[
       {scene:'portrait', year:1973, caption:'Anne, 1973'},
       {scene:'graduation', year:1972, caption:'Nursing school graduation, 1972'},
       {scene:'home', year:1976, baby:'sofia-okafor', caption:'Bringing Sofia home, 1976'},
       {scene:'birthday', year:2000, with:['miguel-reyes'], caption:'Her 50th, 2000'}]},
    {id:'teresa-cruz', name:'Teresa Cruz', born:1952, parents:['arturo-reyes','lucia-reyes'], spouse:'daniel-cruz',
     note:'Taught primary school music. The family sing-along still uses her songbook.',
     look:{skin:'#cf9670', hair:'#2b221d', style:'long', shirt:'#3f6fa1'},
     photos:[
       {scene:'portrait', year:1975, caption:'Teresa, 1975'},
       {scene:'wedding', year:1976, with:['daniel-cruz'], caption:'Teresa and Daniel, 1976'},
       {scene:'home', year:1978, baby:'elena-cruz', caption:'With newborn Elena, 1978'},
       {scene:'city', year:1990, with:['elena-cruz'], caption:'A day in the city with Elena, 1990'}]},
    {id:'daniel-cruz', name:'Daniel Cruz', born:1949, died:2019,
     note:'Carpenter. Built the long table the whole family still eats at.',
     look:{skin:'#b97a52', hair:'#1d1917', style:'short', shirt:'#8a5a2e'},
     photos:[
       {scene:'portrait', year:1974, caption:'Daniel, 1974'},
       {scene:'wedding', year:1976, with:['teresa-cruz'], caption:'Wedding day, 1976'},
       {scene:'kitchen', year:1995, with:['teresa-cruz','elena-cruz'], caption:'First dinner at the new table, 1995'},
       {scene:'garden', year:2010, with:['elena-cruz'], caption:'With Elena in the garden, 2010'}]},
    {id:'robert-hartley', name:'Robert Hartley', born:1954, parents:['walter-hartley','edith-hartley'],
     note:'The uncle with the sailboat. He named her after his mother.',
     look:{skin:'#ecc19c', hair:'#6b4a2e', style:'curly', shirt:'#1f4e79'},
     photos:[
       {scene:'portrait', year:1978, caption:'Robert, 1978'},
       {scene:'boat', year:1975, with:['walter-hartley'], caption:'Sailing with his father, 1975'},
       {scene:'boat', year:2012, caption:'Aboard the Edith, 2012'}]},
    {id:'elena-cruz', name:'Elena Cruz', born:1978, parents:['teresa-cruz','daniel-cruz'],
     note:'Architect. Drew the new front for the family bakery in 2016.',
     look:{skin:'#d6a07b', hair:'#3a2a22', style:'bun', shirt:'#d0543f', glasses:true},
     photos:[
       {scene:'portrait', year:2004, caption:'Elena, 2004'},
       {scene:'graduation', year:2001, caption:'Architecture school graduation, 2001'},
       {scene:'city', year:2018, caption:'Outside her first studio, 2018'}]},
    {id:'sofia-okafor', name:'Sofia Okafor', born:1976, parents:['miguel-reyes','anne-reyes'], spouse:'james-okafor',
     note:'Marine biologist. Like her grandfather Walter, never far from the water.',
     look:{skin:'#d9a984', hair:'#4a3324', style:'long', shirt:'#2c7a7b'},
     photos:[
       {scene:'portrait', year:2002, caption:'Sofia, 2002'},
       {scene:'wedding', year:2004, with:['james-okafor'], caption:'Sofia and James, 2004'},
       {scene:'home', year:2006, with:['james-okafor'], baby:'leo-okafor', caption:'Welcoming Leo, 2006'},
       {scene:'beach', year:2016, with:['james-okafor','ava-okafor','leo-okafor'], caption:'Beach holiday, 2016'}]},
    {id:'james-okafor', name:'James Okafor', born:1974,
     note:'Plays the guitar Arturo left to the family, at every birthday.',
     look:{skin:'#6e4630', hair:'#1a1614', style:'short', shirt:'#c9a227'},
     photos:[
       {scene:'portrait', year:2003, caption:'James, 2003'},
       {scene:'wedding', year:2004, with:['sofia-okafor'], caption:'Wedding day, 2004'},
       {scene:'park', year:2012, with:['leo-okafor','ava-okafor'], caption:'Saturday in the park, 2012'}]},
    {id:'tomas-reyes', name:'Tomas Reyes', born:1980, parents:['miguel-reyes','anne-reyes'], spouse:'mei-reyes',
     note:'Runs the bakery today, the third Reyes to open it at 5 every morning.',
     look:{skin:'#c99069', hair:'#211b18', style:'curly', shirt:'#5b4b8a'},
     photos:[
       {scene:'portrait', year:2008, caption:'Tomas, 2008'},
       {scene:'wedding', year:2011, with:['mei-reyes'], caption:'Tomas and Mei, 2011'},
       {scene:'snow', year:2019, with:['mei-reyes','mila-reyes'], caption:'First snow with Mila, 2019'}]},
    {id:'mei-reyes', name:'Mei Reyes', born:1982,
     note:'Keeps the family recipe book, and has added forty recipes of her own.',
     look:{skin:'#f1d1b2', hair:'#16120f', style:'long', shirt:'#c2475e'},
     photos:[
       {scene:'portrait', year:2010, caption:'Mei, 2010'},
       {scene:'home', year:2014, with:['tomas-reyes'], baby:'mila-reyes', caption:'Mila arrives, 2014'},
       {scene:'birthday', year:2022, with:['mila-reyes'], caption:"Mila's eighth birthday, 2022"}]},
    {id:'leo-okafor', name:'Leo Okafor', born:2006, parents:['sofia-okafor','james-okafor'],
     note:'Learning guitar from his dad, on the same old guitar.',
     look:{skin:'#a8714d', hair:'#1c1613', style:'curly', shirt:'#2e6db4'},
     photos:[
       {scene:'portrait', year:2024, caption:'Leo, 2024'},
       {scene:'birthday', year:2012, with:['ava-okafor'], caption:'Sixth birthday, 2012'},
       {scene:'graduation', year:2024, caption:'High school graduation, 2024'}]},
    {id:'ava-okafor', name:'Ava Okafor', born:2009, parents:['sofia-okafor','james-okafor'],
     note:'Runs cross-country and keeps every race number in a scrapbook.',
     look:{skin:'#ad7653', hair:'#231a15', style:'bun', shirt:'#e0703c'},
     photos:[
       {scene:'portrait', year:2025, caption:'Ava, 2025'},
       {scene:'beach', year:2016, with:['leo-okafor'], caption:'Sandcastles with Leo, 2016'},
       {scene:'park', year:2021, caption:'Cross-country practice, 2021'}]},
    {id:'mila-reyes', name:'Mila Reyes', born:2014, parents:['tomas-reyes','mei-reyes'],
     note:'Wants to be a baker, an astronaut, or both.',
     look:{skin:'#e1b28c', hair:'#2a1f19', style:'long', shirt:'#f2b134'},
     photos:[
       {scene:'portrait', year:2024, caption:'Mila, 2024'},
       {scene:'snow', year:2019, with:['tomas-reyes'], caption:'Her first snowman, 2019'},
       {scene:'birthday', year:2022, caption:'Eighth birthday, 2022'}]},
  ],
};
