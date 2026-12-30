let villes = [
  {
    "nom": "Ajaccio",
    "departement": "2A",
    "population": "Agglo_30",
    "region": "Corse",
    "tranche": "2",
    "tranche_detaillee": "23",
    "lat": 41.91935358,
    "lon": 8.73912438
  },
  {
    "nom": "Saint-Quentin",
    "departement": "02",
    "population": "Agglo_30",
    "region": "Hauts-de-France",
    "tranche": "2",
    "tranche_detaillee": "23",
    "lat": 49.84695159,
    "lon": 3.287142196
  },
  {
    "nom": "Calais",
    "departement": "62",
    "population": "Agglo_150",
    "region": "Hauts-de-France",
    "tranche": "2",
    "tranche_detaillee": "25",
    "lat": 50.95263996,
    "lon": 1.854582282
  },
  {
    "nom": "Montpellier",
    "departement": "34",
    "population": "Agglo_150",
    "region": "Occitanie",
    "tranche": "4",
    "tranche_detaillee": "41",
    "lat": 43.59850115,
    "lon": 3.896846007
  },
  {
    "nom": "Quimper",
    "departement": "29",
    "population": "Agglo_150",
    "region": "Bretagne",
    "tranche": "3",
    "tranche_detaillee": "31",
    "lat": 47.99646423,
    "lon": -4.101893612
  },
  {
    "nom": "Mont-de-Marsan",
    "departement": "40",
    "population": "Agglo_30",
    "region": "Nouvelle Aquitaine",
    "tranche": "2",
    "tranche_detaillee": "23",
    "lat": 43.89083358,
    "lon": -0.50092734
  },
  {
    "nom": "Boulogne-sur-Mer",
    "departement": "62",
    "population": "Agglo_150",
    "region": "Hauts-de-France",
    "tranche": "2",
    "tranche_detaillee": "25",
    "lat": 50.72521188,
    "lon": 1.613385352
  },
  {
    "nom": "Nice",
    "departement": "06",
    "population": "Agglo_150",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "3",
    "tranche_detaillee": "34",
    "lat": 43.69602656,
    "lon": 7.271436152
  },
  {
    "nom": "Châlons-en-Champagne",
    "departement": "51",
    "population": "Agglo_30",
    "region": "Grand Est",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 48.956601,
    "lon": 4.363102346
  },
  {
    "nom": "Dax",
    "departement": "40",
    "population": "Agglo_30",
    "region": "Nouvelle Aquitaine",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 43.7086228,
    "lon": -1.0517632
  },
  {
    "nom": "Cherbourg-en-Cotentin",
    "departement": "50",
    "population": "Agglo_150",
    "region": "Normandie",
    "tranche": "2",
    "tranche_detaillee": "25",
    "lat": 49.64237542,
    "lon": -1.624365085
  },
  {
    "nom": "Annecy",
    "departement": "74",
    "population": "Agglo_150",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "3",
    "tranche_detaillee": "31",
    "lat": 45.89925761,
    "lon": 6.129373429
  },
  {
    "nom": "Bordeaux",
    "departement": "33",
    "population": "Agglo_150",
    "region": "Nouvelle Aquitaine",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 44.83789655,
    "lon": -0.57937892
  },
  {
    "nom": "Lorient",
    "departement": "56",
    "population": "Agglo_150",
    "region": "Bretagne",
    "tranche": "3",
    "tranche_detaillee": "31",
    "lat": 47.74818769,
    "lon": -3.366019794
  },
  {
    "nom": "Angers",
    "departement": "49",
    "population": "Agglo_150",
    "region": "Pays de la Loire",
    "tranche": "3",
    "tranche_detaillee": "33",
    "lat": 47.47116129,
    "lon": -0.548015088
  },
  {
    "nom": "Tarbes",
    "departement": "65",
    "population": "Agglo_30",
    "region": "Occitanie",
    "tranche": "2",
    "tranche_detaillee": "24",
    "lat": 43.2330841,
    "lon": 0.078098516
  },
  {
    "nom": "Rouen",
    "departement": "76",
    "population": "Agglo_150",
    "region": "Normandie",
    "tranche": "3",
    "tranche_detaillee": "34",
    "lat": 49.44341301,
    "lon": 1.100045507
  },
  {
    "nom": "Sens",
    "departement": "89",
    "population": "Agglo_30",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 48.19888231,
    "lon": 3.282890083
  },
  {
    "nom": "Boulogne-Billancourt",
    "departement": "92",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.83596696,
    "lon": 2.240541762
  },
  {
    "nom": "Dijon",
    "departement": "21",
    "population": "Agglo_150",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "3",
    "tranche_detaillee": "33",
    "lat": 47.32178777,
    "lon": 5.041605193
  },
  {
    "nom": "Le Havre",
    "departement": "76",
    "population": "Agglo_150",
    "region": "Normandie",
    "tranche": "3",
    "tranche_detaillee": "32",
    "lat": 49.4942538,
    "lon": 0.107835006
  },
  {
    "nom": "Tours",
    "departement": "37",
    "population": "Agglo_150",
    "region": "Centre-Val de Loire",
    "tranche": "3",
    "tranche_detaillee": "34",
    "lat": 47.39084453,
    "lon": 0.689445697
  },
  {
    "nom": "Châteauroux",
    "departement": "36",
    "population": "Agglo_30",
    "region": "Centre-Val de Loire",
    "tranche": "2",
    "tranche_detaillee": "23",
    "lat": 46.81114481,
    "lon": 1.691372118
  },
  {
    "nom": "Angoulême",
    "departement": "16",
    "population": "Agglo_150",
    "region": "Nouvelle Aquitaine",
    "tranche": "2",
    "tranche_detaillee": "25",
    "lat": 45.64845351,
    "lon": 0.156123935
  },
  {
    "nom": "Dunkerque",
    "departement": "59",
    "population": "Agglo_150",
    "region": "Hauts-de-France",
    "tranche": "3",
    "tranche_detaillee": "31",
    "lat": 51.03773437,
    "lon": 2.376423714
  },
  {
    "nom": "Champigny-sur-Marne",
    "departement": "94",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.81317532,
    "lon": 2.510703578
  },
  {
    "nom": "Belfort",
    "departement": "90",
    "population": "Agglo_30",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "2",
    "tranche_detaillee": "24",
    "lat": 47.6377281,
    "lon": 6.862869719
  },
  {
    "nom": "Troyes",
    "departement": "10",
    "population": "Agglo_150",
    "region": "Grand Est",
    "tranche": "3",
    "tranche_detaillee": "31",
    "lat": 48.29765991,
    "lon": 4.073989342
  },
  {
    "nom": "Rueil-Malmaison",
    "departement": "92",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.8778966,
    "lon": 2.180606711
  },
  {
    "nom": "Compiègne",
    "departement": "60",
    "population": "Agglo_30",
    "region": "Hauts-de-France",
    "tranche": "2",
    "tranche_detaillee": "24",
    "lat": 49.41794996,
    "lon": 2.826284338
  },
  {
    "nom": "Vannes",
    "departement": "56",
    "population": "Agglo_150",
    "region": "Bretagne",
    "tranche": "2",
    "tranche_detaillee": "25",
    "lat": 47.65836529,
    "lon": -2.76091387
  },
  {
    "nom": "Reims",
    "departement": "51",
    "population": "Agglo_150",
    "region": "Grand Est",
    "tranche": "3",
    "tranche_detaillee": "32",
    "lat": 49.25826546,
    "lon": 4.031531233
  },
  {
    "nom": "Paris",
    "departement": "75",
    "population": "Agglo_150",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.85637977,
    "lon": 2.352485917
  },
  {
    "nom": "Châtellerault",
    "departement": "86",
    "population": "Agglo_30",
    "region": "Nouvelle Aquitaine",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 46.8179714,
    "lon": 0.546567616
  },
  {
    "nom": "Draguignan",
    "departement": "83",
    "population": "Agglo_30",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 43.53811665,
    "lon": 6.463215891
  },
  {
    "nom": "Épinal",
    "departement": "88",
    "population": "Agglo_30",
    "region": "Grand Est",
    "tranche": "2",
    "tranche_detaillee": "23",
    "lat": 48.17540989,
    "lon": 6.450170808
  },
  {
    "nom": "Martigues",
    "departement": "13",
    "population": "PB",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 43.40552417,
    "lon": 5.048709915
  },
  {
    "nom": "Saint-Denis",
    "departement": "93",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.93615864,
    "lon": 2.358395797
  },
  {
    "nom": "Alençon",
    "departement": "61",
    "population": "Agglo_30",
    "region": "Normandie",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 48.43015581,
    "lon": 0.082046666
  },
  {
    "nom": "Vénissieux",
    "departement": "69",
    "population": "PB",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 45.6970594,
    "lon": 4.885520908
  },
  {
    "nom": "Auxerre",
    "departement": "89",
    "population": "Agglo_30",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "2",
    "tranche_detaillee": "23",
    "lat": 47.79600295,
    "lon": 3.57048994
  },
  {
    "nom": "Bastia",
    "departement": "2B",
    "population": "Agglo_30",
    "region": "Corse",
    "tranche": "2",
    "tranche_detaillee": "23",
    "lat": 42.70228647,
    "lon": 9.451911759
  },
  {
    "nom": "Lyon",
    "departement": "69",
    "population": "Agglo_150",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 45.76762846,
    "lon": 4.835034706
  },
  {
    "nom": "Colombes",
    "departement": "92",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.92250096,
    "lon": 2.254434874
  },
  {
    "nom": "Gap",
    "departement": "05",
    "population": "Agglo_30",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 44.55869047,
    "lon": 6.079776708
  },
  {
    "nom": "Albi",
    "departement": "81",
    "population": "Agglo_30",
    "region": "Occitanie",
    "tranche": "2",
    "tranche_detaillee": "24",
    "lat": 43.92728143,
    "lon": 2.14636412
  },
  {
    "nom": "Chalon-sur-Saône",
    "departement": "71",
    "population": "Agglo_150",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "2",
    "tranche_detaillee": "25",
    "lat": 46.78063799,
    "lon": 4.853770415
  },
  {
    "nom": "Perpignan",
    "departement": "66",
    "population": "Agglo_150",
    "region": "Occitanie",
    "tranche": "3",
    "tranche_detaillee": "33",
    "lat": 42.69941001,
    "lon": 2.894658673
  },
  {
    "nom": "La Roche-sur-Yon",
    "departement": "85",
    "population": "Agglo_150",
    "region": "Pays de la Loire",
    "tranche": "2",
    "tranche_detaillee": "25",
    "lat": 46.67035142,
    "lon": -1.429057069
  },
  {
    "nom": "Nîmes",
    "departement": "30",
    "population": "Agglo_150",
    "region": "Occitanie",
    "tranche": "3",
    "tranche_detaillee": "32",
    "lat": 43.83670933,
    "lon": 4.360209849
  },
  {
    "nom": "Mâcon",
    "departement": "71",
    "population": "Agglo_30",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "2",
    "tranche_detaillee": "24",
    "lat": 46.30327587,
    "lon": 4.832602423
  },
  {
    "nom": "Dieppe",
    "departement": "76",
    "population": "Agglo_30",
    "region": "Normandie",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 49.92287455,
    "lon": 1.077665893
  },
  {
    "nom": "Montluçon",
    "departement": "03",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 46.33994703,
    "lon": 2.606638721
  },
  {
    "nom": "Narbonne",
    "departement": "11",
    "population": "Agglo_150",
    "region": "Occitanie",
    "tranche": "2",
    "tranche_detaillee": "25",
    "lat": 43.1838925,
    "lon": 3.003787111
  },
  {
    "nom": "Moulins",
    "departement": "03",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 46.56610758,
    "lon": 3.333175588
  },
  {
    "nom": "Brest",
    "departement": "29",
    "population": "Agglo_150",
    "region": "Bretagne",
    "tranche": "3",
    "tranche_detaillee": "32",
    "lat": 48.39132317,
    "lon": -4.48496144
  },
  {
    "nom": "Béziers",
    "departement": "34",
    "population": "Agglo_150",
    "region": "Occitanie",
    "tranche": "2",
    "tranche_detaillee": "25",
    "lat": 43.34300346,
    "lon": 3.213775828
  },
  {
    "nom": "Nanterre",
    "departement": "92",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.89201357,
    "lon": 2.207180761
  },
  {
    "nom": "Poitiers",
    "departement": "86",
    "population": "Agglo_150",
    "region": "Nouvelle Aquitaine",
    "tranche": "3",
    "tranche_detaillee": "31",
    "lat": 46.58013198,
    "lon": 0.341151541
  },
  {
    "nom": "Saint-Nazaire",
    "departement": "44",
    "population": "Agglo_150",
    "region": "Pays de la Loire",
    "tranche": "3",
    "tranche_detaillee": "31",
    "lat": 47.27330817,
    "lon": -2.213892035
  },
  {
    "nom": "Colmar",
    "departement": "68",
    "population": "Agglo_150",
    "region": "Grand Est",
    "tranche": "2",
    "tranche_detaillee": "25",
    "lat": 48.07929362,
    "lon": 7.358318676
  },
  {
    "nom": "Laval",
    "departement": "53",
    "population": "Agglo_30",
    "region": "Pays de la Loire",
    "tranche": "2",
    "tranche_detaillee": "24",
    "lat": 48.07063645,
    "lon": -0.773733851
  },
  {
    "nom": "Blois",
    "departement": "41",
    "population": "Agglo_30",
    "region": "Centre-Val de Loire",
    "tranche": "2",
    "tranche_detaillee": "24",
    "lat": 47.58860011,
    "lon": 1.33713176
  },
  {
    "nom": "Agen",
    "departement": "47",
    "population": "Agglo_30",
    "region": "Nouvelle Aquitaine",
    "tranche": "2",
    "tranche_detaillee": "23",
    "lat": 44.2030842,
    "lon": 0.616372808
  },
  {
    "nom": "Brive-la-Gaillarde",
    "departement": "19",
    "population": "Agglo_30",
    "region": "Nouvelle Aquitaine",
    "tranche": "2",
    "tranche_detaillee": "24",
    "lat": 45.15951306,
    "lon": 1.534128002
  },
  {
    "nom": "Créteil",
    "departement": "94",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.77784782,
    "lon": 2.453141193
  },
  {
    "nom": "Orléans",
    "departement": "45",
    "population": "Agglo_150",
    "region": "Centre-Val de Loire",
    "tranche": "3",
    "tranche_detaillee": "33",
    "lat": 47.90284471,
    "lon": 1.909330614
  },
  {
    "nom": "Argenteuil",
    "departement": "95",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.94782902,
    "lon": 2.24886029
  },
  {
    "nom": "Montélimar",
    "departement": "26",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 44.55681944,
    "lon": 4.749556936
  },
  {
    "nom": "Chambéry",
    "departement": "73",
    "population": "Agglo_150",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "3",
    "tranche_detaillee": "31",
    "lat": 45.56646746,
    "lon": 5.920676652
  },
  {
    "nom": "Asnières-sur-Seine",
    "departement": "92",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.9107352,
    "lon": 2.288888445
  },
  {
    "nom": "Charleville-Mézières",
    "departement": "08",
    "population": "Agglo_30",
    "region": "Grand Est",
    "tranche": "2",
    "tranche_detaillee": "24",
    "lat": 49.76012561,
    "lon": 4.719433844
  },
  {
    "nom": "Grenoble",
    "departement": "38",
    "population": "Agglo_150",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "4",
    "tranche_detaillee": "41",
    "lat": 45.18644585,
    "lon": 5.736447086
  },
  {
    "nom": "Montauban",
    "departement": "82",
    "population": "Agglo_30",
    "region": "Occitanie",
    "tranche": "2",
    "tranche_detaillee": "24",
    "lat": 44.01624312,
    "lon": 1.352620536
  },
  {
    "nom": "Nevers",
    "departement": "58",
    "population": "Agglo_30",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "2",
    "tranche_detaillee": "23",
    "lat": 46.98788308,
    "lon": 3.157603291
  },
  {
    "nom": "Nancy",
    "departement": "54",
    "population": "Agglo_150",
    "region": "Grand Est",
    "tranche": "3",
    "tranche_detaillee": "34",
    "lat": 48.69293353,
    "lon": 6.18368762
  },
  {
    "nom": "Nantes",
    "departement": "44",
    "population": "Agglo_150",
    "region": "Pays de la Loire",
    "tranche": "4",
    "tranche_detaillee": "41",
    "lat": 47.21837542,
    "lon": -1.554499286
  },
  {
    "nom": "Metz",
    "departement": "57",
    "population": "Agglo_150",
    "region": "Grand Est",
    "tranche": "3",
    "tranche_detaillee": "32",
    "lat": 49.11959409,
    "lon": 6.176398591
  },
  {
    "nom": "Amiens",
    "departement": "80",
    "population": "Agglo_150",
    "region": "Hauts-de-France",
    "tranche": "3",
    "tranche_detaillee": "32",
    "lat": 49.89413954,
    "lon": 2.295722084
  },
  {
    "nom": "Rodez",
    "departement": "12",
    "population": "Agglo_30",
    "region": "Occitanie",
    "tranche": "2",
    "tranche_detaillee": "23",
    "lat": 44.34941134,
    "lon": 2.57601647
  },
  {
    "nom": "Saint-Brieuc",
    "departement": "22",
    "population": "Agglo_150",
    "region": "Bretagne",
    "tranche": "3",
    "tranche_detaillee": "31",
    "lat": 48.51372224,
    "lon": -2.764071022
  },
  {
    "nom": "Évreux",
    "departement": "27",
    "population": "Agglo_30",
    "region": "Normandie",
    "tranche": "2",
    "tranche_detaillee": "24",
    "lat": 49.02702925,
    "lon": 1.151526585
  },
  {
    "nom": "Toulon",
    "departement": "83",
    "population": "Agglo_150",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "3",
    "tranche_detaillee": "34",
    "lat": 43.12036053,
    "lon": 5.932545163
  },
  {
    "nom": "Bourges",
    "departement": "18",
    "population": "Agglo_150",
    "region": "Centre-Val de Loire",
    "tranche": "2",
    "tranche_detaillee": "25",
    "lat": 47.08057541,
    "lon": 2.398937085
  },
  {
    "nom": "Vichy",
    "departement": "03",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 46.12438477,
    "lon": 3.428415069
  },
  {
    "nom": "Bourg-en-Bresse",
    "departement": "01",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "2",
    "tranche_detaillee": "24",
    "lat": 46.20527751,
    "lon": 5.224818898
  },
  {
    "nom": "Rennes",
    "departement": "35",
    "population": "Agglo_150",
    "region": "Bretagne",
    "tranche": "4",
    "tranche_detaillee": "41",
    "lat": 48.11135637,
    "lon": -1.680050209
  },
  {
    "nom": "Lille",
    "departement": "59",
    "population": "Agglo_150",
    "region": "Hauts-de-France",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 50.63043686,
    "lon": 3.07099702
  },
  {
    "nom": "Courbevoie",
    "departement": "92",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.89543841,
    "lon": 2.255548059
  },
  {
    "nom": "Aurillac",
    "departement": "15",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 44.92996043,
    "lon": 2.445463503
  },
  {
    "nom": "Valence",
    "departement": "26",
    "population": "Agglo_150",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "3",
    "tranche_detaillee": "31",
    "lat": 44.93327133,
    "lon": 4.892116461
  },
  {
    "nom": "Castres",
    "departement": "81",
    "population": "Agglo_30",
    "region": "Occitanie",
    "tranche": "2",
    "tranche_detaillee": "23",
    "lat": 43.60365717,
    "lon": 2.241871882
  },
  {
    "nom": "Alès",
    "departement": "30",
    "population": "Agglo_30",
    "region": "Occitanie",
    "tranche": "2",
    "tranche_detaillee": "24",
    "lat": 44.12513765,
    "lon": 4.077481643
  },
  {
    "nom": "Versailles",
    "departement": "78",
    "population": "Agglo_30",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "28",
    "lat": 48.80122146,
    "lon": 2.130072265
  },
  {
    "nom": "Le Mans",
    "departement": "72",
    "population": "Agglo_150",
    "region": "Pays de la Loire",
    "tranche": "3",
    "tranche_detaillee": "32",
    "lat": 48.00748992,
    "lon": 0.197350885
  },
  {
    "nom": "Strasbourg",
    "departement": "67",
    "population": "Agglo_150",
    "region": "Grand Est",
    "tranche": "4",
    "tranche_detaillee": "41",
    "lat": 48.57335486,
    "lon": 7.751956093
  },
  {
    "nom": "Carcassonne",
    "departement": "11",
    "population": "Agglo_30",
    "region": "Occitanie",
    "tranche": "2",
    "tranche_detaillee": "23",
    "lat": 43.21205023,
    "lon": 2.352893903
  },
  {
    "nom": "Aix-en-Provence",
    "departement": "13",
    "population": "Agglo_150",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 43.52984639,
    "lon": 5.447387241
  },
  {
    "nom": "Mantes-la-Jolie",
    "departement": "78",
    "population": "Agglo_30",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "28",
    "lat": 48.98889574,
    "lon": 1.715267836
  },
  {
    "nom": "Roanne",
    "departement": "42",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "2",
    "tranche_detaillee": "24",
    "lat": 46.03436427,
    "lon": 4.072730751
  },
  {
    "nom": "Le Puy-en-Velay",
    "departement": "43",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 45.04308585,
    "lon": 3.883547576
  },
  {
    "nom": "Douai",
    "departement": "59",
    "population": "Agglo_150",
    "region": "Hauts-de-France",
    "tranche": "2",
    "tranche_detaillee": "25",
    "lat": 50.3677855,
    "lon": 3.080528921
  },
  {
    "nom": "Mulhouse",
    "departement": "68",
    "population": "Agglo_150",
    "region": "Grand Est",
    "tranche": "3",
    "tranche_detaillee": "33",
    "lat": 47.7505447,
    "lon": 7.335977382
  },
  {
    "nom": "Saintes",
    "departement": "17",
    "population": "Agglo_30",
    "region": "Nouvelle Aquitaine",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 45.74408143,
    "lon": -0.633675811
  },
  {
    "nom": "Villeurbanne",
    "departement": "69",
    "population": "PB",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 45.76652464,
    "lon": 4.879591468
  },
  {
    "nom": "Melun",
    "departement": "77",
    "population": "Agglo_30",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "28",
    "lat": 48.5398466,
    "lon": 2.660826777
  },
  {
    "nom": "Aubervilliers",
    "departement": "93",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.91458521,
    "lon": 2.38177823
  },
  {
    "nom": "Valenciennes",
    "departement": "59",
    "population": "Agglo_150",
    "region": "Hauts-de-France",
    "tranche": "3",
    "tranche_detaillee": "32",
    "lat": 50.35782982,
    "lon": 3.524130076
  },
  {
    "nom": "Arras",
    "departement": "62",
    "population": "Agglo_150",
    "region": "Hauts-de-France",
    "tranche": "2",
    "tranche_detaillee": "25",
    "lat": 50.29360642,
    "lon": 2.778788692
  },
  {
    "nom": "Vaulx-en-Velin",
    "departement": "69",
    "population": "PB",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 45.77851151,
    "lon": 4.920152797
  },
  {
    "nom": "Montreuil",
    "departement": "93",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.86237116,
    "lon": 2.44096097
  },
  {
    "nom": "Lannion",
    "departement": "22",
    "population": "Agglo_30",
    "region": "Bretagne",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 48.73210295,
    "lon": -3.459339298
  },
  {
    "nom": "Beauvais",
    "departement": "60",
    "population": "Agglo_30",
    "region": "Hauts-de-France",
    "tranche": "2",
    "tranche_detaillee": "24",
    "lat": 49.42959385,
    "lon": 2.08179694
  },
  {
    "nom": "Creil",
    "departement": "60",
    "population": "Agglo_30",
    "region": "Hauts-de-France",
    "tranche": "5",
    "tranche_detaillee": "28",
    "lat": 49.26063984,
    "lon": 2.472799096
  },
  {
    "nom": "Fréjus",
    "departement": "83",
    "population": "Agglo_30",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "2",
    "tranche_detaillee": "23",
    "lat": 43.43300204,
    "lon": 6.737153736
  },
  {
    "nom": "Maubeuge",
    "departement": "59",
    "population": "Agglo_30",
    "region": "Hauts-de-France",
    "tranche": "2",
    "tranche_detaillee": "24",
    "lat": 50.28025328,
    "lon": 3.967050456
  },
  {
    "nom": "Vitry-sur-Seine",
    "departement": "94",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.78855021,
    "lon": 2.388465855
  },
  {
    "nom": "Cambrai",
    "departement": "59",
    "population": "Agglo_30",
    "region": "Hauts-de-France",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 50.17624257,
    "lon": 3.234850394
  },
  {
    "nom": "Montbéliard",
    "departement": "25",
    "population": "Agglo_150",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "2",
    "tranche_detaillee": "25",
    "lat": 47.51024112,
    "lon": 6.798259685
  },
  {
    "nom": "Haguenau",
    "departement": "67",
    "population": "Agglo_30",
    "region": "Grand Est",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 48.81721312,
    "lon": 7.787568409
  },
  {
    "nom": "Saint-Lô",
    "departement": "50",
    "population": "Agglo_30",
    "region": "Normandie",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 49.11609743,
    "lon": -1.09089647
  },
  {
    "nom": "Cholet",
    "departement": "49",
    "population": "Agglo_150",
    "region": "Pays de la Loire",
    "tranche": "2",
    "tranche_detaillee": "25",
    "lat": 47.05919332,
    "lon": -0.879329305
  },
  {
    "nom": "Thionville",
    "departement": "57",
    "population": "Agglo_30",
    "region": "Grand Est",
    "tranche": "4",
    "tranche_detaillee": "31",
    "lat": 49.357708496541,
    "lon": 6.16818528471142
  },
  {
    "nom": "Cannes",
    "departement": "06",
    "population": "Agglo_150",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "3",
    "tranche_detaillee": "32",
    "lat": 43.55138125,
    "lon": 7.012553071
  },
  {
    "nom": "Aulnay-sous-Bois",
    "departement": "93",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.9342265,
    "lon": 2.50011285
  },
  {
    "nom": "Limoges",
    "departement": "87",
    "population": "Agglo_150",
    "region": "Nouvelle Aquitaine",
    "tranche": "3",
    "tranche_detaillee": "32",
    "lat": 45.82632556,
    "lon": 1.260513977
  },
  {
    "nom": "Saint-Omer",
    "departement": "62",
    "population": "Agglo_30",
    "region": "Hauts-de-France",
    "tranche": "2",
    "tranche_detaillee": "23",
    "lat": 50.75191757,
    "lon": 2.253554155
  },
  {
    "nom": "Meaux",
    "departement": "77",
    "population": "Agglo_30",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "28",
    "lat": 48.95844252,
    "lon": 2.877964436
  },
  {
    "nom": "Caen",
    "departement": "14",
    "population": "Agglo_150",
    "region": "Normandie",
    "tranche": "3",
    "tranche_detaillee": "33",
    "lat": 49.181123,
    "lon": -0.373121199
  },
  {
    "nom": "Saint-Malo",
    "departement": "35",
    "population": "Agglo_30",
    "region": "Bretagne",
    "tranche": "2",
    "tranche_detaillee": "24",
    "lat": 48.65153473,
    "lon": -2.022751143
  },
  {
    "nom": "Lens",
    "departement": "62",
    "population": "Agglo_150",
    "region": "Hauts-de-France",
    "tranche": "3",
    "tranche_detaillee": "32",
    "lat": 50.4287665,
    "lon": 2.831920284
  },
  {
    "nom": "Niort",
    "departement": "79",
    "population": "Agglo_150",
    "region": "Nouvelle Aquitaine",
    "tranche": "2",
    "tranche_detaillee": "25",
    "lat": 46.32372398,
    "lon": -0.464803858
  },
  {
    "nom": "Sarreguemines",
    "departement": "57",
    "population": "Agglo_30",
    "region": "Grand Est",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 49.10967937,
    "lon": 7.07050057
  },
  {
    "nom": "Périgueux",
    "departement": "24",
    "population": "Agglo_30",
    "region": "Nouvelle Aquitaine",
    "tranche": "2",
    "tranche_detaillee": "23",
    "lat": 45.18381091,
    "lon": 0.715670963
  },
  {
    "nom": "Bayonne",
    "departement": "64",
    "population": "Agglo_150",
    "region": "Nouvelle Aquitaine",
    "tranche": "3",
    "tranche_detaillee": "31",
    "lat": 43.49340717,
    "lon": -1.475197685
  },
  {
    "nom": "Clermont-Ferrand",
    "departement": "63",
    "population": "Agglo_150",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "3",
    "tranche_detaillee": "33",
    "lat": 45.77971683,
    "lon": 3.086498888
  },
  {
    "nom": "Béthune",
    "departement": "62",
    "population": "Agglo_30",
    "region": "Hauts-de-France",
    "tranche": "2",
    "tranche_detaillee": "22",
    "lat": 50.53073235,
    "lon": 2.638570497
  },
  {
    "nom": "Avignon",
    "departement": "84",
    "population": "Agglo_150",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "3",
    "tranche_detaillee": "32",
    "lat": 43.94931345,
    "lon": 4.805310245
  },
  {
    "nom": "La Rochelle",
    "departement": "17",
    "population": "Agglo_150",
    "region": "Nouvelle Aquitaine",
    "tranche": "3",
    "tranche_detaillee": "31",
    "lat": 46.15962005,
    "lon": -1.151297508
  },
  {
    "nom": "Saint-Étienne",
    "departement": "42",
    "population": "Agglo_150",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "3",
    "tranche_detaillee": "33",
    "lat": 45.44017895,
    "lon": 4.387288338
  },
  {
    "nom": "Chartres",
    "departement": "28",
    "population": "Agglo_150",
    "region": "Centre-Val de Loire",
    "tranche": "2",
    "tranche_detaillee": "25",
    "lat": 48.44389874,
    "lon": 1.489079691
  },
  {
    "nom": "Besançon",
    "departement": "25",
    "population": "Agglo_150",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "3",
    "tranche_detaillee": "31",
    "lat": 47.23771747,
    "lon": 6.023856428
  },
  {
    "nom": "Toulouse",
    "departement": "31",
    "population": "Agglo_150",
    "region": "Occitanie",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 43.60459704,
    "lon": 1.444219881
  },
  {
    "nom": "Pau",
    "departement": "64",
    "population": "Agglo_150",
    "region": "Nouvelle Aquitaine",
    "tranche": "3",
    "tranche_detaillee": "31",
    "lat": 43.29481549,
    "lon": -0.370784937
  },
  {
    "nom": "Marseille",
    "departement": "13",
    "population": "Agglo_150",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 43.29651743,
    "lon": 5.369843576
  },
  {
    "nom": "Six-Fours-les-Plages",
    "departement": "83",
    "population": "Agglo_30",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "3",
    "tranche_detaillee": "14",
    "lat": 43.09330482,
    "lon": 5.839319375
  },
  {
    "nom": "Les Abymes",
    "departement": "971",
    "population": "Agglo_150",
    "region": "DROM",
    "tranche": "3",
    "tranche_detaillee": "32",
    "lat": 16.25969533,
    "lon": -61.5236241
  },
  {
    "nom": "Fort-de-France",
    "departement": "972",
    "population": "Agglo_150",
    "region": "DROM",
    "tranche": "3",
    "tranche_detaillee": "32",
    "lat": 14.60722181,
    "lon": -61.06944538
  },
  {
    "nom": "Cayenne",
    "departement": "973",
    "population": "Agglo_30",
    "region": "DROM",
    "tranche": "2",
    "tranche_detaillee": "24",
    "lat": 4.93819216,
    "lon": -52.33505754
  },
  {
    "nom": "Saint-Denis",
    "departement": "974",
    "population": "Agglo_150",
    "region": "DROM",
    "tranche": "3",
    "tranche_detaillee": "32",
    "lat": -20.87922076,
    "lon": 55.44829335
  },
  {
    "nom": "Saint-Paul",
    "departement": "974",
    "population": "Agglo_150",
    "region": "DROM",
    "tranche": "2",
    "tranche_detaillee": "25",
    "lat": -21.00969296,
    "lon": 55.26966484
  },
  {
    "nom": "Saint-Pierre",
    "departement": "974",
    "population": "Agglo_150",
    "region": "DROM",
    "tranche": "3",
    "tranche_detaillee": "31",
    "lat": -21.34178403,
    "lon": 55.47784287
  },
  {
    "nom": "Mamoudzou",
    "departement": "976",
    "population": "Agglo_150",
    "region": "DROM",
    "tranche": "3",
    "tranche_detaillee": "31",
    "lat": -12.78068978,
    "lon": 45.23239508
  },
  {
    "nom": "Le Tampon",
    "departement": "974",
    "population": "Agglo_30",
    "region": "DROM",
    "tranche": "3",
    "tranche_detaillee": "31",
    "lat": -21.27822197,
    "lon": 55.51530027
  },
  {
    "nom": "Roubaix",
    "departement": "59",
    "population": "PB",
    "region": "Hauts-de-France",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 50.6909084106477,
    "lon": 3.17408591508858
  },
  {
    "nom": "Tourcoing",
    "departement": "59",
    "population": "PB",
    "region": "Hauts-de-France",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 50.7239731680167,
    "lon": 3.16101551055908
  },
  {
    "nom": "Villeneuve-d’Ascq",
    "departement": "59",
    "population": "PB",
    "region": "Hauts-de-France",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 50.6194949771383,
    "lon": 3.13186258077638
  },
  {
    "nom": "Vitrolles",
    "departement": "13",
    "population": "PB",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 43.4479418445452,
    "lon": 5.24982601402999
  },
  {
    "nom": "Aubagne",
    "departement": "13",
    "population": "PB",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 43.2923613256857,
    "lon": 5.56950241325912
  },
  {
    "nom": "Aubenas",
    "departement": "07",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 44.62091748,
    "lon": 4.390031167
  },
  {
    "nom": "Morlaix",
    "departement": "29",
    "population": "Agglo_30",
    "region": "Bretagne",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 48.57764988,
    "lon": -3.8282505
  },
  {
    "nom": "Sète",
    "departement": "34",
    "population": "Agglo_30",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 43.40199792,
    "lon": 3.695772217
  },
  {
    "nom": "Manosque",
    "departement": "04",
    "population": "Agglo_30",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 43.83373809,
    "lon": 5.782326752
  },
  {
    "nom": "Pornic",
    "departement": "44",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 47.11547541,
    "lon": -2.10464777
  },
  {
    "nom": "Trouville-sur-Mer",
    "departement": "14",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 49.36577585,
    "lon": 0.081139908
  },
  {
    "nom": "Arcachon",
    "departement": "33",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 44.661317,
    "lon": -1.170471834
  },
  {
    "nom": "Granville",
    "departement": "50",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 48.83763508,
    "lon": -1.597102455
  },
  {
    "nom": "Orange",
    "departement": "84",
    "population": "Agglo_30",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 44.13747135,
    "lon": 4.807234606
  },
  {
    "nom": "Les Herbiers",
    "departement": "85",
    "population": "Agglo_30",
    "region": "Pays de la Loire",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 46.86907647,
    "lon": -1.013543537
  },
  {
    "nom": "Épernay",
    "departement": "51",
    "population": "Agglo_30",
    "region": "Grand Est",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 49.04376364,
    "lon": 3.958663279
  },
  {
    "nom": "Lons-le-Saunier",
    "departement": "39",
    "population": "Agglo_30",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 46.67172008,
    "lon": 5.558640207
  },
  {
    "nom": "Chaumont",
    "departement": "52",
    "population": "Agglo_30",
    "region": "Grand Est",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 48.11095447,
    "lon": 5.139469531
  },
  {
    "nom": "Saint-Dizier",
    "departement": "52",
    "population": "Agglo_30",
    "region": "Grand Est",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 48.63756066,
    "lon": 4.947542526
  },
  {
    "nom": "Gien",
    "departement": "45",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 47.69803777,
    "lon": 2.624799743
  },
  {
    "nom": "Ancenis-Saint-Géréon",
    "departement": "44",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 47.36552755,
    "lon": -1.177318092
  },
  {
    "nom": "Bressuire",
    "departement": "79",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 46.84236138,
    "lon": -0.493043014
  },
  {
    "nom": "Cognac",
    "departement": "16",
    "population": "Agglo_30",
    "region": "Nouvelle Aquitaine",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 45.69780957,
    "lon": -0.326000722
  },
  {
    "nom": "Vierzon",
    "departement": "18",
    "population": "Agglo_30",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 47.22132311,
    "lon": 2.069810757
  },
  {
    "nom": "Salon-de-Provence",
    "departement": "13",
    "population": "Agglo_30",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 43.64067632,
    "lon": 5.098955787
  },
  {
    "nom": "Bergerac",
    "departement": "24",
    "population": "Agglo_30",
    "region": "Nouvelle Aquitaine",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 44.85001539,
    "lon": 0.484943159
  },
  {
    "nom": "Annonay",
    "departement": "07",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 45.23997432,
    "lon": 4.667559809
  },
  {
    "nom": "Laon",
    "departement": "02",
    "population": "Agglo_30",
    "region": "Hauts-de-France",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 49.56505492,
    "lon": 3.620620331
  },
  {
    "nom": "Romans-sur-Isère",
    "departement": "26",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 45.04470951,
    "lon": 5.052381265
  },
  {
    "nom": "Sedan",
    "departement": "08",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 49.70339719,
    "lon": 4.943317265
  },
  {
    "nom": "Les Sables-d'Olonne",
    "departement": "85",
    "population": "Agglo_30",
    "region": "Pays de la Loire",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 46.4969354,
    "lon": -1.78435566
  },
  {
    "nom": "Agde",
    "departement": "34",
    "population": "Agglo_30",
    "region": "Occitanie",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 43.3133595,
    "lon": 3.477650466
  },
  {
    "nom": "Vire Normandie",
    "departement": "14",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 48.83777309,
    "lon": -0.888418914
  },
  {
    "nom": "Argentan",
    "departement": "61",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 48.74397715,
    "lon": -0.016441103
  },
  {
    "nom": "Autun",
    "departement": "71",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 46.95102589,
    "lon": 4.298916027
  },
  {
    "nom": "Bernay",
    "departement": "27",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 49.08921071,
    "lon": 0.597807995
  },
  {
    "nom": "Chemillé-en-Anjou",
    "departement": "49",
    "population": "Agglo_30",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 47.21474882,
    "lon": -0.732838637
  },
  {
    "nom": "Saumur",
    "departement": "49",
    "population": "Agglo_30",
    "region": "Pays de la Loire",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 47.26013357,
    "lon": -0.07559165
  },
  {
    "nom": "Château-Gontier-sur-Mayenne",
    "departement": "53",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 47.82609144,
    "lon": -0.707063489
  },
  {
    "nom": "Val de Briey",
    "departement": "54",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 49.24811425,
    "lon": 5.937001195
  },
  {
    "nom": "La Ferté-Bernard",
    "departement": "72",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 48.18604341,
    "lon": 0.656030185
  },
  {
    "nom": "Thouars",
    "departement": "79",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 46.97604941,
    "lon": -0.216664465
  },
  {
    "nom": "Saint-Dié-des-Vosges",
    "departement": "88",
    "population": "Agglo_30",
    "region": "Grand Est",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 48.28744818,
    "lon": 6.947783655
  },
  {
    "nom": "Cahors",
    "departement": "46",
    "population": "Agglo_30",
    "region": "Occitanie",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 44.44683077,
    "lon": 1.44113041
  },
  {
    "nom": "Bar-le-Duc",
    "departement": "55",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 48.77115587,
    "lon": 5.162287116
  },
  {
    "nom": "Flers",
    "departement": "61",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 48.75000451,
    "lon": -0.575835254
  },
  {
    "nom": "Abbeville",
    "departement": "80",
    "population": "Agglo_30",
    "region": "Hauts-de-France",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 50.10579119,
    "lon": 1.834134064
  },
  {
    "nom": "Pamiers",
    "departement": "09",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 43.11479226,
    "lon": 1.60815054
  },
  {
    "nom": "Figeac",
    "departement": "46",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 44.61003365,
    "lon": 2.034808852
  },
  {
    "nom": "Vesoul",
    "departement": "70",
    "population": "Agglo_30",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 47.61977004,
    "lon": 6.154256966
  },
  {
    "nom": "Auch",
    "departement": "32",
    "population": "Agglo_30",
    "region": "Occitanie",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 43.64688986,
    "lon": 0.583071872
  },
  {
    "nom": "Oyonnax",
    "departement": "01",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 46.25762628,
    "lon": 5.655472983
  },
  {
    "nom": "Fougères",
    "departement": "35",
    "population": "Agglo_30",
    "region": "Bretagne",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 48.35150342,
    "lon": -1.204488412
  },
  {
    "nom": "Montargis",
    "departement": "45",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 47.99803653,
    "lon": 2.731311254
  },
  {
    "nom": "Loudéac",
    "departement": "22",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 48.17648711,
    "lon": -2.751990754
  },
  {
    "nom": "Roussillon",
    "departement": "38",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 45.37341243,
    "lon": 4.811104756
  },
  {
    "nom": "Soissons",
    "departement": "02",
    "population": "Agglo_30",
    "region": "Hauts-de-France",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 49.38370453,
    "lon": 3.328527416
  },
  {
    "nom": "Redon",
    "departement": "35",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 47.65073364,
    "lon": -2.083837219
  },
  {
    "nom": "Villeneuve-sur-Lot",
    "departement": "47",
    "population": "Agglo_30",
    "region": "Nouvelle Aquitaine",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 44.41031078,
    "lon": 0.706019734
  },
  {
    "nom": "Longwy",
    "departement": "54",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 49.51445943,
    "lon": 5.768557122
  },
  {
    "nom": "Nœux-les-Mines",
    "departement": "62",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 50.48093126,
    "lon": 2.662307255
  },
  {
    "nom": "Albertville",
    "departement": "73",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 45.67555876,
    "lon": 6.392595351
  },
  {
    "nom": "Vendôme",
    "departement": "41",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 47.79348031,
    "lon": 1.066923105
  },
  {
    "nom": "Cavaillon",
    "departement": "84",
    "population": "Agglo_30",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 43.83553603,
    "lon": 5.037520082
  },
  {
    "nom": "Beaucaire",
    "departement": "30",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 43.80724118,
    "lon": 4.64429867
  },
  {
    "nom": "Vitré",
    "departement": "35",
    "population": "Agglo_30",
    "region": "Bretagne",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 48.12466556,
    "lon": -1.215510808
  },
  {
    "nom": "Quimperlé",
    "departement": "29",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 47.87423703,
    "lon": -3.552114685
  },
  {
    "nom": "Forbach",
    "departement": "57",
    "population": "Agglo_30",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 49.18647833,
    "lon": 6.895401865
  },
  {
    "nom": "Challans",
    "departement": "85",
    "population": "Agglo_30",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 46.84476085,
    "lon": -1.8791968
  },
  {
    "nom": "Coutances",
    "departement": "50",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 49.04751761,
    "lon": -1.445730961
  },
  {
    "nom": "Carpentras",
    "departement": "84",
    "population": "Agglo_30",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 44.05556176,
    "lon": 5.048759446
  },
  {
    "nom": "Bagnols-sur-Cèze",
    "departement": "30",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 44.16191901,
    "lon": 4.620397041
  },
  {
    "nom": "Caudry",
    "departement": "59",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 50.1244352,
    "lon": 3.410163139
  },
  {
    "nom": "Saint-Avold",
    "departement": "57",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 49.10432311,
    "lon": 6.705913891
  },
  {
    "nom": "Marmande",
    "departement": "47",
    "population": "Agglo_30",
    "region": "Nouvelle Aquitaine",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 44.49915042,
    "lon": 0.166416541
  },
  {
    "nom": "Montbrison",
    "departement": "42",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 45.60748101,
    "lon": 4.06300374
  },
  {
    "nom": "Mayenne",
    "departement": "53",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 48.30626999,
    "lon": -0.620768257
  },
  {
    "nom": "Parthenay",
    "departement": "79",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 46.64878439,
    "lon": -0.251368424
  },
  {
    "nom": "Villefranche-de-Rouergue",
    "departement": "12",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 44.34975484,
    "lon": 2.035372276
  },
  {
    "nom": "Saint-Hilaire-de-Riez",
    "departement": "85",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 46.72025269,
    "lon": -1.945880993
  },
  {
    "nom": "Vitry-le-François",
    "departement": "51",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 48.72479075,
    "lon": 4.589304421
  },
  {
    "nom": "Le Creusot",
    "departement": "71",
    "population": "Agglo_30",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 46.80537155,
    "lon": 4.428266155
  },
  {
    "nom": "Brignoles",
    "departement": "83",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 43.40650916,
    "lon": 6.061440242
  },
  {
    "nom": "Château-Thierry",
    "departement": "02",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 49.04609391,
    "lon": 3.402497411
  },
  {
    "nom": "Sarlat-la-Canéda",
    "departement": "24",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 44.8899655,
    "lon": 1.217073236
  },
  {
    "nom": "Fontenay-le-Comte",
    "departement": "85",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 46.46563585,
    "lon": -0.806080021
  },
  {
    "nom": "Dinan",
    "departement": "22",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 48.45411481,
    "lon": -2.047382377
  },
  {
    "nom": "Pierrelatte",
    "departement": "26",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 44.37589325,
    "lon": 4.699301286
  },
  {
    "nom": "Verdun",
    "departement": "55",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 49.15894826,
    "lon": 5.386712605
  },
  {
    "nom": "Pont-Audemer",
    "departement": "27",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 49.35715616,
    "lon": 0.516925989
  },
  {
    "nom": "Issoire",
    "departement": "63",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 45.54512054,
    "lon": 3.251624486
  },
  {
    "nom": "Dole",
    "departement": "39",
    "population": "Agglo_30",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 47.09094785,
    "lon": 5.489303284
  },
  {
    "nom": "Friville-Escarbotin",
    "departement": "80",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 50.09072506,
    "lon": 1.550335573
  },
  {
    "nom": "Auchel",
    "departement": "62",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 50.50346589,
    "lon": 2.467201701
  },
  {
    "nom": "Romorantin-Lanthenay",
    "departement": "41",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 47.35864336,
    "lon": 1.74746729
  },
  {
    "nom": "Sarrebourg",
    "departement": "57",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 48.73401293,
    "lon": 7.056438712
  },
  {
    "nom": "Libourne",
    "departement": "33",
    "population": "Agglo_30",
    "region": "Nouvelle Aquitaine",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 44.91444629,
    "lon": -0.245346364
  },
  {
    "nom": "Lisieux",
    "departement": "14",
    "population": "Agglo_30",
    "region": "Normandie",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 49.14587455,
    "lon": 0.227878337
  },
  {
    "nom": "Avranches",
    "departement": "50",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 48.68689836,
    "lon": -1.36164483
  },
  {
    "nom": "Thiers",
    "departement": "63",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 45.85571224,
    "lon": 3.548921518
  },
  {
    "nom": "Sélestat",
    "departement": "67",
    "population": "Agglo_30",
    "region": "Grand Est",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 48.25921355,
    "lon": 7.454071025
  },
  {
    "nom": "Hazebrouck",
    "departement": "59",
    "population": "Agglo_30",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 50.72276554,
    "lon": 2.536947287
  },
  {
    "nom": "Cluses",
    "departement": "74",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 46.0602829,
    "lon": 6.580779017
  },
  {
    "nom": "Beaune",
    "departement": "21",
    "population": "Agglo_30",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 47.02594378,
    "lon": 4.839958403
  },
  {
    "nom": "Remiremont",
    "departement": "88",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 48.01561857,
    "lon": 6.591831146
  },
  {
    "nom": "Montceau-les-Mines",
    "departement": "71",
    "population": "Agglo_30",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 46.67412424,
    "lon": 4.362974339
  },
  {
    "nom": "Guéret",
    "departement": "23",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 46.16942875,
    "lon": 1.871504921
  },
  {
    "nom": "Sablé-sur-Sarthe",
    "departement": "72",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 47.84058598,
    "lon": -0.333421084
  },
  {
    "nom": "Saint-Gaudens",
    "departement": "31",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 43.10694086,
    "lon": 0.723601457
  },
  {
    "nom": "Tulle",
    "departement": "19",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 45.26578668,
    "lon": 1.77167974
  },
  {
    "nom": "Louviers",
    "departement": "27",
    "population": "Agglo_30",
    "region": "Normandie",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 49.21421513,
    "lon": 1.168679217
  },
  {
    "nom": "Étaples",
    "departement": "62",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 50.51419457,
    "lon": 1.638137734
  },
  {
    "nom": "Ambérieu-en-Bugey",
    "departement": "01",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 45.95840598,
    "lon": 5.359596996
  },
  {
    "nom": "Noyon",
    "departement": "60",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 49.58023808,
    "lon": 3.000523811
  },
  {
    "nom": "Royan",
    "departement": "17",
    "population": "Agglo_30",
    "region": "Nouvelle Aquitaine",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 45.62290494,
    "lon": -1.043184935
  },
  {
    "nom": "Berck",
    "departement": "62",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 50.40818828,
    "lon": 1.592596628
  },
  {
    "nom": "Châteaubriant",
    "departement": "44",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 47.72087663,
    "lon": -1.376133071
  },
  {
    "nom": "Pontivy",
    "departement": "56",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 48.06450518,
    "lon": -2.967776473
  },
  {
    "nom": "Fécamp",
    "departement": "76",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 49.75557449,
    "lon": 0.3811226
  },
  {
    "nom": "Eu",
    "departement": "76",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 50.04932322,
    "lon": 1.41709355
  },
  {
    "nom": "Thonon-les-Bains",
    "departement": "74",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 46.37329835,
    "lon": 6.477713697
  },
  {
    "nom": "Millau",
    "departement": "12",
    "population": "Agglo_30",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 44.10057326,
    "lon": 3.077638496
  },
  {
    "nom": "Sallanches",
    "departement": "74",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 45.93661316,
    "lon": 6.630472288
  },
  {
    "nom": "Rochefort",
    "departement": "17",
    "population": "Agglo_30",
    "region": "Nouvelle Aquitaine",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 45.936763,
    "lon": -0.962693585
  },
  {
    "nom": "Châteaudun",
    "departement": "28",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 48.07036276,
    "lon": 1.327955708
  },
  {
    "nom": "Arles",
    "departement": "13",
    "population": "Agglo_30",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 43.67681131,
    "lon": 4.62735982
  },
  {
    "nom": "Pontarlier",
    "departement": "25",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 46.90410288,
    "lon": 6.354196514
  },
  {
    "nom": "Montaigu-Vendée",
    "departement": "85",
    "population": "Agglo_30",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 46.97427655,
    "lon": -1.313778587
  },
  {
    "nom": "Basse-Terre",
    "departement": "971",
    "population": "Agglo_30",
    "region": "DROM",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": 15.99697565,
    "lon": -61.73235185
  },
  {
    "nom": "Saint-Laurent-du-Maroni",
    "departement": "973",
    "population": "Agglo_30",
    "region": "DROM",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": 5.503599735,
    "lon": -54.02898119
  },
  {
    "nom": "Le Port",
    "departement": "974",
    "population": "Agglo_30",
    "region": "DROM",
    "tranche": "1",
    "tranche_detaillee": "14",
    "lat": -20.93543011,
    "lon": 55.29024724
  },
  {
    "nom": "Saint-Benoît",
    "departement": "974",
    "population": "Agglo_30",
    "region": "DROM",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": -21.03402823,
    "lon": 55.7126173
  },
  {
    "nom": "Saint-Louis",
    "departement": "974",
    "population": "Agglo_30",
    "region": "DROM",
    "tranche": "2",
    "tranche_detaillee": "21",
    "lat": -21.28664223,
    "lon": 55.40923064
  },
  {
    "nom": "Bouillante",
    "departement": "971",
    "population": "Agglo_15",
    "region": "DROM",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 16.13232737993699,
    "lon": -61.7697407238394
  },
  {
    "nom": "Basse-Pointe",
    "departement": "972",
    "population": "Agglo_15",
    "region": "DROM",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 14.86848705063887,
    "lon": -61.1202016770984
  },
  {
    "nom": "Le Lorrain",
    "departement": "972",
    "population": "Agglo_15",
    "region": "DROM",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 14.832740245149202,
    "lon": -61.0555900085577
  },
  {
    "nom": "Kourou",
    "departement": "973",
    "population": "Agglo_15",
    "region": "DROM",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 5.15801396033614,
    "lon": -52.6427191546517
  },
  {
    "nom": "Salazie",
    "departement": "974",
    "population": "Agglo_15",
    "region": "DROM",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": -21.027633906865166,
    "lon": 55.5391502917159
  },
  {
    "nom": "Surgères",
    "departement": "17",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.1048486090838,
    "lon": -0.751303510565974
  },
  {
    "nom": "Mauges-sur-Loire",
    "departement": "49",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.3558430280621,
    "lon": -0.858838605741931
  },
  {
    "nom": "Baccarat",
    "departement": "54",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.4490805899437,
    "lon": 6.73795032153539
  },
  {
    "nom": "Sorgues",
    "departement": "84",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "3",
    "tranche_detaillee": "12",
    "lat": 44.0070304350922,
    "lon": 4.87783344227879
  },
  {
    "nom": "L'Île-Rousse",
    "departement": "2B",
    "population": "Agglo_15",
    "region": "Corse",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 42.6364946243884,
    "lon": 8.93770997229963
  },
  {
    "nom": "Fumel",
    "departement": "47",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.497375658019,
    "lon": 0.970679613683362
  },
  {
    "nom": "Valgelon-La Rochette",
    "departement": "73",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.4567173377199,
    "lon": 6.11631951450372
  },
  {
    "nom": "Saint-Amand-Montrond",
    "departement": "18",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 46.7213445445152,
    "lon": 2.50683536433018
  },
  {
    "nom": "Arbois",
    "departement": "39",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.9027976762289,
    "lon": 5.77222444941423
  },
  {
    "nom": "Ciboure",
    "departement": "64",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.3843122186704,
    "lon": -1.66743652453266
  },
  {
    "nom": "Phalsbourg",
    "departement": "57",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.7676186036633,
    "lon": 7.2588070639699
  },
  {
    "nom": "Sainte-Maxime",
    "departement": "83",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.3100813697771,
    "lon": 6.64055283968868
  },
  {
    "nom": "Biscarrosse",
    "departement": "40",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 44.3958214534419,
    "lon": -1.16694614483503
  },
  {
    "nom": "Saint-Jean-de-Luz",
    "departement": "64",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "3",
    "tranche_detaillee": "14",
    "lat": 43.3874688414997,
    "lon": -1.66416354708224
  },
  {
    "nom": "Moréac",
    "departement": "56",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.9189457378078,
    "lon": -2.82049997380618
  },
  {
    "nom": "L'Île-d'Yeu",
    "departement": "85",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.7244728068172,
    "lon": -2.34856348424517
  },
  {
    "nom": "La Tremblade",
    "departement": "17",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.7705935101461,
    "lon": -1.14036579263337
  },
  {
    "nom": "Soustons",
    "departement": "40",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.7555964145265,
    "lon": -1.32697004693906
  },
  {
    "nom": "Souillac",
    "departement": "46",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 44.8935974434963,
    "lon": 1.47854216430303
  },
  {
    "nom": "Carentan-les-Marais",
    "departement": "50",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 49.3030127548513,
    "lon": -1.24596397443621
  },
  {
    "nom": "Flamanville",
    "departement": "50",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.531928347192,
    "lon": -1.86640878421515
  },
  {
    "nom": "Le Bar-sur-Loup",
    "departement": "06",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.7015329999387,
    "lon": 6.98905079264812
  },
  {
    "nom": "Sainte-Menehould",
    "departement": "51",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 49.0926956767454,
    "lon": 4.89904057435098
  },
  {
    "nom": "Montval-sur-Loir",
    "departement": "72",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.6954531200519,
    "lon": 0.418582718059533
  },
  {
    "nom": "Amélie-les-Bains-Palalda",
    "departement": "66",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 42.4727521707636,
    "lon": 2.66961323903318
  },
  {
    "nom": "Barbezieux-Saint-Hilaire",
    "departement": "16",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.4718947775911,
    "lon": -0.155803863301544
  },
  {
    "nom": "Plancoët",
    "departement": "22",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.521915831669,
    "lon": -2.23579087629105
  },
  {
    "nom": "Bormes-les-Mimosas",
    "departement": "83",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.1503792704598,
    "lon": 6.34435941068217
  },
  {
    "nom": "Chazelles-sur-Lyon",
    "departement": "42",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.637098688148,
    "lon": 4.39038736950167
  },
  {
    "nom": "Lannemezan",
    "departement": "65",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 43.1254146525735,
    "lon": 0.384004956938966
  },
  {
    "nom": "Illkirch-Graffenstaden",
    "departement": "67",
    "population": "PB",
    "region": "Grand Est",
    "tranche": "4",
    "tranche_detaillee": "41",
    "lat": 48.5284427195307,
    "lon": 7.71092291903522
  },
  {
    "nom": "Elbeuf",
    "departement": "76",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "3",
    "tranche_detaillee": "21",
    "lat": 49.2920702533274,
    "lon": 1.00712448110154
  },
  {
    "nom": "Rouffach",
    "departement": "68",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.9568092653189,
    "lon": 7.29940585142883
  },
  {
    "nom": "Saint-Raphaël",
    "departement": "83",
    "population": "Agglo_30",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "2",
    "tranche_detaillee": "23",
    "lat": 43.4252287216878,
    "lon": 6.76840074528875
  },
  {
    "nom": "Céret",
    "departement": "66",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 42.4858592906021,
    "lon": 2.74877407822645
  },
  {
    "nom": "Crozon",
    "departement": "29",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 48.2453403203478,
    "lon": -4.48894610028951
  },
  {
    "nom": "Bruay-la-Buissière",
    "departement": "62",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 50.4822946050789,
    "lon": 2.54582202135183
  },
  {
    "nom": "Nontron",
    "departement": "24",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.5295116946859,
    "lon": 0.66256612190216
  },
  {
    "nom": "Lunel",
    "departement": "34",
    "population": "Agglo_30",
    "region": "Occitanie",
    "tranche": "4",
    "tranche_detaillee": "14",
    "lat": 43.6787075996039,
    "lon": 4.13224279714578
  },
  {
    "nom": "Rezé",
    "departement": "44",
    "population": "PB",
    "region": "Pays de la Loire",
    "tranche": "4",
    "tranche_detaillee": "41",
    "lat": 47.1906368548599,
    "lon": -1.56922943389756
  },
  {
    "nom": "Neufchâteau",
    "departement": "88",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 48.3548802440029,
    "lon": 5.69438475416304
  },
  {
    "nom": "Lamballe-Armor",
    "departement": "22",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "3",
    "tranche_detaillee": "14",
    "lat": 48.4687001417228,
    "lon": -2.51712982501457
  },
  {
    "nom": "Clichy",
    "departement": "92",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.9028136450936,
    "lon": 2.30490946234127
  },
  {
    "nom": "Calvi",
    "departement": "2B",
    "population": "Agglo_15",
    "region": "Corse",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 42.5675202683118,
    "lon": 8.7568865920436
  },
  {
    "nom": "Bron",
    "departement": "69",
    "population": "PB",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 45.7338362748611,
    "lon": 4.90931045415841
  },
  {
    "nom": "Antibes",
    "departement": "06",
    "population": "Agglo_30",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "3",
    "tranche_detaillee": "25",
    "lat": 43.5813442268099,
    "lon": 7.12791280391361
  },
  {
    "nom": "Condé-en-Normandie",
    "departement": "14",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.8509843708623,
    "lon": -0.552857668540951
  },
  {
    "nom": "Saint-Palais",
    "departement": "64",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.3271982014231,
    "lon": -1.033185095054
  },
  {
    "nom": "Les Andelys",
    "departement": "27",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.246527942444,
    "lon": 1.41933529639309
  },
  {
    "nom": "Verneuil d'Avre et d'Iton",
    "departement": "27",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 48.7408627900563,
    "lon": 0.930244405495221
  },
  {
    "nom": "Montoire-sur-le-Loir",
    "departement": "41",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.7525972113094,
    "lon": 0.862408650193564
  },
  {
    "nom": "Montrichard Val de Cher",
    "departement": "41",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.3429954347592,
    "lon": 1.1837560803154
  },
  {
    "nom": "Longué-Jumelles",
    "departement": "49",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.3815279048512,
    "lon": -0.109826084358408
  },
  {
    "nom": "Langres",
    "departement": "52",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 47.8655101197555,
    "lon": 5.33144601171108
  },
  {
    "nom": "Faulquemont",
    "departement": "57",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 49.0486279744717,
    "lon": 6.59529578781425
  },
  {
    "nom": "Niederbronn-les-Bains",
    "departement": "67",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.9512491815562,
    "lon": 7.64304106581068
  },
  {
    "nom": "Cours",
    "departement": "69",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.0997379223905,
    "lon": 4.32122228383329
  },
  {
    "nom": "Saint-Père-en-Retz",
    "departement": "44",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.2076663224997,
    "lon": -2.04388546993206
  },
  {
    "nom": "Saint-Florentin",
    "departement": "89",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 48.0017460878612,
    "lon": 3.72771997304437
  },
  {
    "nom": "Schiltigheim",
    "departement": "67",
    "population": "PB",
    "region": "Grand Est",
    "tranche": "4",
    "tranche_detaillee": "41",
    "lat": 48.6052419257882,
    "lon": 7.74867324682758
  },
  {
    "nom": "Mérignac",
    "departement": "33",
    "population": "PB",
    "region": "Nouvelle Aquitaine",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 44.8449795503588,
    "lon": -0.656549865939622
  },
  {
    "nom": "Chantonnay",
    "departement": "85",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.6870044396205,
    "lon": -1.0501022708814
  },
  {
    "nom": "La Châtaigneraie",
    "departement": "85",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.6492729287528,
    "lon": -0.739788712935926
  },
  {
    "nom": "Argenton-sur-Creuse",
    "departement": "36",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.5861055310865,
    "lon": 1.52302874175381
  },
  {
    "nom": "Essarts-en-Bocage",
    "departement": "85",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.7741125493982,
    "lon": -1.23071923543621
  },
  {
    "nom": "Pouzauges",
    "departement": "85",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.7826416570398,
    "lon": -0.837304804466019
  },
  {
    "nom": "Loudun",
    "departement": "86",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.0103650883417,
    "lon": 0.0823068757701854
  },
  {
    "nom": "Toul",
    "departement": "54",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "3",
    "tranche_detaillee": "12",
    "lat": 48.6760573031844,
    "lon": 5.89436526370392
  },
  {
    "nom": "Luneray",
    "departement": "76",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.8286140651537,
    "lon": 0.912119806247428
  },
  {
    "nom": "Hendaye",
    "departement": "64",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 43.3585269786774,
    "lon": -1.77447378740006
  },
  {
    "nom": "Guérande",
    "departement": "44",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "3",
    "tranche_detaillee": "12",
    "lat": 47.327493062615,
    "lon": -2.42609640489139
  },
  {
    "nom": "Morestel",
    "departement": "38",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.6781141494427,
    "lon": 5.46955048635854
  },
  {
    "nom": "Ernée",
    "departement": "53",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 48.2968994353332,
    "lon": -0.939994944835348
  },
  {
    "nom": "Embrun",
    "departement": "05",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.5638175275659,
    "lon": 6.4958031567918
  },
  {
    "nom": "Le Nouvion-en-Thiérache",
    "departement": "02",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 50.0165381077101,
    "lon": 3.78445690787813
  },
  {
    "nom": "Le Pouliguen",
    "departement": "44",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.2698768527257,
    "lon": -2.42443719403244
  },
  {
    "nom": "Saint-Affrique",
    "departement": "12",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.9581595105462,
    "lon": 2.88684862375991
  },
  {
    "nom": "Bourbon-Lancy",
    "departement": "71",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.6194073459495,
    "lon": 3.77389893003583
  },
  {
    "nom": "Le Grau-du-Roi",
    "departement": "30",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 43.5335499842985,
    "lon": 4.13803692079189
  },
  {
    "nom": "Hesdin-la-Forêt",
    "departement": "62",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 50.3728869202622,
    "lon": 2.03668024979662
  },
  {
    "nom": "La Tour-du-Pin",
    "departement": "38",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.5626582075187,
    "lon": 5.44261034461524
  },
  {
    "nom": "Saint-Jean-de-Maurienne",
    "departement": "73",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 45.2764990345935,
    "lon": 6.34469224535677
  },
  {
    "nom": "Honfleur",
    "departement": "14",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 49.4202414412337,
    "lon": 0.234543093773713
  },
  {
    "nom": "Frontignan",
    "departement": "34",
    "population": "Agglo_30",
    "region": "Occitanie",
    "tranche": "4",
    "tranche_detaillee": "12",
    "lat": 43.4456586138844,
    "lon": 3.75622892001706
  },
  {
    "nom": "Poligny",
    "departement": "39",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.8340892775389,
    "lon": 5.70233900908278
  },
  {
    "nom": "Pessac",
    "departement": "33",
    "population": "PB",
    "region": "Nouvelle Aquitaine",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 44.8057371578795,
    "lon": -0.630341388456957
  },
  {
    "nom": "Cugand-la-Bernardière",
    "departement": "85",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.0653690810256,
    "lon": -1.25311001828242
  },
  {
    "nom": "Lure",
    "departement": "70",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 47.6863343490461,
    "lon": 6.49416661736598
  },
  {
    "nom": "Massy",
    "departement": "91",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.7309300148666,
    "lon": 2.27129368182062
  },
  {
    "nom": "Sartrouville",
    "departement": "78",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.9411095073881,
    "lon": 2.15830873721177
  },
  {
    "nom": "Salies-de-Béarn",
    "departement": "64",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.4705697933036,
    "lon": -0.924864611315861
  },
  {
    "nom": "Antony",
    "departement": "92",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.7537125343905,
    "lon": 2.29563578322252
  },
  {
    "nom": "Segré-en-Anjou Bleu",
    "departement": "49",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 47.686310003383,
    "lon": -0.873999168694648
  },
  {
    "nom": "Valserhône",
    "departement": "01",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "4",
    "tranche_detaillee": "12",
    "lat": 46.1076042104929,
    "lon": 5.82619542740056
  },
  {
    "nom": "Culoz-Béon",
    "departement": "01",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.8474183252565,
    "lon": 5.78102141928789
  },
  {
    "nom": "Plateau d'Hauteville",
    "departement": "01",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.9771674770125,
    "lon": 5.60173058955092
  },
  {
    "nom": "Vouziers",
    "departement": "08",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 49.3984386808959,
    "lon": 4.70057635697722
  },
  {
    "nom": "Isigny-sur-Mer",
    "departement": "14",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.3201605475947,
    "lon": -1.10290299795989
  },
  {
    "nom": "Confolens",
    "departement": "16",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.0151250914343,
    "lon": 0.672443145149474
  },
  {
    "nom": "Châtillon-sur-Seine",
    "departement": "21",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.860465542237,
    "lon": 4.57392453371175
  },
  {
    "nom": "Marennes-Hiers-Brouage",
    "departement": "17",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.8237303926784,
    "lon": -1.10403860488347
  },
  {
    "nom": "Argentat-sur-Dordogne",
    "departement": "19",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.093446762361,
    "lon": 1.93763936474227
  },
  {
    "nom": "Ussel",
    "departement": "19",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 45.5456017149249,
    "lon": 2.31190054597818
  },
  {
    "nom": "La Ferté Macé",
    "departement": "61",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 48.5896610314975,
    "lon": -0.358528947438857
  },
  {
    "nom": "Montpon-Ménestérol",
    "departement": "24",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.0090060376946,
    "lon": 0.162305317989621
  },
  {
    "nom": "Les Abrets en Dauphiné",
    "departement": "38",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.5368681816852,
    "lon": 5.58584806555795
  },
  {
    "nom": "Brionne",
    "departement": "27",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.1934534629905,
    "lon": 0.721794082612983
  },
  {
    "nom": "Gaillon",
    "departement": "27",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.1606659623106,
    "lon": 1.3335348928562
  },
  {
    "nom": "Vic-Fezensac",
    "departement": "32",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.7578386442985,
    "lon": 0.303374636755323
  },
  {
    "nom": "Sarcelles",
    "departement": "95",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.9974409270525,
    "lon": 2.37829691987246
  },
  {
    "nom": "La Côte-Saint-André",
    "departement": "38",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.394056406742,
    "lon": 5.26032636278176
  },
  {
    "nom": "Hauts de Bienne",
    "departement": "39",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.521247478942,
    "lon": 6.02223792207122
  },
  {
    "nom": "Saint-Claude",
    "departement": "39",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 46.3891261506158,
    "lon": 5.86467716461124
  },
  {
    "nom": "Machecoul-Saint-Même",
    "departement": "44",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.9924498765069,
    "lon": -1.8172664008051
  },
  {
    "nom": "Pithiviers",
    "departement": "45",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 48.1733101841122,
    "lon": 2.2570281831591
  },
  {
    "nom": "Hyères",
    "departement": "83",
    "population": "Agglo_30",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "3",
    "tranche_detaillee": "21",
    "lat": 43.1197370554963,
    "lon": 6.13005071079999
  },
  {
    "nom": "Lourdes",
    "departement": "65",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 43.0916763305998,
    "lon": -0.0458952971267298
  },
  {
    "nom": "Doué-en-Anjou",
    "departement": "49",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.1935458710028,
    "lon": -0.275275458691296
  },
  {
    "nom": "Durtal",
    "departement": "49",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.6708667364761,
    "lon": -0.243688877951773
  },
  {
    "nom": "Pontorson",
    "departement": "50",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.5537890956601,
    "lon": -1.50982710517646
  },
  {
    "nom": "Saint-Hilaire-du-Harcouët",
    "departement": "50",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 48.5771436903493,
    "lon": -1.09190501643547
  },
  {
    "nom": "Blancs-Coteaux",
    "departement": "51",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.9047966731001,
    "lon": 4.00074200491535
  },
  {
    "nom": "Mauriac",
    "departement": "15",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.2178319276838,
    "lon": 2.33240377982472
  },
  {
    "nom": "Évron",
    "departement": "53",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 48.1563816291858,
    "lon": -0.400857414780442
  },
  {
    "nom": "Commercy",
    "departement": "55",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 48.7637369208522,
    "lon": 5.5925544360949
  },
  {
    "nom": "Bouxwiller",
    "departement": "67",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.8250799828807,
    "lon": 7.48255819170705
  },
  {
    "nom": "Cournon-d'Auvergne",
    "departement": "63",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "3",
    "tranche_detaillee": "11",
    "lat": 45.7418468905784,
    "lon": 3.19936615758521
  },
  {
    "nom": "Reichshoffen",
    "departement": "67",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.9333734729771,
    "lon": 7.66771322895188
  },
  {
    "nom": "Givors",
    "departement": "69",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "4",
    "tranche_detaillee": "14",
    "lat": 45.5824867143877,
    "lon": 4.77381513132976
  },
  {
    "nom": "Soultz-sous-Forêts",
    "departement": "67",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.9376182134995,
    "lon": 7.88402833577606
  },
  {
    "nom": "Baugé-en-Anjou",
    "departement": "49",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.5402594650981,
    "lon": -0.101062910024522
  },
  {
    "nom": "Sarre-Union",
    "departement": "67",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.9405654870476,
    "lon": 7.08955259352897
  },
  {
    "nom": "Wissembourg",
    "departement": "67",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 49.036883120186,
    "lon": 7.94452387329627
  },
  {
    "nom": "Tarare",
    "departement": "69",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.8952897119953,
    "lon": 4.43366270964528
  },
  {
    "nom": "Thizy-les-Bourgs",
    "departement": "69",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.0318658102453,
    "lon": 4.30948916010114
  },
  {
    "nom": "La Flèche",
    "departement": "72",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 47.6958918213861,
    "lon": -0.0747036089652895
  },
  {
    "nom": "Le Lude",
    "departement": "72",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.6467758426884,
    "lon": 0.156821696372931
  },
  {
    "nom": "Aime-la-Plagne",
    "departement": "73",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.5559428515031,
    "lon": 6.65212958788379
  },
  {
    "nom": "Fontainebleau",
    "departement": "77",
    "population": "Agglo_30",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "28",
    "lat": 48.4047406881369,
    "lon": 2.7015839230622
  },
  {
    "nom": "Melle",
    "departement": "79",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.2234021209974,
    "lon": -0.142896354882426
  },
  {
    "nom": "Pontoise",
    "departement": "95",
    "population": "Agglo_30",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "28",
    "lat": 49.0509054859962,
    "lon": 2.10078203081499
  },
  {
    "nom": "Digne-les-Bains",
    "departement": "04",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 44.0934844744034,
    "lon": 6.2353333039651
  },
  {
    "nom": "Gardanne",
    "departement": "13",
    "population": "PB",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 43.4557267240489,
    "lon": 5.47064847950233
  },
  {
    "nom": "La Seyne-sur-Mer",
    "departement": "83",
    "population": "Agglo_30",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "3",
    "tranche_detaillee": "14",
    "lat": 43.1021299124534,
    "lon": 5.88105503538399
  },
  {
    "nom": "Grasse",
    "departement": "06",
    "population": "Agglo_30",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "3",
    "tranche_detaillee": "14",
    "lat": 43.6580836989153,
    "lon": 6.92468193243823
  },
  {
    "nom": "Mazamet",
    "departement": "81",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.4899527766929,
    "lon": 2.37644071945048
  },
  {
    "nom": "Saint-Herblain",
    "departement": "44",
    "population": "PB",
    "region": "Pays de la Loire",
    "tranche": "4",
    "tranche_detaillee": "41",
    "lat": 47.2111384893439,
    "lon": -1.64835270545922
  },
  {
    "nom": "Talence",
    "departement": "33",
    "population": "PB",
    "region": "Nouvelle Aquitaine",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 44.8084342030536,
    "lon": -0.588590668628277
  },
  {
    "nom": "Saint-Flour",
    "departement": "15",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.0329702068442,
    "lon": 3.09498434017613
  },
  {
    "nom": "Ploemeur",
    "departement": "56",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "3",
    "tranche_detaillee": "12",
    "lat": 47.7368454754284,
    "lon": -3.42625358400126
  },
  {
    "nom": "Blagnac",
    "departement": "31",
    "population": "PB",
    "region": "Occitanie",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 43.6347899891832,
    "lon": 1.39729891076228
  },
  {
    "nom": "Mende",
    "departement": "48",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 44.5176936899131,
    "lon": 3.50161503387051
  },
  {
    "nom": "Châtillon-sur-Chalaronne",
    "departement": "01",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.1195018830075,
    "lon": 4.95767967721364
  },
  {
    "nom": "Blaye",
    "departement": "33",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.1268053048729,
    "lon": -0.663016353377797
  },
  {
    "nom": "Pauillac",
    "departement": "33",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.1995181092844,
    "lon": -0.746298102945394
  },
  {
    "nom": "Villejuif",
    "departement": "94",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.7919004479467,
    "lon": 2.36314703884283
  },
  {
    "nom": "Montreuil-sur-Mer",
    "departement": "62",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 50.4637030636214,
    "lon": 1.76368247965318
  },
  {
    "nom": "Lagnieu",
    "departement": "01",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.9038514441282,
    "lon": 5.34869017348179
  },
  {
    "nom": "Guer",
    "departement": "56",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.9036740180935,
    "lon": -2.12002241718851
  },
  {
    "nom": "Brou",
    "departement": "28",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.2113345423307,
    "lon": 1.16621998648683
  },
  {
    "nom": "Saint-Pol-de-Léon",
    "departement": "29",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 48.6853147709367,
    "lon": -3.98631433931151
  },
  {
    "nom": "Bohain-en-Vermandois",
    "departement": "02",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.9869514788024,
    "lon": 3.45478681471405
  },
  {
    "nom": "Châteauneuf-du-Faou",
    "departement": "29",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.1862444371287,
    "lon": -3.81282616449529
  },
  {
    "nom": "Beuzeville",
    "departement": "27",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.3459596792732,
    "lon": 0.34128452832056
  },
  {
    "nom": "Senlis",
    "departement": "60",
    "population": "Agglo_30",
    "region": "Hauts-de-France",
    "tranche": "5",
    "tranche_detaillee": "14",
    "lat": 49.2051451136339,
    "lon": 2.58339109040912
  },
  {
    "nom": "La Flotte",
    "departement": "17",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.1887427082956,
    "lon": -1.32664265626488
  },
  {
    "nom": "Chablis",
    "departement": "89",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.8136344711868,
    "lon": 3.80021981672091
  },
  {
    "nom": "Issy-les-Moulineaux",
    "departement": "92",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.8245265377494,
    "lon": 2.27380080748399
  },
  {
    "nom": "Forcalquier",
    "departement": "04",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.9600496986288,
    "lon": 5.78059083652913
  },
  {
    "nom": "Mallemort",
    "departement": "13",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.7286916070163,
    "lon": 5.18014876998478
  },
  {
    "nom": "Valdahon",
    "departement": "25",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.1474923166065,
    "lon": 6.34565726653158
  },
  {
    "nom": "Fourmies",
    "departement": "59",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 50.0182164287504,
    "lon": 4.04662056634594
  },
  {
    "nom": "Pluvigner",
    "departement": "56",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.777370166272,
    "lon": -3.00963855109975
  },
  {
    "nom": "Brienne-le-Château",
    "departement": "10",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.3930105708326,
    "lon": 4.52624432167179
  },
  {
    "nom": "Port-la-Nouvelle",
    "departement": "11",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.0202523435044,
    "lon": 3.04207743590269
  },
  {
    "nom": "Mirande",
    "departement": "32",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.5138348043075,
    "lon": 0.400792253006935
  },
  {
    "nom": "Corte",
    "departement": "2B",
    "population": "Agglo_15",
    "region": "Corse",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 42.3095421845077,
    "lon": 9.14926587500045
  },
  {
    "nom": "Montmirail",
    "departement": "51",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.8701096462922,
    "lon": 3.53590147631004
  },
  {
    "nom": "Blangy-sur-Bresle",
    "departement": "76",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.9323066855927,
    "lon": 1.63010666727781
  },
  {
    "nom": "Menton",
    "departement": "06",
    "population": "Agglo_30",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "2",
    "tranche_detaillee": "23",
    "lat": 43.7756948841578,
    "lon": 7.50294434813656
  },
  {
    "nom": "Mamers",
    "departement": "72",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 48.3487513890735,
    "lon": 0.368495099794645
  },
  {
    "nom": "Bourg-Saint-Maurice",
    "departement": "73",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.6186247502708,
    "lon": 6.76957765655749
  },
  {
    "nom": "Saint-Georges-de-Reneins",
    "departement": "69",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.0606676335444,
    "lon": 4.72535644384926
  },
  {
    "nom": "Saint-Louis",
    "departement": "68",
    "population": "Agglo_30",
    "region": "Grand Est",
    "tranche": "3",
    "tranche_detaillee": "14",
    "lat": 47.5860209270244,
    "lon": 7.56105664845539
  },
  {
    "nom": "Amplepuis",
    "departement": "69",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.9731650722657,
    "lon": 4.33145639377707
  },
  {
    "nom": "Creutzwald",
    "departement": "57",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 49.2050295231894,
    "lon": 6.69616716269021
  },
  {
    "nom": "Hirson",
    "departement": "02",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 49.9201674094789,
    "lon": 4.08405162938187
  },
  {
    "nom": "Aire-sur-l'Adour",
    "departement": "40",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.7000766902893,
    "lon": -0.262369760457797
  },
  {
    "nom": "Gueugnon",
    "departement": "71",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.6006829203821,
    "lon": 4.06318914947326
  },
  {
    "nom": "Bar-sur-Seine",
    "departement": "10",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.1142572476137,
    "lon": 4.37356376289311
  },
  {
    "nom": "Yssingeaux",
    "departement": "43",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.1427223071234,
    "lon": 4.12374196610448
  },
  {
    "nom": "Coulommiers",
    "departement": "77",
    "population": "Agglo_30",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "14",
    "lat": 48.8121586709919,
    "lon": 3.0838209328454
  },
  {
    "nom": "Belley",
    "departement": "01",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 45.7608225930976,
    "lon": 5.6863708050244
  },
  {
    "nom": "Pont-Saint-Esprit",
    "departement": "30",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.261048424013,
    "lon": 4.64786933759603
  },
  {
    "nom": "Tournefeuille",
    "departement": "31",
    "population": "PB",
    "region": "Occitanie",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 43.5828263033075,
    "lon": 1.34660833227161
  },
  {
    "nom": "Champagnole",
    "departement": "39",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.745799553155,
    "lon": 5.90806035558386
  },
  {
    "nom": "Mazères",
    "departement": "09",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.2503331144324,
    "lon": 1.67776957697986
  },
  {
    "nom": "Le Cateau-Cambrésis",
    "departement": "59",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 50.1056180162923,
    "lon": 3.54266969932359
  },
  {
    "nom": "Joigny",
    "departement": "89",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.9811455401827,
    "lon": 3.39962708676993
  },
  {
    "nom": "Charolles",
    "departement": "71",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.4354156738429,
    "lon": 4.2769969588196
  },
  {
    "nom": "Cany-Barville",
    "departement": "76",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.7868816839872,
    "lon": 0.638639763525818
  },
  {
    "nom": "Gaillac",
    "departement": "81",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 43.9018165401419,
    "lon": 1.89671797268265
  },
  {
    "nom": "Ribérac",
    "departement": "24",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.2464905961984,
    "lon": 0.337541981027053
  },
  {
    "nom": "Solesmes",
    "departement": "59",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 50.1853041324459,
    "lon": 3.49756582760174
  },
  {
    "nom": "Limoux",
    "departement": "11",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.0532715737884,
    "lon": 2.2182220150381
  },
  {
    "nom": "Mourmelon-le-Grand",
    "departement": "51",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.1409130862096,
    "lon": 4.36610988011807
  },
  {
    "nom": "Revel",
    "departement": "31",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.4581405608239,
    "lon": 2.00589084763365
  },
  {
    "nom": "Échirolles",
    "departement": "38",
    "population": "PB",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "4",
    "tranche_detaillee": "41",
    "lat": 45.1483144040092,
    "lon": 5.71678126342117
  },
  {
    "nom": "La Charité-sur-Loire",
    "departement": "58",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.1770605868812,
    "lon": 3.01832119140812
  },
  {
    "nom": "Aubusson",
    "departement": "23",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.9565918927023,
    "lon": 2.17004562082791
  },
  {
    "nom": "Étain",
    "departement": "55",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.2130347579348,
    "lon": 5.63651357144424
  },
  {
    "nom": "Ruffec",
    "departement": "16",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.0283990077605,
    "lon": 0.199298085001443
  },
  {
    "nom": "Landivisiau",
    "departement": "29",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 48.5092487025156,
    "lon": -4.06859302058531
  },
  {
    "nom": "Mirecourt",
    "departement": "88",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 48.3020268777142,
    "lon": 6.13387549403057
  },
  {
    "nom": "Le Blanc",
    "departement": "36",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.6333994747405,
    "lon": 1.06426921527233
  },
  {
    "nom": "Valréas",
    "departement": "84",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.3833508840632,
    "lon": 4.98987467742327
  },
  {
    "nom": "La Châtre",
    "departement": "36",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.5817833788343,
    "lon": 1.98631919629206
  },
  {
    "nom": "Saint-Venant",
    "departement": "62",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 50.6239360275896,
    "lon": 2.54913078468421
  },
  {
    "nom": "Dives-sur-Mer",
    "departement": "14",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 49.2865749172565,
    "lon": -0.09976269266202
  },
  {
    "nom": "Saint-Jean-de-Monts",
    "departement": "85",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.7915140227903,
    "lon": -2.06445330297898
  },
  {
    "nom": "Broons",
    "departement": "22",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.3171496996406,
    "lon": -2.26206797049188
  },
  {
    "nom": "Uzerche",
    "departement": "19",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.4241455414995,
    "lon": 1.56350072854819
  },
  {
    "nom": "Rambouillet",
    "departement": "78",
    "population": "Agglo_30",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "14",
    "lat": 48.6451352021371,
    "lon": 1.81970859697683
  },
  {
    "nom": "Saint-Gervais-les-Bains",
    "departement": "74",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.8920547070213,
    "lon": 6.71212987031171
  },
  {
    "nom": "L'Aigle",
    "departement": "61",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 48.7645711818006,
    "lon": 0.628845022967315
  },
  {
    "nom": "Graulhet",
    "departement": "81",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.7597947100307,
    "lon": 1.98887564125512
  },
  {
    "nom": "Saint-Amand-les-Eaux",
    "departement": "59",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "4",
    "tranche_detaillee": "11",
    "lat": 50.4499904819784,
    "lon": 3.42879518678175
  },
  {
    "nom": "Montdidier",
    "departement": "80",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.6470358144616,
    "lon": 2.56701961195967
  },
  {
    "nom": "Fayence",
    "departement": "83",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.6239378830353,
    "lon": 6.69463847471292
  },
  {
    "nom": "Banyuls-sur-Mer",
    "departement": "66",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 42.4810534200539,
    "lon": 3.12945943360623
  },
  {
    "nom": "Rambervillers",
    "departement": "88",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.3465906239459,
    "lon": 6.63543076208784
  },
  {
    "nom": "Saint-Lubin-des-Joncherets",
    "departement": "28",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.7665938168727,
    "lon": 1.19268948667838
  },
  {
    "nom": "Charmes",
    "departement": "88",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.3722307737226,
    "lon": 6.29335935417528
  },
  {
    "nom": "Val-d'Isère",
    "departement": "73",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.4494718468662,
    "lon": 6.98018762176255
  },
  {
    "nom": "Chinon",
    "departement": "37",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 47.1667293117929,
    "lon": 0.240208134660824
  },
  {
    "nom": "Digoin",
    "departement": "71",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.4820150486174,
    "lon": 3.97789704693704
  },
  {
    "nom": "Miramont-de-Guyenne",
    "departement": "47",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 44.6018422947213,
    "lon": 0.361106881618254
  },
  {
    "nom": "Tonneins",
    "departement": "47",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.3912518789934,
    "lon": 0.308094301683777
  },
  {
    "nom": "Villenave-d'Ornon",
    "departement": "33",
    "population": "PB",
    "region": "Nouvelle Aquitaine",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 44.7828558378793,
    "lon": -0.571661890061056
  },
  {
    "nom": "Saint-Aignan",
    "departement": "41",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.2678910555513,
    "lon": 1.37225010744289
  },
  {
    "nom": "Saint-Yrieix-la-Perche",
    "departement": "87",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.5124656649529,
    "lon": 1.20376155726484
  },
  {
    "nom": "Uzès",
    "departement": "30",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.0135037761817,
    "lon": 4.42015373457917
  },
  {
    "nom": "Villers-la-Montagne",
    "departement": "54",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.4707131768681,
    "lon": 5.81988618876535
  },
  {
    "nom": "Aix-les-Bains",
    "departement": "73",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "3",
    "tranche_detaillee": "14",
    "lat": 45.6885926318123,
    "lon": 5.91474343841615
  },
  {
    "nom": "Aubigny-sur-Nère",
    "departement": "18",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.4887433566271,
    "lon": 2.4408959934689
  },
  {
    "nom": "Liévin",
    "departement": "62",
    "population": "Agglo_30",
    "region": "Hauts-de-France",
    "tranche": "3",
    "tranche_detaillee": "14",
    "lat": 50.4210593054716,
    "lon": 2.78474116802824
  },
  {
    "nom": "Biars-sur-Cère",
    "departement": "46",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 44.9269687892618,
    "lon": 1.84516317745612
  },
  {
    "nom": "Freyming-Merlebach",
    "departement": "57",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 49.1469429768998,
    "lon": 6.81885388804637
  },
  {
    "nom": "Firminy",
    "departement": "42",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "3",
    "tranche_detaillee": "14",
    "lat": 45.3879459248073,
    "lon": 4.28717769687854
  },
  {
    "nom": "Josselin",
    "departement": "56",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.9538345956619,
    "lon": -2.5463676615728
  },
  {
    "nom": "Saint-Amour",
    "departement": "39",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.4362387412826,
    "lon": 5.34298433323987
  },
  {
    "nom": "Saint-Laurent-Nouan",
    "departement": "41",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.7169812966992,
    "lon": 1.61136616858557
  },
  {
    "nom": "Marckolsheim",
    "departement": "67",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.1642631795085,
    "lon": 7.544267369079
  },
  {
    "nom": "Hénin-Beaumont",
    "departement": "62",
    "population": "Agglo_30",
    "region": "Hauts-de-France",
    "tranche": "3",
    "tranche_detaillee": "14",
    "lat": 50.4190134689268,
    "lon": 2.94674288392631
  },
  {
    "nom": "Nogent-le-Rotrou",
    "departement": "28",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 48.3217395593211,
    "lon": 0.821680425137432
  },
  {
    "nom": "Méaulte",
    "departement": "80",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.9810265016038,
    "lon": 2.65616549742584
  },
  {
    "nom": "Sézanne",
    "departement": "51",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 48.724096995408,
    "lon": 3.7226102350049
  },
  {
    "nom": "Étampes",
    "departement": "91",
    "population": "Agglo_30",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "14",
    "lat": 48.4345196500223,
    "lon": 2.16129463014198
  },
  {
    "nom": "Yvetot",
    "departement": "76",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 49.6164414711055,
    "lon": 0.756468268548594
  },
  {
    "nom": "Carignan",
    "departement": "08",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.6322098261486,
    "lon": 5.16863301014457
  },
  {
    "nom": "La Souterraine",
    "departement": "23",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.2391575903106,
    "lon": 1.4830464213748
  },
  {
    "nom": "Le Neubourg",
    "departement": "27",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.1505877629864,
    "lon": 0.906294635666078
  },
  {
    "nom": "Avallon",
    "departement": "89",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 47.4882883619158,
    "lon": 3.90763831887325
  },
  {
    "nom": "Saint-Jean-de-Bournay",
    "departement": "38",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.5033449073672,
    "lon": 5.13929014763238
  },
  {
    "nom": "Saint-Satur",
    "departement": "18",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.3400731417157,
    "lon": 2.85266211239992
  },
  {
    "nom": "La Baule-Escoublac",
    "departement": "44",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "3",
    "tranche_detaillee": "14",
    "lat": 47.2826885908523,
    "lon": -2.39500916049635
  },
  {
    "nom": "Vidauban",
    "departement": "83",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.426640357825,
    "lon": 6.43197188986874
  },
  {
    "nom": "Lunéville",
    "departement": "54",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "3",
    "tranche_detaillee": "12",
    "lat": 48.5921124249997,
    "lon": 6.49233351856165
  },
  {
    "nom": "Steenvoorde",
    "departement": "59",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 50.8099597089945,
    "lon": 2.57783451512527
  },
  {
    "nom": "Égletons",
    "departement": "19",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.406037163723,
    "lon": 2.04641002075933
  },
  {
    "nom": "Biarritz",
    "departement": "64",
    "population": "Agglo_30",
    "region": "Nouvelle Aquitaine",
    "tranche": "3",
    "tranche_detaillee": "21",
    "lat": 43.4831562689137,
    "lon": -1.55850040380725
  },
  {
    "nom": "Romilly-sur-Seine",
    "departement": "10",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 48.5192550796545,
    "lon": 3.72665247862002
  },
  {
    "nom": "Lesparre-Médoc",
    "departement": "33",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.3059020290578,
    "lon": -0.93571445785854
  },
  {
    "nom": "Le Pouzin",
    "departement": "07",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 44.7557599962179,
    "lon": 4.74869976282718
  },
  {
    "nom": "Cerizay",
    "departement": "79",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.8208276979466,
    "lon": -0.669962938148601
  },
  {
    "nom": "Saint-Jean-d'Angély",
    "departement": "17",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 45.9452367507164,
    "lon": -0.518732797199361
  },
  {
    "nom": "Mimizan",
    "departement": "40",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.2005449637571,
    "lon": -1.22823964400297
  },
  {
    "nom": "Sommières",
    "departement": "30",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.7825565443876,
    "lon": 4.08950563098991
  },
  {
    "nom": "Saint-Étienne-du-Rouvray",
    "departement": "76",
    "population": "PB",
    "region": "Normandie",
    "tranche": "3",
    "tranche_detaillee": "34",
    "lat": 49.3798334104293,
    "lon": 1.10826390161926
  },
  {
    "nom": "Neuilly-sur-Seine",
    "departement": "92",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.8848154260904,
    "lon": 2.26970359126556
  },
  {
    "nom": "Saint-Méen-le-Grand",
    "departement": "35",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.1897634011633,
    "lon": -2.19276789614739
  },
  {
    "nom": "Corbeil-Essonnes",
    "departement": "91",
    "population": "Agglo_30",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "28",
    "lat": 48.6139142848446,
    "lon": 2.48212117969112
  },
  {
    "nom": "Lacaune",
    "departement": "81",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.7065600125172,
    "lon": 2.69141618259205
  },
  {
    "nom": "Lillebonne",
    "departement": "76",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 49.5213873858679,
    "lon": 0.532536121326763
  },
  {
    "nom": "Dieuze",
    "departement": "57",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.8102849892754,
    "lon": 6.71754089216247
  },
  {
    "nom": "Paimpol",
    "departement": "22",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 48.7798166522641,
    "lon": -3.04883918958884
  },
  {
    "nom": "Sisteron",
    "departement": "04",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.1946127871603,
    "lon": 5.94298409575559
  },
  {
    "nom": "La Londe-les-Maures",
    "departement": "83",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.1386546156533,
    "lon": 6.2352700465239
  },
  {
    "nom": "Apt",
    "departement": "84",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 43.8759534288609,
    "lon": 5.39444631838677
  },
  {
    "nom": "Bouchain",
    "departement": "59",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 50.281356169514,
    "lon": 3.3200164818628
  },
  {
    "nom": "Peyrehorade",
    "departement": "40",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.5438456330925,
    "lon": -1.1043208429125
  },
  {
    "nom": "Neufchâtel-en-Bray",
    "departement": "76",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.7329623944546,
    "lon": 1.44216280329591
  },
  {
    "nom": "Belz",
    "departement": "56",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.6758052516765,
    "lon": -3.16872649079367
  },
  {
    "nom": "Saint-Priest",
    "departement": "69",
    "population": "PB",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 45.6945852787978,
    "lon": 4.93559359581989
  },
  {
    "nom": "Nyons",
    "departement": "26",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.3619552697277,
    "lon": 5.14007125018163
  },
  {
    "nom": "Fumay",
    "departement": "08",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.9942576225698,
    "lon": 4.70617849291678
  },
  {
    "nom": "Péronne",
    "departement": "80",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 49.9300122385547,
    "lon": 2.93559957857878
  },
  {
    "nom": "Saint-Pourçain-sur-Sioule",
    "departement": "03",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.3072469169879,
    "lon": 3.28899176279933
  },
  {
    "nom": "Avesnes-sur-Helpe",
    "departement": "59",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 50.122028078699,
    "lon": 3.93132964304845
  },
  {
    "nom": "Carnac",
    "departement": "56",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.5847692877374,
    "lon": -3.07781233634451
  },
  {
    "nom": "Gourdon",
    "departement": "46",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.7369177191292,
    "lon": 1.38197311485812
  },
  {
    "nom": "Eauze",
    "departement": "32",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.8614175233439,
    "lon": 0.101504597326656
  },
  {
    "nom": "Suippes",
    "departement": "51",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.1308896568301,
    "lon": 4.53214195867086
  },
  {
    "nom": "Vernon",
    "departement": "27",
    "population": "Agglo_30",
    "region": "Normandie",
    "tranche": "5",
    "tranche_detaillee": "14",
    "lat": 49.0930069413373,
    "lon": 1.4854672168356
  },
  {
    "nom": "Brioude",
    "departement": "43",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.2939915787337,
    "lon": 3.38605578418297
  },
  {
    "nom": "Castets",
    "departement": "40",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.8819900749607,
    "lon": -1.14530366920225
  },
  {
    "nom": "Bitche",
    "departement": "57",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.0503558129,
    "lon": 7.4274487346604
  },
  {
    "nom": "Maubourguet",
    "departement": "65",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.4684535658623,
    "lon": 0.0354567639888985
  },
  {
    "nom": "Le Vigan",
    "departement": "30",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.9928680194109,
    "lon": 3.60629224954048
  },
  {
    "nom": "Le Thillot",
    "departement": "88",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.8802196307677,
    "lon": 6.76314701861975
  },
  {
    "nom": "Malestroit",
    "departement": "56",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.8102044926874,
    "lon": -2.38343632983777
  },
  {
    "nom": "Roquebrune-sur-Argens",
    "departement": "83",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "2",
    "tranche_detaillee": "23",
    "lat": 43.4434383636355,
    "lon": 6.63755919189942
  },
  {
    "nom": "Le Cheylard",
    "departement": "07",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 44.9061085996968,
    "lon": 4.42324887210501
  },
  {
    "nom": "Saint-Éloy-les-Mines",
    "departement": "63",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.1613271211854,
    "lon": 2.83528498429186
  },
  {
    "nom": "Carhaix-Plouguer",
    "departement": "29",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 48.2757296598055,
    "lon": -3.57433219919776
  },
  {
    "nom": "Saint-Valery-en-Caux",
    "departement": "76",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.8686948193602,
    "lon": 0.712004057140457
  },
  {
    "nom": "Jonzac",
    "departement": "17",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.4458128195101,
    "lon": -0.431204368978067
  },
  {
    "nom": "Caluire-et-Cuire",
    "departement": "69",
    "population": "PB",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 45.7968260214903,
    "lon": 4.84220392639145
  },
  {
    "nom": "Privas",
    "departement": "07",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 44.7352065000282,
    "lon": 4.59913500461201
  },
  {
    "nom": "Casteljaloux",
    "departement": "47",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 44.3136497692557,
    "lon": 0.088264426308554
  },
  {
    "nom": "Saint-Fulgent",
    "departement": "85",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.8506895719833,
    "lon": -1.17671064396183
  },
  {
    "nom": "Rumilly",
    "departement": "74",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "3",
    "tranche_detaillee": "11",
    "lat": 45.8671477178588,
    "lon": 5.94259678169985
  },
  {
    "nom": "Poissy",
    "departement": "78",
    "population": "Agglo_30",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "28",
    "lat": 48.927349126569,
    "lon": 2.042687547464
  },
  {
    "nom": "Vervins",
    "departement": "02",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.8341924048062,
    "lon": 3.90709838713651
  },
  {
    "nom": "Guingamp",
    "departement": "22",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 48.561249304091,
    "lon": -3.14811613004262
  },
  {
    "nom": "Dompierre-sur-Besbre",
    "departement": "03",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.5198636535091,
    "lon": 3.67918744128109
  },
  {
    "nom": "Montbard",
    "departement": "21",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.6242685570594,
    "lon": 4.33747826241679
  },
  {
    "nom": "Pineuilh",
    "departement": "33",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.8295598918054,
    "lon": 0.227287567249852
  },
  {
    "nom": "Condom",
    "departement": "32",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.9563203268477,
    "lon": 0.374351742951562
  },
  {
    "nom": "Bar-sur-Aube",
    "departement": "10",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 48.233328605178,
    "lon": 4.70576018750799
  },
  {
    "nom": "Ambert",
    "departement": "63",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.5490806769169,
    "lon": 3.74320137030679
  },
  {
    "nom": "Saint-Jean-Pied-de-Port",
    "departement": "64",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.163282870263,
    "lon": -1.23809450270469
  },
  {
    "nom": "Loches",
    "departement": "37",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.1280868930286,
    "lon": 0.997521010413274
  },
  {
    "nom": "Sainte-Sigolène",
    "departement": "43",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.2412585090252,
    "lon": 4.23536453760601
  },
  {
    "nom": "Castelnaudary",
    "departement": "11",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 43.3173081404668,
    "lon": 1.95307042398814
  },
  {
    "nom": "Villedieu-les-Poêles-Rouffigny",
    "departement": "50",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.8380650447219,
    "lon": -1.22191948128643
  },
  {
    "nom": "Saint-Étienne-de-Saint-Geoirs",
    "departement": "38",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.3398996522911,
    "lon": 5.34409216803078
  },
  {
    "nom": "Cavalaire-sur-Mer",
    "departement": "83",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.1734579525469,
    "lon": 6.53158393569446
  },
  {
    "nom": "Joinville",
    "departement": "52",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.4434925097807,
    "lon": 5.13775545050339
  },
  {
    "nom": "Saint-Vincent-de-Tyrosse",
    "departement": "40",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.6609506854477,
    "lon": -1.30441765478146
  },
  {
    "nom": "Saint-Chély-d'Apcher",
    "departement": "48",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.8017014684403,
    "lon": 3.2753719291677
  },
  {
    "nom": "Breteuil",
    "departement": "60",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.6339642852075,
    "lon": 2.29567883880467
  },
  {
    "nom": "Venarey-les-Laumes",
    "departement": "21",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.5425717700218,
    "lon": 4.44796230852402
  },
  {
    "nom": "Semur-en-Auxois",
    "departement": "21",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.4902090503406,
    "lon": 4.33248062957442
  },
  {
    "nom": "Tournon-sur-Rhône",
    "departement": "07",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.068027507519,
    "lon": 4.83220808191566
  },
  {
    "nom": "Landerneau",
    "departement": "29",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "3",
    "tranche_detaillee": "14",
    "lat": 48.4507654545069,
    "lon": -4.24853946733345
  },
  {
    "nom": "Modane",
    "departement": "73",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.2014595183871,
    "lon": 6.67291904723022
  },
  {
    "nom": "Bazas",
    "departement": "33",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.4310615218531,
    "lon": -0.211333478174021
  },
  {
    "nom": "Luxeuil-les-Bains",
    "departement": "70",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 47.8167177520475,
    "lon": 6.3810964076825
  },
  {
    "nom": "Tartas",
    "departement": "40",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.8321428520805,
    "lon": -0.809411876378656
  },
  {
    "nom": "Morcenx-la-Nouvelle",
    "departement": "40",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 44.0335250534849,
    "lon": -0.91132404220408
  },
  {
    "nom": "Guise",
    "departement": "02",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 49.8978747820407,
    "lon": 3.6253465073924
  },
  {
    "nom": "Salins-les-Bains",
    "departement": "39",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.9394067087695,
    "lon": 5.87711265635024
  },
  {
    "nom": "Gourin",
    "departement": "56",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.1400190060265,
    "lon": -3.60603725537206
  },
  {
    "nom": "Morteau",
    "departement": "25",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 47.0569262727053,
    "lon": 6.60407157166573
  },
  {
    "nom": "Lectoure",
    "departement": "32",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.9336072169299,
    "lon": 0.623676146154087
  },
  {
    "nom": "Laragne-Montéglin",
    "departement": "05",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 44.3151711215271,
    "lon": 5.82168848491646
  },
  {
    "nom": "La Loupe",
    "departement": "28",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.4713664069171,
    "lon": 1.01437453896375
  },
  {
    "nom": "Bellac",
    "departement": "87",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.1214786337036,
    "lon": 1.04663593030168
  },
  {
    "nom": "Pantin",
    "departement": "93",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.896924471415,
    "lon": 2.40122281727691
  },
  {
    "nom": "Maîche",
    "departement": "25",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.2523285460607,
    "lon": 6.80158477208746
  },
  {
    "nom": "Saint-Loup-sur-Semouse",
    "departement": "70",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.8849618559594,
    "lon": 6.27342717308556
  },
  {
    "nom": "Givet",
    "departement": "08",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 50.136430991997,
    "lon": 4.82449482975289
  },
  {
    "nom": "Briançon",
    "departement": "05",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 44.898232337822,
    "lon": 6.64355563788228
  },
  {
    "nom": "Saint-Mihiel",
    "departement": "55",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.8884676519647,
    "lon": 5.5415854559232
  },
  {
    "nom": "Gannat",
    "departement": "03",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.1002076266499,
    "lon": 3.19932056696225
  },
  {
    "nom": "Argelès-Gazost",
    "departement": "65",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.0052751480048,
    "lon": -0.101027381769063
  },
  {
    "nom": "Decize",
    "departement": "58",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.8283756068148,
    "lon": 3.4613455331923
  },
  {
    "nom": "Riom",
    "departement": "63",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "3",
    "tranche_detaillee": "11",
    "lat": 45.8939808866571,
    "lon": 3.11507050793043
  },
  {
    "nom": "Bayeux",
    "departement": "14",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 49.2762757161046,
    "lon": -0.702542904344237
  },
  {
    "nom": "Sarrians",
    "departement": "84",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 44.0830878658845,
    "lon": 4.97193079983797
  },
  {
    "nom": "Farébersviller",
    "departement": "57",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.1190183324928,
    "lon": 6.87481776822358
  },
  {
    "nom": "Fruges",
    "departement": "62",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 50.51293687209,
    "lon": 2.13398195651276
  },
  {
    "nom": "Propriano",
    "departement": "2A",
    "population": "Agglo_15",
    "region": "Corse",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 41.6759739971456,
    "lon": 8.90352846613581
  },
  {
    "nom": "Bagnères-de-Bigorre",
    "departement": "65",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.0680792806939,
    "lon": 0.15057357783803
  },
  {
    "nom": "Concarneau",
    "departement": "29",
    "population": "Agglo_30",
    "region": "Bretagne",
    "tranche": "3",
    "tranche_detaillee": "14",
    "lat": 47.870918836721,
    "lon": -3.91945378593269
  },
  {
    "nom": "Issoudun",
    "departement": "36",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 46.947703811191,
    "lon": 1.98867016747822
  },
  {
    "nom": "Hagetmau",
    "departement": "40",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.6571710784595,
    "lon": -0.591095573993449
  },
  {
    "nom": "L'Isle-sur-la-Sorgue",
    "departement": "84",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 43.9195323042891,
    "lon": 5.0506597442816
  },
  {
    "nom": "Évry-Courcouronnes",
    "departement": "91",
    "population": "Agglo_30",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "28",
    "lat": 48.6237926396741,
    "lon": 2.42950498963154
  },
  {
    "nom": "Tournus",
    "departement": "71",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.5616785251407,
    "lon": 4.91202699185692
  },
  {
    "nom": "Montmorillon",
    "departement": "86",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.4248948714714,
    "lon": 0.867956515785927
  },
  {
    "nom": "Espalion",
    "departement": "12",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 44.5205255594584,
    "lon": 2.7613751849922
  },
  {
    "nom": "Mortagne-au-Perche",
    "departement": "61",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 48.519977479315,
    "lon": 0.545556971132787
  },
  {
    "nom": "Annemasse",
    "departement": "74",
    "population": "Agglo_150",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "4",
    "tranche_detaillee": "33",
    "lat": 46.193272650751,
    "lon": 6.23414106977117
  },
  {
    "nom": "Crest",
    "departement": "26",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.728368226986,
    "lon": 5.02403137739683
  },
  {
    "nom": "Châteaulin",
    "departement": "29",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 48.1954613203664,
    "lon": -4.09422094313798
  },
  {
    "nom": "Fessenheim",
    "departement": "68",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.9144642962276,
    "lon": 7.53780373107203
  },
  {
    "nom": "Revin",
    "departement": "08",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.9421077096572,
    "lon": 4.63734704121006
  },
  {
    "nom": "Belleville-en-Beaujolais",
    "departement": "69",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.109503031144,
    "lon": 4.74538213024003
  },
  {
    "nom": "Pont-à-Mousson",
    "departement": "54",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 48.9031348789636,
    "lon": 6.05480183587844
  },
  {
    "nom": "Chaulnes",
    "departement": "80",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.8186514478926,
    "lon": 2.79879405347722
  },
  {
    "nom": "Saint-Rémy-de-Provence",
    "departement": "13",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.7887054505584,
    "lon": 4.83154839465918
  },
  {
    "nom": "Morzine",
    "departement": "74",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.179192370473,
    "lon": 6.70888013007265
  },
  {
    "nom": "Villaines-la-Juhel",
    "departement": "53",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.3449506448744,
    "lon": -0.280918043969523
  },
  {
    "nom": "Sully-sur-Loire",
    "departement": "45",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.7659957929866,
    "lon": 2.37563088885228
  },
  {
    "nom": "Louhans-Châteaurenaud",
    "departement": "71",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.6283042410681,
    "lon": 5.22336474899662
  },
  {
    "nom": "Saint-Geours-de-Maremne",
    "departement": "40",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.6878141447379,
    "lon": -1.22859621093021
  },
  {
    "nom": "Bagnères-de-Luchon",
    "departement": "31",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 42.7891316739146,
    "lon": 0.59260448641073
  },
  {
    "nom": "Cosne-Cours-sur-Loire",
    "departement": "58",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 47.4103029402259,
    "lon": 2.92484747147864
  },
  {
    "nom": "Voiron",
    "departement": "38",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "4",
    "tranche_detaillee": "14",
    "lat": 45.3626995391753,
    "lon": 5.59146231573284
  },
  {
    "nom": "Saint-Marcellin",
    "departement": "38",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 45.1541419723184,
    "lon": 5.32001865823533
  },
  {
    "nom": "Hennebont",
    "departement": "56",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "3",
    "tranche_detaillee": "12",
    "lat": 47.8060193507683,
    "lon": -3.27517046713529
  },
  {
    "nom": "Saint-Julien-en-Genevois",
    "departement": "74",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "4",
    "tranche_detaillee": "14",
    "lat": 46.1444932971069,
    "lon": 6.08121080672551
  },
  {
    "nom": "Le Mené",
    "departement": "22",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.2953508472479,
    "lon": -2.52213412524628
  },
  {
    "nom": "Prades",
    "departement": "66",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 42.6168452534265,
    "lon": 2.4207190967061
  },
  {
    "nom": "Pézenas",
    "departement": "34",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.4595913394708,
    "lon": 3.42088212235002
  },
  {
    "nom": "Saint-Julien-du-Sault",
    "departement": "89",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.0311321713117,
    "lon": 3.2961806087757
  },
  {
    "nom": "Sillé-le-Guillaume",
    "departement": "72",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.1831880914934,
    "lon": -0.127583638671388
  },
  {
    "nom": "Decazeville",
    "departement": "12",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.5564006274491,
    "lon": 2.2573713141416
  },
  {
    "nom": "La Réole",
    "departement": "33",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.5810042590816,
    "lon": -0.0414005151545023
  },
  {
    "nom": "Morhange",
    "departement": "57",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.9252271762261,
    "lon": 6.64572708165979
  },
  {
    "nom": "Chamonix-Mont-Blanc",
    "departement": "74",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.9237211149619,
    "lon": 6.86927122218545
  },
  {
    "nom": "Foix",
    "departement": "09",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 42.9640567939887,
    "lon": 1.60536687340274
  },
  {
    "nom": "Bouzonville",
    "departement": "57",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.2901582918113,
    "lon": 6.53582571715621
  },
  {
    "nom": "Lapalisse",
    "departement": "03",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.250206458932,
    "lon": 3.63928813246347
  },
  {
    "nom": "Craon",
    "departement": "53",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.8487846033342,
    "lon": -0.949756249362593
  },
  {
    "nom": "Die",
    "departement": "26",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.7529927911704,
    "lon": 5.36885233763681
  },
  {
    "nom": "Mauléon-Licharre",
    "departement": "64",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.2199972619445,
    "lon": -0.889495666252581
  },
  {
    "nom": "Jarny",
    "departement": "54",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 49.1572378830999,
    "lon": 5.88243537274775
  },
  {
    "nom": "Beaumont-de-Lomagne",
    "departement": "82",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.8832166486659,
    "lon": 0.988532835295465
  },
  {
    "nom": "Forges-les-Eaux",
    "departement": "76",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.6130920114975,
    "lon": 1.54607289543487
  },
  {
    "nom": "Chauffailles",
    "departement": "71",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.2075833758474,
    "lon": 4.33787659836955
  },
  {
    "nom": "Saint-Vallier",
    "departement": "26",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.1785237338502,
    "lon": 4.8146450878471
  },
  {
    "nom": "Pleslin-Trigavou",
    "departement": "22",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.5326604415347,
    "lon": -2.05717393647061
  },
  {
    "nom": "Varennes-sur-Allier",
    "departement": "03",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.3129234206664,
    "lon": 3.40343575645471
  },
  {
    "nom": "Bort-les-Orgues",
    "departement": "19",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.4009991736546,
    "lon": 2.49541919521601
  },
  {
    "nom": "Saint-Calais",
    "departement": "72",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.9208608878622,
    "lon": 0.742708493731153
  },
  {
    "nom": "Ham",
    "departement": "80",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 49.7482640203001,
    "lon": 3.07256487819286
  },
  {
    "nom": "Domfront en Poiraie",
    "departement": "61",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.5942401941459,
    "lon": -0.65041981199403
  },
  {
    "nom": "Aire-sur-la-Lys",
    "departement": "62",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 50.6384319985647,
    "lon": 2.39605512203977
  },
  {
    "nom": "Chelles",
    "departement": "77",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.8777812508574,
    "lon": 2.59007867121647
  },
  {
    "nom": "Bollène",
    "departement": "84",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.2803893601449,
    "lon": 4.74841470895347
  },
  {
    "nom": "Tréguier",
    "departement": "22",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.7883384670969,
    "lon": -3.23150961189321
  },
  {
    "nom": "Sées",
    "departement": "61",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.6059188051188,
    "lon": 0.172071601243243
  },
  {
    "nom": "Paray-le-Monial",
    "departement": "71",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.4520058361903,
    "lon": 4.1206665807762
  },
  {
    "nom": "La Voulte-sur-Rhône",
    "departement": "07",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 44.7995513711419,
    "lon": 4.78076729522738
  },
  {
    "nom": "Gournay-en-Bray",
    "departement": "76",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 49.480072725147,
    "lon": 1.72454956900037
  },
  {
    "nom": "Tarascon-sur-Ariège",
    "departement": "09",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 42.8485161227401,
    "lon": 1.60505658216384
  },
  {
    "nom": "Tonnerre",
    "departement": "89",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.8566367873404,
    "lon": 3.97347616343859
  },
  {
    "nom": "Marvejols",
    "departement": "48",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 44.5501557979721,
    "lon": 3.28980899478967
  },
  {
    "nom": "Chauny",
    "departement": "02",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 49.6155569191595,
    "lon": 3.21947738668234
  },
  {
    "nom": "Marcq-en-Barœul",
    "departement": "59",
    "population": "PB",
    "region": "Hauts-de-France",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 50.6732495465784,
    "lon": 3.09360714181048
  },
  {
    "nom": "Delle",
    "departement": "90",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.5075733947107,
    "lon": 6.99773560492278
  },
  {
    "nom": "Salbris",
    "departement": "41",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.425019658449,
    "lon": 2.05349354762257
  },
  {
    "nom": "Lessay",
    "departement": "50",
    "population": "Agglo_15",
    "region": "Normandie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 49.2188826335325,
    "lon": -1.53217503897912
  },
  {
    "nom": "Cogolin",
    "departement": "83",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.2518127387407,
    "lon": 6.5331319310321
  },
  {
    "nom": "Capbreton",
    "departement": "40",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 43.6399438632466,
    "lon": -1.43159931028828
  },
  {
    "nom": "Thiviers",
    "departement": "24",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.4172773401618,
    "lon": 0.921977967089293
  },
  {
    "nom": "Sainte-Marie-aux-Mines",
    "departement": "68",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.2458986891681,
    "lon": 7.18235017490587
  },
  {
    "nom": "Pons",
    "departement": "17",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.5778923885582,
    "lon": -0.547676189586671
  },
  {
    "nom": "Roye",
    "departement": "80",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 49.6977566774027,
    "lon": 2.78912196221883
  },
  {
    "nom": "Vienne",
    "departement": "38",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "4",
    "tranche_detaillee": "21",
    "lat": 45.5261701799801,
    "lon": 4.87529863529479
  },
  {
    "nom": "Vittel",
    "departement": "88",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 48.2020586030304,
    "lon": 5.94277093160887
  },
  {
    "nom": "Moûtiers",
    "departement": "73",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.4851793495612,
    "lon": 6.53413372937721
  },
  {
    "nom": "Gray",
    "departement": "70",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 47.4457125986511,
    "lon": 5.59230470298146
  },
  {
    "nom": "Lodève",
    "departement": "34",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.7323553466268,
    "lon": 3.31719989889433
  },
  {
    "nom": "Saint-Chamas",
    "departement": "13",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.5504623222286,
    "lon": 5.0344809245993
  },
  {
    "nom": "Merville",
    "departement": "59",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 50.6424494304426,
    "lon": 2.63860470771241
  },
  {
    "nom": "Gorron",
    "departement": "53",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.4117237837612,
    "lon": -0.81303475181526
  },
  {
    "nom": "Saint-Pol-sur-Ternoise",
    "departement": "62",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 50.3811612493058,
    "lon": 2.33637091783107
  },
  {
    "nom": "Miramas",
    "departement": "13",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 43.5805205117356,
    "lon": 5.00118107238581
  },
  {
    "nom": "La Guerche-de-Bretagne",
    "departement": "35",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.9422264272931,
    "lon": -1.22938916700156
  },
  {
    "nom": "Ploërmel",
    "departement": "56",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 47.9292019323087,
    "lon": -2.39675019873764
  },
  {
    "nom": "Clamecy",
    "departement": "58",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.4595389907863,
    "lon": 3.51891764900825
  },
  {
    "nom": "Bapaume",
    "departement": "62",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 50.1039807002991,
    "lon": 2.84963696108598
  },
  {
    "nom": "Rostrenen",
    "departement": "22",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 48.2366592039693,
    "lon": -3.32146122517728
  },
  {
    "nom": "Gérardmer",
    "departement": "88",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 48.0701322907849,
    "lon": 6.87735478843317
  },
  {
    "nom": "Feurs",
    "departement": "42",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 45.7441495935683,
    "lon": 4.22138784096888
  },
  {
    "nom": "Valence",
    "departement": "82",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.1071782542472,
    "lon": 0.889075976670943
  },
  {
    "nom": "Gramat",
    "departement": "46",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 44.77924866167,
    "lon": 1.72348315937728
  },
  {
    "nom": "Dreux",
    "departement": "28",
    "population": "Agglo_30",
    "region": "Centre-Val de Loire",
    "tranche": "5",
    "tranche_detaillee": "14",
    "lat": 48.7360139864061,
    "lon": 1.37091069398029
  },
  {
    "nom": "Colomiers",
    "departement": "31",
    "population": "PB",
    "region": "Occitanie",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 43.6108715979546,
    "lon": 1.33475412350857
  },
  {
    "nom": "Bonneval",
    "departement": "28",
    "population": "Agglo_15",
    "region": "Centre-Val de Loire",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.18151533269,
    "lon": 1.38540511642789
  },
  {
    "nom": "Moissac",
    "departement": "82",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.1047887949166,
    "lon": 1.08515075546019
  },
  {
    "nom": "Saint-Girons",
    "departement": "09",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 42.9829352721712,
    "lon": 1.14602035781104
  },
  {
    "nom": "Nérac",
    "departement": "47",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.1356327840154,
    "lon": 0.339059179434705
  },
  {
    "nom": "Denain",
    "departement": "59",
    "population": "Agglo_30",
    "region": "Hauts-de-France",
    "tranche": "3",
    "tranche_detaillee": "11",
    "lat": 50.3265262232917,
    "lon": 3.3944622212268
  },
  {
    "nom": "Barcelonnette",
    "departement": "04",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 44.3863291164106,
    "lon": 6.65034877251719
  },
  {
    "nom": "Vaison-la-Romaine",
    "departement": "84",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.241570221371,
    "lon": 5.07414354766495
  },
  {
    "nom": "Langeac",
    "departement": "43",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.0984448082806,
    "lon": 3.49429830570056
  },
  {
    "nom": "Trappes",
    "departement": "78",
    "population": "Agglo_30",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "28",
    "lat": 48.7760315116646,
    "lon": 1.99937713152603
  },
  {
    "nom": "Lavelanet",
    "departement": "09",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 42.9376949038299,
    "lon": 1.85173903175921
  },
  {
    "nom": "Saint-Martin-d'Hères",
    "departement": "38",
    "population": "PB",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "4",
    "tranche_detaillee": "41",
    "lat": 45.1837406521301,
    "lon": 5.75518228197752
  },
  {
    "nom": "Château-Arnoux-Saint-Auban",
    "departement": "04",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 44.0933441481903,
    "lon": 6.00912990378234
  },
  {
    "nom": "Muret",
    "departement": "31",
    "population": "Agglo_30",
    "region": "Occitanie",
    "tranche": "4",
    "tranche_detaillee": "11",
    "lat": 43.4615004877101,
    "lon": 1.33065994661667
  },
  {
    "nom": "Saint-Didier-sur-Chalaronne",
    "departement": "01",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 46.1779754581539,
    "lon": 4.81694913029718
  },
  {
    "nom": "Le Luc",
    "departement": "83",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 43.3944980938625,
    "lon": 6.31325483407779
  },
  {
    "nom": "Amnéville",
    "departement": "57",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 49.2607214007906,
    "lon": 6.14190328060997
  },
  {
    "nom": "Beaurepaire",
    "departement": "38",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 45.3384937224886,
    "lon": 5.05191197149102
  },
  {
    "nom": "Saint-Tropez",
    "departement": "83",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.2732845680614,
    "lon": 6.63980075091573
  },
  {
    "nom": "Luçon",
    "departement": "85",
    "population": "Agglo_15",
    "region": "Pays de la Loire",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 46.4554764774289,
    "lon": -1.17020559883633
  },
  {
    "nom": "Nogaro",
    "departement": "32",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.7579957714581,
    "lon": -0.0344804953916263
  },
  {
    "nom": "Le Pont-de-Beauvoisin",
    "departement": "38",
    "population": "Agglo_15",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 45.5348857958216,
    "lon": 5.6708681361689
  },
  {
    "nom": "Castelsarrasin",
    "departement": "82",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 44.0397703470996,
    "lon": 1.10713046768734
  },
  {
    "nom": "Somain",
    "departement": "59",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 50.3591941866344,
    "lon": 3.28121862066525
  },
  {
    "nom": "Bourgoin-Jallieu",
    "departement": "38",
    "population": "Agglo_30",
    "region": "Auvergne-Rhône-Alpes",
    "tranche": "4",
    "tranche_detaillee": "21",
    "lat": 45.5937913904713,
    "lon": 5.27662081363252
  },
  {
    "nom": "Tergnier",
    "departement": "02",
    "population": "Agglo_15",
    "region": "Hauts-de-France",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 49.6561534288237,
    "lon": 3.29166803963917
  },
  {
    "nom": "Nogent-sur-Seine",
    "departement": "10",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 48.4925015751432,
    "lon": 3.49812213273767
  },
  {
    "nom": "Baud",
    "departement": "56",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.8741049316706,
    "lon": -3.02132132132061
  },
  {
    "nom": "Bédarieux",
    "departement": "34",
    "population": "Agglo_15",
    "region": "Occitanie",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 43.6153824588161,
    "lon": 3.16000635681043
  },
  {
    "nom": "Locminé",
    "departement": "56",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.8890087280591,
    "lon": -2.83558498422063
  },
  {
    "nom": "Auray",
    "departement": "56",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 47.6664690768009,
    "lon": -2.98355556172446
  },
  {
    "nom": "Bruyères",
    "departement": "88",
    "population": "Agglo_15",
    "region": "Grand Est",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 48.2112152431594,
    "lon": 6.7194883849433
  },
  {
    "nom": "Saint-Maixent-l'École",
    "departement": "79",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 46.4134125738607,
    "lon": -0.203276621392529
  },
  {
    "nom": "Migennes",
    "departement": "89",
    "population": "Agglo_15",
    "region": "Bourgogne-Franche-Comté",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.9651542802146,
    "lon": 3.52227256864757
  },
  {
    "nom": "Quiberon",
    "departement": "56",
    "population": "Agglo_15",
    "region": "Bretagne",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 47.4818319901136,
    "lon": -3.12096470482507
  },
  {
    "nom": "Bobigny",
    "departement": "93",
    "population": "PB",
    "region": "Île-de-France",
    "tranche": "5",
    "tranche_detaillee": "50",
    "lat": 48.9061091011149,
    "lon": 2.44510228063615
  },
  {
    "nom": "La Ciotat",
    "departement": "13",
    "population": "Agglo_30",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "4",
    "tranche_detaillee": "21",
    "lat": 43.1735842983836,
    "lon": 5.60515076763646
  },
  {
    "nom": "Saint-Martin-de-Crau",
    "departement": "13",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "12",
    "lat": 43.6387102199249,
    "lon": 4.81203110976273
  },
  {
    "nom": "Orthez",
    "departement": "64",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 43.4876040181756,
    "lon": -0.774115469620832
  },
  {
    "nom": "Port-Saint-Louis-du-Rhône",
    "departement": "13",
    "population": "Agglo_15",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.3879068640034,
    "lon": 4.80320969614264
  },
  {
    "nom": "Istres",
    "departement": "13",
    "population": "PB",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 43.516996758645,
    "lon": 4.9897970539517
  },
  {
    "nom": "Porto-Vecchio",
    "departement": "2A",
    "population": "Agglo_15",
    "region": "Corse",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 41.5914254848815,
    "lon": 9.27880703242501
  },
  {
    "nom": "Oloron-Sainte-Marie",
    "departement": "64",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "13",
    "lat": 43.1943524976114,
    "lon": -0.60519052434068
  },
  {
    "nom": "Fos-sur-Mer",
    "departement": "13",
    "population": "PB",
    "region": "Provence-Alpes-Côte d'Azur",
    "tranche": "4",
    "tranche_detaillee": "42",
    "lat": 43.4545520197463,
    "lon": 4.94347043044163
  },
  {
    "nom": "Mourenx",
    "departement": "64",
    "population": "Agglo_15",
    "region": "Nouvelle Aquitaine",
    "tranche": "1",
    "tranche_detaillee": "11",
    "lat": 43.3705081998706,
    "lon": -0.629650991466945
  }
];