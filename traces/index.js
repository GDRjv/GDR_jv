// Objets des géo-repères, fabriqués depuis les couches QGIS (voir fabriquer_traces.py)
// n = numéro du fichier de tracé précis (traces/eau-12.js), km = longueur, ch = nombre de chaussées, c = position
const OBJETS = {
"eau": {
"Rigole d'Hilvern": {
"n": 0,
"km": 63
},
"Ruisseau de Marcenay": {
"n": 1,
"km": 53
},
"Ruisseau l'Aroffe": {
"n": 2,
"km": 51
},
"Ruisseau le Rupt de Mad": {
"n": 3,
"km": 55
},
"l'Aa": {
"n": 4,
"km": 58
},
"l'Abloux": {
"n": 5,
"km": 53
},
"l'Acolin": {
"n": 6,
"km": 67
},
"l'Adour": {
"n": 7,
"km": 322
},
"l'Aff": {
"n": 8,
"km": 69
},
"l'Agly": {
"n": 9,
"km": 79
},
"l'Agout": {
"n": 10,
"km": 196
},
"l'Ailette": {
"n": 11,
"km": 61
},
"l'Ain": {
"n": 12,
"km": 193
},
"l'Aire": {
"n": 13,
"km": 146
},
"l'Aisne": {
"n": 14,
"km": 382
},
"l'Aix": {
"n": 15,
"km": 53
},
"l'Alagnon": {
"n": 16,
"km": 89
},
"l'Albarine": {
"n": 17,
"km": 60
},
"l'Allan": {
"n": 18,
"km": 59
},
"l'Allier": {
"n": 19,
"km": 420
},
"l'Alène": {
"n": 20,
"km": 59
},
"l'Ance": {
"n": 21,
"km": 80
},
"l'Andelle": {
"n": 22,
"km": 69
},
"l'Anglin": {
"n": 23,
"km": 93
},
"l'Aran": {
"n": 24,
"km": 50
},
"l'Arc (fleuve)": {
"n": 25,
"km": 85
},
"l'Arc (rivière)": {
"n": 26,
"km": 128
},
"l'Arconce": {
"n": 27,
"km": 103
},
"l'Ardèche": {
"n": 28,
"km": 126
},
"l'Argens": {
"n": 29,
"km": 118
},
"l'Argenton": {
"n": 30,
"km": 74
},
"l'Arguenon": {
"n": 31,
"km": 57
},
"l'Arize": {
"n": 32,
"km": 86
},
"l'Ariège": {
"n": 33,
"km": 164
},
"l'Armance": {
"n": 34,
"km": 51
},
"l'Armançon": {
"n": 35,
"km": 225
},
"l'Arn": {
"n": 36,
"km": 58
},
"l'Arnon": {
"n": 37,
"km": 51
},
"l'Aron": {
"n": 38,
"km": 104
},
"l'Arques": {
"n": 39,
"km": 72
},
"l'Arrats": {
"n": 40,
"km": 164
},
"l'Arros": {
"n": 41,
"km": 133
},
"l'Arroux": {
"n": 42,
"km": 131
},
"l'Artuby": {
"n": 43,
"km": 55
},
"l'Arve": {
"n": 44,
"km": 109
},
"l'Arz": {
"n": 45,
"km": 70
},
"l'Asse": {
"n": 46,
"km": 78
},
"l'Aube": {
"n": 47,
"km": 277
},
"l'Aubetin": {
"n": 48,
"km": 63
},
"l'Aude": {
"n": 49,
"km": 227
},
"l'Aujon": {
"n": 50,
"km": 75
},
"l'Aulne": {
"n": 51,
"km": 146
},
"l'Aumance": {
"n": 52,
"km": 58
},
"l'Auray": {
"n": 53,
"km": 57
},
"l'Aure": {
"n": 54,
"km": 90
},
"l'Auron": {
"n": 55,
"km": 78
},
"l'Auroue": {
"n": 56,
"km": 62
},
"l'Authie": {
"n": 57,
"km": 110
},
"l'Authion": {
"n": 58,
"km": 101
},
"l'Autize": {
"n": 59,
"km": 69
},
"l'Auvignon": {
"n": 60,
"km": 56
},
"l'Auvézère": {
"n": 61,
"km": 115
},
"l'Auxance": {
"n": 62,
"km": 64
},
"l'Auzoue": {
"n": 63,
"km": 77
},
"l'Avance": {
"n": 64,
"km": 57
},
"l'Aveyron": {
"n": 65,
"km": 293
},
"l'Avre (affluent de l'Eure)": {
"n": 66,
"km": 95
},
"l'Avre (affluent de la Somme)": {
"n": 67,
"km": 69
},
"l'Azergues": {
"n": 68,
"km": 63
},
"l'Eaulne": {
"n": 69,
"km": 51
},
"l'Echez": {
"n": 70,
"km": 65
},
"l'Ellé": {
"n": 71,
"km": 62
},
"l'Epte": {
"n": 72,
"km": 124
},
"l'Erdre": {
"n": 73,
"km": 99
},
"l'Ernée": {
"n": 74,
"km": 69
},
"l'Erve": {
"n": 75,
"km": 75
},
"l'Escaut": {
"n": 76,
"km": 97
},
"l'Essonne": {
"n": 77,
"km": 122
},
"l'Estampon": {
"n": 78,
"km": 52
},
"l'Esteron": {
"n": 79,
"km": 68
},
"l'Eure": {
"n": 80,
"km": 281
},
"l'Eygues": {
"n": 81,
"km": 117
},
"l'Eyrieux": {
"n": 82,
"km": 84
},
"l'Helpe Majeure": {
"n": 83,
"km": 72
},
"l'Helpe Mineure": {
"n": 84,
"km": 53
},
"l'Hers": {
"n": 85,
"km": 136
},
"l'Hers Mort": {
"n": 86,
"km": 90
},
"l'Huisne": {
"n": 87,
"km": 171
},
"l'Hérault": {
"n": 88,
"km": 148
},
"l'Ill": {
"n": 89,
"km": 220
},
"l'Indre": {
"n": 90,
"km": 280
},
"l'Indrois": {
"n": 91,
"km": 64
},
"l'Isac": {
"n": 92,
"km": 69
},
"l'Isle": {
"n": 93,
"km": 260
},
"l'Isère": {
"n": 94,
"km": 289
},
"l'Iton": {
"n": 95,
"km": 161
},
"l'Odet": {
"n": 96,
"km": 65
},
"l'Odon": {
"n": 97,
"km": 52
},
"l'Ognon (affluent de la Saône)": {
"n": 98,
"km": 218
},
"l'Ognon (affluent du lac de Grand-Lieu)": {
"n": 99,
"km": 51
},
"l'Oise": {
"n": 100,
"km": 385
},
"l'Orb": {
"n": 101,
"km": 136
},
"l'Orbieu": {
"n": 102,
"km": 85
},
"l'Orge": {
"n": 103,
"km": 58
},
"l'Ornain": {
"n": 104,
"km": 118
},
"l'Orne (fleuve)": {
"n": 105,
"km": 185
},
"l'Orne (rivière)": {
"n": 106,
"km": 87
},
"l'Orne Saosnoise": {
"n": 107,
"km": 54
},
"l'Osse": {
"n": 108,
"km": 122
},
"l'Othain": {
"n": 109,
"km": 67
},
"l'Ouanne": {
"n": 110,
"km": 108
},
"l'Ouche": {
"n": 111,
"km": 100
},
"l'Oudon": {
"n": 112,
"km": 105
},
"l'Oudrache": {
"n": 113,
"km": 52
},
"l'Ource": {
"n": 114,
"km": 112
},
"l'Ourcq": {
"n": 115,
"km": 95
},
"l'Oust": {
"n": 116,
"km": 147
},
"l'Ouvèze": {
"n": 117,
"km": 96
},
"l'Ubaye": {
"n": 118,
"km": 84
},
"l'Yerre": {
"n": 119,
"km": 50
},
"l'Yerres": {
"n": 120,
"km": 106
},
"l'Yon": {
"n": 121,
"km": 58
},
"l'Yonne": {
"n": 122,
"km": 317
},
"l'Yser": {
"n": 123,
"km": 72
},
"l'Yvel": {
"n": 124,
"km": 61
},
"l'Yèvre": {
"n": 125,
"km": 82
},
"l'Èvre": {
"n": 126,
"km": 96
},
"l'Élorn": {
"n": 127,
"km": 58
},
"l'Ével": {
"n": 128,
"km": 53
},
"la Bar": {
"n": 129,
"km": 64
},
"la Barguelonne": {
"n": 130,
"km": 62
},
"la Barse": {
"n": 131,
"km": 52
},
"la Baïse": {
"n": 132,
"km": 192
},
"la Benaize": {
"n": 133,
"km": 81
},
"la Berre": {
"n": 134,
"km": 53
},
"la Besbre": {
"n": 135,
"km": 113
},
"la Bidouze": {
"n": 136,
"km": 83
},
"la Bienne": {
"n": 137,
"km": 65
},
"la Blaise (affluent de l'Eure)": {
"n": 138,
"km": 51
},
"la Blaise (affluent de la Marne)": {
"n": 139,
"km": 102
},
"la Bléone": {
"n": 140,
"km": 70
},
"la Bouble": {
"n": 141,
"km": 68
},
"la Boulogne": {
"n": 142,
"km": 88
},
"la Bourbince": {
"n": 143,
"km": 89
},
"la Bourbre": {
"n": 144,
"km": 73
},
"la Boutonne": {
"n": 145,
"km": 100
},
"la Bouzanne": {
"n": 146,
"km": 88
},
"la Brame": {
"n": 147,
"km": 64
},
"la Braye": {
"n": 148,
"km": 76
},
"la Brenne (affluent de l'Armançon)": {
"n": 149,
"km": 83
},
"la Brenne (affluent de la Cisse)": {
"n": 150,
"km": 55
},
"la Brenne (affluent de la Seille)": {
"n": 151,
"km": 55
},
"la Bresle": {
"n": 152,
"km": 87
},
"la Briance": {
"n": 153,
"km": 60
},
"la Bruche": {
"n": 154,
"km": 78
},
"la Canche": {
"n": 155,
"km": 101
},
"la Canne": {
"n": 156,
"km": 52
},
"la Cesse": {
"n": 157,
"km": 54
},
"la Chalaronne": {
"n": 158,
"km": 54
},
"la Charente": {
"n": 159,
"km": 383
},
"la Charentonne": {
"n": 160,
"km": 73
},
"la Chiers": {
"n": 161,
"km": 130
},
"la Chère": {
"n": 162,
"km": 67
},
"la Chée": {
"n": 163,
"km": 75
},
"la Cisse": {
"n": 164,
"km": 88
},
"la Claie": {
"n": 165,
"km": 64
},
"la Claise": {
"n": 166,
"km": 87
},
"la Clouère": {
"n": 167,
"km": 79
},
"la Coise": {
"n": 168,
"km": 53
},
"la Colagne": {
"n": 169,
"km": 60
},
"la Colmont": {
"n": 170,
"km": 55
},
"la Corrèze": {
"n": 171,
"km": 97
},
"la Creuse": {
"n": 172,
"km": 264
},
"la Cure": {
"n": 173,
"km": 121
},
"la Cère": {
"n": 174,
"km": 122
},
"la Cèze": {
"n": 175,
"km": 129
},
"la Côle": {
"n": 176,
"km": 53
},
"la Dheune": {
"n": 177,
"km": 77
},
"la Dive": {
"n": 178,
"km": 73
},
"la Dives": {
"n": 179,
"km": 114
},
"la Diège": {
"n": 180,
"km": 58
},
"la Dordogne": {
"n": 181,
"km": 485
},
"la Dore": {
"n": 182,
"km": 145
},
"la Dourbie": {
"n": 183,
"km": 74
},
"la Douve": {
"n": 184,
"km": 83
},
"la Douze": {
"n": 185,
"km": 130
},
"la Dranse": {
"n": 186,
"km": 51
},
"la Dronne": {
"n": 187,
"km": 203
},
"la Drôme (affluent de l'Aure)": {
"n": 188,
"km": 67
},
"la Drôme (affluent du Rhône)": {
"n": 189,
"km": 113
},
"la Durance": {
"n": 190,
"km": 325
},
"la Galaure": {
"n": 191,
"km": 60
},
"la Garonne": {
"n": 192,
"km": 528
},
"la Gartempe": {
"n": 193,
"km": 208
},
"la Gesse": {
"n": 194,
"km": 54
},
"la Gimone": {
"n": 195,
"km": 135
},
"la Grande Leyre": {
"n": 196,
"km": 118
},
"la Grosne": {
"n": 197,
"km": 87
},
"la Gélise": {
"n": 198,
"km": 94
},
"la Jouanne": {
"n": 199,
"km": 59
},
"la Juine": {
"n": 200,
"km": 58
},
"la Lanterne": {
"n": 201,
"km": 66
},
"la Largue": {
"n": 202,
"km": 54
},
"la Lidoire": {
"n": 203,
"km": 52
},
"la Lizonne": {
"n": 204,
"km": 62
},
"la Loire": {
"n": 205,
"km": 1013
},
"la Loue (affluent de l'Isle)": {
"n": 206,
"km": 52
},
"la Loue (affluent du Doubs)": {
"n": 207,
"km": 123
},
"la Louge": {
"n": 208,
"km": 103
},
"la Luzège": {
"n": 209,
"km": 66
},
"la Lys": {
"n": 210,
"km": 135
},
"la Lède": {
"n": 211,
"km": 55
},
"la Lèze": {
"n": 212,
"km": 73
},
"la Maine": {
"n": 213,
"km": 70
},
"la Marne": {
"n": 214,
"km": 538
},
"la Maronne": {
"n": 215,
"km": 92
},
"la Maulde": {
"n": 216,
"km": 70
},
"la Mayenne": {
"n": 217,
"km": 205
},
"la Meurthe": {
"n": 218,
"km": 163
},
"la Meuse": {
"n": 219,
"km": 493
},
"la Midouze": {
"n": 220,
"km": 155
},
"la Moder": {
"n": 221,
"km": 83
},
"la Moine": {
"n": 222,
"km": 71
},
"la Morge": {
"n": 223,
"km": 73
},
"la Mortagne": {
"n": 224,
"km": 76
},
"la Moselle": {
"n": 225,
"km": 315
},
"la Nesque": {
"n": 226,
"km": 53
},
"la Neste": {
"n": 227,
"km": 74
},
"la Nied": {
"n": 228,
"km": 98
},
"la Nied Allemande": {
"n": 229,
"km": 58
},
"la Nive": {
"n": 230,
"km": 80
},
"la Nièvre": {
"n": 231,
"km": 52
},
"la Petite Baïse": {
"n": 232,
"km": 77
},
"la Petite Creuse": {
"n": 233,
"km": 97
},
"la Petite Leyre": {
"n": 234,
"km": 52
},
"la Petite Sauldre": {
"n": 235,
"km": 66
},
"la Rance": {
"n": 236,
"km": 108
},
"la Reyssouze": {
"n": 237,
"km": 77
},
"la Rhue": {
"n": 238,
"km": 58
},
"la Risle": {
"n": 239,
"km": 173
},
"la Romanche": {
"n": 240,
"km": 79
},
"la Rère": {
"n": 241,
"km": 55
},
"la Sambre": {
"n": 242,
"km": 101
},
"la Sane": {
"n": 243,
"km": 50
},
"la Sane-Morte": {
"n": 244,
"km": 58
},
"la Sarre": {
"n": 245,
"km": 131
},
"la Sarthe": {
"n": 246,
"km": 314
},
"la Sauer": {
"n": 247,
"km": 66
},
"la Sauldre": {
"n": 248,
"km": 191
},
"la Saulx": {
"n": 249,
"km": 128
},
"la Save": {
"n": 250,
"km": 147
},
"la Saône": {
"n": 251,
"km": 475
},
"la Scarpe": {
"n": 252,
"km": 67
},
"la Seiche": {
"n": 253,
"km": 102
},
"la Seille (affluent de la Moselle)": {
"n": 254,
"km": 139
},
"la Seille (affluent de la Saône)": {
"n": 255,
"km": 102
},
"la Seine": {
"n": 256,
"km": 830
},
"la Semme": {
"n": 257,
"km": 54
},
"la Senouire": {
"n": 258,
"km": 66
},
"la Serre": {
"n": 259,
"km": 103
},
"la Seudre": {
"n": 260,
"km": 68
},
"la Seugne": {
"n": 261,
"km": 86
},
"la Seulles": {
"n": 262,
"km": 86
},
"la Sienne": {
"n": 263,
"km": 97
},
"la Sioule": {
"n": 264,
"km": 167
},
"la Smagne": {
"n": 265,
"km": 53
},
"la Somme": {
"n": 266,
"km": 170
},
"la Somme-Soude": {
"n": 267,
"km": 64
},
"la Sormonne": {
"n": 268,
"km": 59
},
"la Soulles": {
"n": 269,
"km": 56
},
"la Suippe": {
"n": 270,
"km": 93
},
"la Suize": {
"n": 271,
"km": 50
},
"la Sèvre Nantaise": {
"n": 272,
"km": 144
},
"la Sèvre Niortaise": {
"n": 273,
"km": 162
},
"la Sée": {
"n": 274,
"km": 89
},
"la Sélune": {
"n": 275,
"km": 88
},
"la Séoune": {
"n": 276,
"km": 65
},
"la Tardes": {
"n": 277,
"km": 80
},
"la Tardoire": {
"n": 278,
"km": 118
},
"la Thur": {
"n": 279,
"km": 54
},
"la Tille": {
"n": 280,
"km": 85
},
"la Tinée": {
"n": 281,
"km": 71
},
"la Touloubre": {
"n": 282,
"km": 60
},
"la Touques": {
"n": 283,
"km": 112
},
"la Triouzoune": {
"n": 284,
"km": 53
},
"la Truyère": {
"n": 285,
"km": 171
},
"la Têt": {
"n": 286,
"km": 117
},
"la Vaige": {
"n": 287,
"km": 55
},
"la Vallière": {
"n": 288,
"km": 53
},
"la Vanne": {
"n": 289,
"km": 68
},
"la Varenne": {
"n": 290,
"km": 62
},
"la Vauvise": {
"n": 291,
"km": 59
},
"la Vendée": {
"n": 292,
"km": 85
},
"la Verzée": {
"n": 293,
"km": 53
},
"la Vesgre": {
"n": 294,
"km": 55
},
"la Vesle": {
"n": 295,
"km": 147
},
"la Veyle": {
"n": 296,
"km": 68
},
"la Vezouze": {
"n": 297,
"km": 73
},
"la Vie (fleuve)": {
"n": 298,
"km": 62
},
"la Vie (rivière)": {
"n": 299,
"km": 71
},
"la Vienne": {
"n": 300,
"km": 367
},
"la Vilaine": {
"n": 301,
"km": 220
},
"la Vingeanne": {
"n": 302,
"km": 94
},
"la Vire": {
"n": 303,
"km": 133
},
"la Vis": {
"n": 304,
"km": 59
},
"la Voire": {
"n": 305,
"km": 59
},
"la Vologne": {
"n": 306,
"km": 50
},
"la Vonne": {
"n": 307,
"km": 75
},
"la Voueize": {
"n": 308,
"km": 57
},
"la Vègre": {
"n": 309,
"km": 88
},
"la Vère": {
"n": 310,
"km": 53
},
"la Vézère": {
"n": 311,
"km": 215
},
"la Zorn": {
"n": 312,
"km": 97
},
"le Bandiat": {
"n": 313,
"km": 95
},
"le Beuvron": {
"n": 314,
"km": 116
},
"le Blavet": {
"n": 315,
"km": 152
},
"le Bouès": {
"n": 316,
"km": 66
},
"le Branlin": {
"n": 317,
"km": 53
},
"le Buëch": {
"n": 318,
"km": 85
},
"le Bès": {
"n": 319,
"km": 71
},
"le Chapeauroux": {
"n": 320,
"km": 59
},
"le Chassezac": {
"n": 321,
"km": 86
},
"le Chavanon": {
"n": 322,
"km": 56
},
"le Cher": {
"n": 323,
"km": 368
},
"le Chéran": {
"n": 324,
"km": 55
},
"le Ciron": {
"n": 325,
"km": 99
},
"le Clain": {
"n": 326,
"km": 147
},
"le Coney": {
"n": 327,
"km": 57
},
"le Cosson": {
"n": 328,
"km": 96
},
"le Couesnon": {
"n": 329,
"km": 99
},
"le Coulon ou le Calavon": {
"n": 330,
"km": 88
},
"le Cousin": {
"n": 331,
"km": 69
},
"le Célé": {
"n": 332,
"km": 105
},
"le Céor": {
"n": 333,
"km": 57
},
"le Céou": {
"n": 334,
"km": 56
},
"le Cérou": {
"n": 335,
"km": 88
},
"le Dadou": {
"n": 336,
"km": 118
},
"le Don": {
"n": 337,
"km": 94
},
"le Doubs": {
"n": 338,
"km": 458
},
"le Dourdou": {
"n": 339,
"km": 87
},
"le Dourdou de Camarès": {
"n": 340,
"km": 88
},
"le Doustre": {
"n": 341,
"km": 52
},
"le Doux": {
"n": 342,
"km": 71
},
"le Drac": {
"n": 343,
"km": 133
},
"le Dropt": {
"n": 344,
"km": 133
},
"le Falleron": {
"n": 345,
"km": 54
},
"le Fier": {
"n": 346,
"km": 74
},
"le Fouzon": {
"n": 347,
"km": 61
},
"le Fresquel": {
"n": 348,
"km": 63
},
"le Gabas": {
"n": 349,
"km": 120
},
"le Gard": {
"n": 350,
"km": 129
},
"le Gardon d'Alès": {
"n": 351,
"km": 62
},
"le Gardon de Saint-Jean": {
"n": 352,
"km": 50
},
"le Gave d'Aspe": {
"n": 353,
"km": 59
},
"le Gave d'Oloron": {
"n": 354,
"km": 77
},
"le Gave d'Ossau": {
"n": 355,
"km": 58
},
"le Gave de Pau": {
"n": 356,
"km": 193
},
"le Gers": {
"n": 357,
"km": 179
},
"le Gijou": {
"n": 358,
"km": 52
},
"le Girou": {
"n": 359,
"km": 65
},
"le Golo": {
"n": 360,
"km": 90
},
"le Goul": {
"n": 361,
"km": 54
},
"le Gouët": {
"n": 362,
"km": 52
},
"le Grand Morin": {
"n": 363,
"km": 124
},
"le Guiers": {
"n": 364,
"km": 50
},
"le Guil": {
"n": 365,
"km": 53
},
"le Jaudy": {
"n": 366,
"km": 51
},
"le Largue": {
"n": 367,
"km": 57
},
"le Lary": {
"n": 368,
"km": 56
},
"le Lathan": {
"n": 369,
"km": 58
},
"le Lay": {
"n": 370,
"km": 122
},
"le Layon": {
"n": 371,
"km": 91
},
"le Leff": {
"n": 372,
"km": 67
},
"le Lemboulas": {
"n": 373,
"km": 58
},
"le Lez": {
"n": 374,
"km": 75
},
"le Lignon du Forez (affluent de la Loire)": {
"n": 375,
"km": 61
},
"le Lignon du Velay (affluent de la Loire)": {
"n": 376,
"km": 85
},
"le Lié": {
"n": 377,
"km": 65
},
"le Loing": {
"n": 378,
"km": 176
},
"le Loir": {
"n": 379,
"km": 322
},
"le Loison": {
"n": 380,
"km": 55
},
"le Lot": {
"n": 381,
"km": 489
},
"le Loup": {
"n": 382,
"km": 50
},
"le Louts": {
"n": 383,
"km": 89
},
"le Lunain": {
"n": 384,
"km": 57
},
"le Luy": {
"n": 385,
"km": 161
},
"le Luy du Béarn": {
"n": 386,
"km": 79
},
"le Lées": {
"n": 387,
"km": 60
},
"le Léguer": {
"n": 388,
"km": 60
},
"le Madon": {
"n": 389,
"km": 100
},
"le Meu": {
"n": 390,
"km": 86
},
"le Mouzon": {
"n": 391,
"km": 64
},
"le Ninian": {
"n": 392,
"km": 63
},
"le Noireau": {
"n": 393,
"km": 53
},
"le Né": {
"n": 394,
"km": 67
},
"le Petit Lay": {
"n": 395,
"km": 61
},
"le Petit Morin": {
"n": 396,
"km": 96
},
"le Petit Rhône": {
"n": 397,
"km": 63
},
"le Rahin": {
"n": 398,
"km": 52
},
"le Rance": {
"n": 399,
"km": 65
},
"le Rhin": {
"n": 400,
"km": 188
},
"le Rhins": {
"n": 401,
"km": 61
},
"le Rhône": {
"n": 402,
"km": 545
},
"le Rognon": {
"n": 403,
"km": 80
},
"le Roubion": {
"n": 404,
"km": 68
},
"le Saison": {
"n": 405,
"km": 73
},
"le Salat": {
"n": 406,
"km": 75
},
"le Saleys": {
"n": 407,
"km": 50
},
"le Salleron": {
"n": 408,
"km": 53
},
"le Salon": {
"n": 409,
"km": 73
},
"le Scorff": {
"n": 410,
"km": 80
},
"le Semnon": {
"n": 411,
"km": 75
},
"le Serein": {
"n": 412,
"km": 209
},
"le Sevron": {
"n": 413,
"km": 58
},
"le Solnan": {
"n": 414,
"km": 64
},
"le Sor": {
"n": 415,
"km": 62
},
"le Suran": {
"n": 416,
"km": 76
},
"le Taravo": {
"n": 417,
"km": 66
},
"le Tarn": {
"n": 418,
"km": 382
},
"le Taurion": {
"n": 419,
"km": 110
},
"le Tavignano": {
"n": 420,
"km": 90
},
"le Tech": {
"n": 421,
"km": 87
},
"le Thoré": {
"n": 422,
"km": 62
},
"le Thouaret": {
"n": 423,
"km": 54
},
"le Thouet": {
"n": 424,
"km": 144
},
"le Thérain": {
"n": 425,
"km": 98
},
"le Ton": {
"n": 426,
"km": 61
},
"le Touch": {
"n": 427,
"km": 75
},
"le Trieux": {
"n": 428,
"km": 73
},
"le Vair": {
"n": 429,
"km": 66
},
"le Var": {
"n": 430,
"km": 117
},
"le Verdon": {
"n": 431,
"km": 169
},
"le Viaur": {
"n": 432,
"km": 170
},
"le Vidourle": {
"n": 433,
"km": 96
},
"le Vincou": {
"n": 434,
"km": 52
}
},
"route": {
"A1": {
"n": 0,
"km": 213,
"ch": 2
},
"A10": {
"n": 1,
"km": 562,
"ch": 2
},
"A104": {
"n": 2,
"km": 29,
"ch": 2
},
"A11": {
"n": 3,
"km": 326,
"ch": 2
},
"A115": {
"n": 4,
"km": 13,
"ch": 1
},
"A13": {
"n": 5,
"km": 227,
"ch": 2
},
"A131": {
"n": 6,
"km": 32,
"ch": 2
},
"A14": {
"n": 7,
"km": 20,
"ch": 2
},
"A15": {
"n": 8,
"km": 25,
"ch": 2
},
"A150": {
"n": 9,
"km": 32,
"ch": 2
},
"A151": {
"n": 10,
"km": 17,
"ch": 2
},
"A16": {
"n": 11,
"km": 314,
"ch": 2
},
"A19": {
"n": 12,
"km": 132,
"ch": 2
},
"A2": {
"n": 13,
"km": 77,
"ch": 2
},
"A20": {
"n": 14,
"km": 428,
"ch": 2
},
"A21": {
"n": 15,
"km": 59,
"ch": 2
},
"A22": {
"n": 16,
"km": 21,
"ch": 2
},
"A23": {
"n": 17,
"km": 45,
"ch": 2
},
"A25": {
"n": 18,
"km": 64,
"ch": 2
},
"A26": {
"n": 19,
"km": 360,
"ch": 2
},
"A27": {
"n": 20,
"km": 15,
"ch": 2
},
"A28": {
"n": 21,
"km": 366,
"ch": 2
},
"A29": {
"n": 22,
"km": 236,
"ch": 2
},
"A3": {
"n": 23,
"km": 27,
"ch": 1
},
"A30": {
"n": 24,
"km": 30,
"ch": 2
},
"A304": {
"n": 25,
"km": 37,
"ch": 2
},
"A31": {
"n": 26,
"km": 351,
"ch": 2
},
"A320": {
"n": 27,
"km": 15,
"ch": 1
},
"A33": {
"n": 28,
"km": 26,
"ch": 2
},
"A330": {
"n": 29,
"km": 10,
"ch": 2
},
"A34": {
"n": 30,
"km": 65,
"ch": 2
},
"A344": {
"n": 31,
"km": 10,
"ch": 2
},
"A35": {
"n": 32,
"km": 177,
"ch": 2
},
"A36": {
"n": 33,
"km": 239,
"ch": 2
},
"A38": {
"n": 34,
"km": 37,
"ch": 1
},
"A39": {
"n": 35,
"km": 146,
"ch": 2
},
"A4": {
"n": 36,
"km": 483,
"ch": 2
},
"A40": {
"n": 37,
"km": 213,
"ch": 2
},
"A404": {
"n": 38,
"km": 22,
"ch": 2
},
"A41": {
"n": 39,
"km": 115,
"ch": 2
},
"A410": {
"n": 40,
"km": 30,
"ch": 1
},
"A42": {
"n": 41,
"km": 60,
"ch": 2
},
"A43": {
"n": 42,
"km": 194,
"ch": 2
},
"A430": {
"n": 43,
"km": 14,
"ch": 2
},
"A432": {
"n": 44,
"km": 37,
"ch": 2
},
"A46": {
"n": 45,
"km": 48,
"ch": 2
},
"A47": {
"n": 46,
"km": 30,
"ch": 2
},
"A48": {
"n": 47,
"km": 52,
"ch": 2
},
"A480": {
"n": 48,
"km": 12,
"ch": 2
},
"A49": {
"n": 49,
"km": 60,
"ch": 2
},
"A5": {
"n": 50,
"km": 244,
"ch": 2
},
"A50": {
"n": 51,
"km": 64,
"ch": 2
},
"A51": {
"n": 52,
"km": 149,
"ch": 2
},
"A51N": {
"n": 53,
"km": 26,
"ch": 2
},
"A52": {
"n": 54,
"km": 27,
"ch": 2
},
"A54": {
"n": 55,
"km": 51,
"ch": 2
},
"A55": {
"n": 56,
"km": 39,
"ch": 2
},
"A57": {
"n": 57,
"km": 52,
"ch": 2
},
"A5A": {
"n": 58,
"km": 11,
"ch": 1
},
"A6": {
"n": 59,
"km": 439,
"ch": 2
},
"A61": {
"n": 60,
"km": 149,
"ch": 2
},
"A62": {
"n": 61,
"km": 231,
"ch": 2
},
"A620": {
"n": 62,
"km": 19,
"ch": 2
},
"A63": {
"n": 63,
"km": 207,
"ch": 2
},
"A630": {
"n": 64,
"km": 34,
"ch": 2
},
"A64": {
"n": 65,
"km": 290,
"ch": 2
},
"A65": {
"n": 66,
"km": 150,
"ch": 2
},
"A66": {
"n": 67,
"km": 38,
"ch": 2
},
"A660": {
"n": 68,
"km": 25,
"ch": 2
},
"A68": {
"n": 69,
"km": 61,
"ch": 2
},
"A6A": {
"n": 70,
"km": 11,
"ch": 1
},
"A6B": {
"n": 71,
"km": 18,
"ch": 2
},
"A7": {
"n": 72,
"km": 292,
"ch": 2
},
"A709": {
"n": 73,
"km": 33,
"ch": 1
},
"A71": {
"n": 74,
"km": 290,
"ch": 2
},
"A711": {
"n": 75,
"km": 14,
"ch": 2
},
"A719": {
"n": 76,
"km": 22,
"ch": 2
},
"A72": {
"n": 77,
"km": 55,
"ch": 2
},
"A75": {
"n": 78,
"km": 336,
"ch": 2
},
"A750": {
"n": 79,
"km": 27,
"ch": 2
},
"A77": {
"n": 80,
"km": 163,
"ch": 2
},
"A7N": {
"n": 81,
"km": 15,
"ch": 2
},
"A8": {
"n": 82,
"km": 235,
"ch": 2
},
"A81": {
"n": 83,
"km": 95,
"ch": 2
},
"A83": {
"n": 84,
"km": 151,
"ch": 2
},
"A837": {
"n": 85,
"km": 37,
"ch": 2
},
"A84": {
"n": 86,
"km": 160,
"ch": 2
},
"A85": {
"n": 87,
"km": 209,
"ch": 2
},
"A86": {
"n": 88,
"km": 73,
"ch": 2
},
"A87": {
"n": 89,
"km": 128,
"ch": 2
},
"A87N": {
"n": 90,
"km": 16,
"ch": 2
},
"A88": {
"n": 91,
"km": 46,
"ch": 2
},
"A89": {
"n": 92,
"km": 477,
"ch": 2
},
"A9": {
"n": 93,
"km": 274,
"ch": 2
},
"N10": {
"n": 94,
"km": 344,
"ch": 2
},
"N100": {
"n": 95,
"km": 15,
"ch": 1
},
"N102": {
"n": 96,
"km": 169,
"ch": 1
},
"N104": {
"n": 97,
"km": 99,
"ch": 2
},
"N106": {
"n": 98,
"km": 141,
"ch": 1
},
"N11": {
"n": 99,
"km": 47,
"ch": 2
},
"N112": {
"n": 100,
"km": 20,
"ch": 1
},
"N113": {
"n": 101,
"km": 58,
"ch": 2
},
"N116": {
"n": 102,
"km": 98,
"ch": 2
},
"N118": {
"n": 103,
"km": 23,
"ch": 2
},
"N12": {
"n": 104,
"km": 519,
"ch": 2
},
"N122": {
"n": 105,
"km": 141,
"ch": 1
},
"N124": {
"n": 106,
"km": 122,
"ch": 2
},
"N125": {
"n": 107,
"km": 34,
"ch": 1
},
"N126": {
"n": 108,
"km": 46,
"ch": 1
},
"N13": {
"n": 109,
"km": 155,
"ch": 2
},
"N134": {
"n": 110,
"km": 86,
"ch": 1
},
"N135": {
"n": 111,
"km": 12,
"ch": 1
},
"N136": {
"n": 112,
"km": 34,
"ch": 2
},
"N137": {
"n": 113,
"km": 106,
"ch": 2
},
"N141": {
"n": 114,
"km": 162,
"ch": 2
},
"N142": {
"n": 115,
"km": 15,
"ch": 1
},
"N145": {
"n": 116,
"km": 137,
"ch": 2
},
"N147": {
"n": 117,
"km": 122,
"ch": 2
},
"N149": {
"n": 118,
"km": 76,
"ch": 2
},
"N150": {
"n": 119,
"km": 30,
"ch": 2
},
"N151": {
"n": 120,
"km": 199,
"ch": 1
},
"N154": {
"n": 121,
"km": 118,
"ch": 2
},
"N157": {
"n": 122,
"km": 41,
"ch": 2
},
"N158": {
"n": 123,
"km": 31,
"ch": 2
},
"N159": {
"n": 124,
"km": 15,
"ch": 1
},
"N162": {
"n": 125,
"km": 83,
"ch": 2
},
"N164": {
"n": 126,
"km": 161,
"ch": 2
},
"N165": {
"n": 127,
"km": 280,
"ch": 2
},
"N166": {
"n": 128,
"km": 42,
"ch": 2
},
"N17": {
"n": 129,
"km": 13,
"ch": 2
},
"N171": {
"n": 130,
"km": 55,
"ch": 1
},
"N174": {
"n": 131,
"km": 48,
"ch": 2
},
"N175": {
"n": 132,
"km": 24,
"ch": 1
},
"N176": {
"n": 133,
"km": 78,
"ch": 2
},
"N184": {
"n": 134,
"km": 35,
"ch": 2
},
"N19": {
"n": 135,
"km": 173,
"ch": 1
},
"N191": {
"n": 136,
"km": 10,
"ch": 1
},
"N2": {
"n": 137,
"km": 210,
"ch": 2
},
"N20": {
"n": 138,
"km": 161,
"ch": 1
},
"N2009": {
"n": 139,
"km": 20,
"ch": 2
},
"N202": {
"n": 140,
"km": 44,
"ch": 1
},
"N205": {
"n": 141,
"km": 40,
"ch": 1
},
"N209": {
"n": 142,
"km": 14,
"ch": 1
},
"N21": {
"n": 143,
"km": 383,
"ch": 1
},
"N2150": {
"n": 144,
"km": 20,
"ch": 1
},
"N224": {
"n": 145,
"km": 33,
"ch": 1
},
"N225": {
"n": 146,
"km": 11,
"ch": 2
},
"N230": {
"n": 147,
"km": 11,
"ch": 2
},
"N24": {
"n": 148,
"km": 136,
"ch": 2
},
"N248": {
"n": 149,
"km": 11,
"ch": 1
},
"N249": {
"n": 150,
"km": 88,
"ch": 2
},
"N25": {
"n": 151,
"km": 78,
"ch": 1
},
"N27": {
"n": 152,
"km": 31,
"ch": 1
},
"N274": {
"n": 153,
"km": 18,
"ch": 2
},
"N3": {
"n": 154,
"km": 18,
"ch": 2
},
"N31": {
"n": 155,
"km": 228,
"ch": 2
},
"N320": {
"n": 156,
"km": 21,
"ch": 1
},
"N330": {
"n": 157,
"km": 39,
"ch": 1
},
"N333": {
"n": 158,
"km": 20,
"ch": 2
},
"N346": {
"n": 159,
"km": 15,
"ch": 1
},
"N36": {
"n": 160,
"km": 33,
"ch": 1
},
"N4": {
"n": 161,
"km": 323,
"ch": 1
},
"N41": {
"n": 162,
"km": 15,
"ch": 2
},
"N42": {
"n": 163,
"km": 39,
"ch": 1
},
"N43": {
"n": 164,
"km": 24,
"ch": 1
},
"N431": {
"n": 165,
"km": 15,
"ch": 2
},
"N44": {
"n": 166,
"km": 54,
"ch": 2
},
"N47": {
"n": 167,
"km": 11,
"ch": 2
},
"N5": {
"n": 168,
"km": 67,
"ch": 1
},
"N51": {
"n": 169,
"km": 37,
"ch": 2
},
"N52": {
"n": 170,
"km": 35,
"ch": 2
},
"N520": {
"n": 171,
"km": 19,
"ch": 1
},
"N524": {
"n": 172,
"km": 108,
"ch": 1
},
"N532": {
"n": 173,
"km": 11,
"ch": 2
},
"N568": {
"n": 174,
"km": 38,
"ch": 2
},
"N569": {
"n": 175,
"km": 24,
"ch": 1
},
"N57": {
"n": 176,
"km": 275,
"ch": 2
},
"N58": {
"n": 177,
"km": 15,
"ch": 2
},
"N580": {
"n": 178,
"km": 20,
"ch": 1
},
"N6": {
"n": 179,
"km": 33,
"ch": 1
},
"N61": {
"n": 180,
"km": 20,
"ch": 2
},
"N66": {
"n": 181,
"km": 77,
"ch": 1
},
"N67": {
"n": 182,
"km": 77,
"ch": 1
},
"N7": {
"n": 183,
"km": 443,
"ch": 2
},
"N70": {
"n": 184,
"km": 44,
"ch": 2
},
"N77": {
"n": 185,
"km": 72,
"ch": 1
},
"N79": {
"n": 186,
"km": 170,
"ch": 2
},
"N80": {
"n": 187,
"km": 28,
"ch": 2
},
"N814": {
"n": 188,
"km": 28,
"ch": 2
},
"N82": {
"n": 189,
"km": 15,
"ch": 2
},
"N83": {
"n": 190,
"km": 70,
"ch": 2
},
"N844": {
"n": 191,
"km": 35,
"ch": 2
},
"N85": {
"n": 192,
"km": 169,
"ch": 1
},
"N86": {
"n": 193,
"km": 15,
"ch": 1
},
"N87": {
"n": 194,
"km": 13,
"ch": 2
},
"N88": {
"n": 195,
"km": 338,
"ch": 1
},
"N89": {
"n": 196,
"km": 20,
"ch": 2
},
"N90": {
"n": 197,
"km": 58,
"ch": 2
},
"N94": {
"n": 198,
"km": 100,
"ch": 1
},
"T10": {
"n": 199,
"km": 146,
"ch": 1
},
"T11": {
"n": 200,
"km": 25,
"ch": 2
},
"T20": {
"n": 201,
"km": 122,
"ch": 1
},
"T30": {
"n": 202,
"km": 64,
"ch": 1
},
"T301": {
"n": 203,
"km": 37,
"ch": 1
},
"T40": {
"n": 204,
"km": 122,
"ch": 1
},
"T50": {
"n": 205,
"km": 45,
"ch": 1
}
},
"parc": {
"Parc national de Port-Cros": {
"n": 0,
"c": [
43.0628,
6.3804
]
},
"Parc national de forêts": {
"n": 1,
"c": [
47.8329,
4.8873
]
},
"Parc national de la Vanoise": {
"n": 2,
"c": [
45.3958,
6.9369
]
},
"Parc national des Calanques": {
"n": 3,
"c": [
43.1203,
5.3606
]
},
"Parc national des Cévennes": {
"n": 4,
"c": [
44.2364,
3.7028
]
},
"Parc national des Pyrénées": {
"n": 5,
"c": [
42.9255,
-0.0081
]
},
"Parc national des Écrins": {
"n": 6,
"c": [
44.8067,
6.2607
]
},
"Parc national du Mercantour": {
"n": 7,
"c": [
44.1734,
6.9083
]
},
"Parc naturel marin d'Iroise": {
"n": 8,
"c": [
48.2503,
-4.9737
]
},
"Parc naturel marin de l'estuaire de la Gironde et de la mer des Pertuis": {
"n": 9,
"c": [
45.7374,
-1.4997
]
},
"Parc naturel marin des estuaires picards et de la mer d'Opale": {
"n": 10,
"c": [
50.4351,
1.2754
]
},
"Parc naturel marin du Bassin d'Arcachon": {
"n": 11,
"c": [
44.6382,
-1.3028
]
},
"Parc naturel marin du Cap Corse et de l'Agriate": {
"n": 12,
"c": [
43.1019,
8.894
]
},
"Parc naturel marin du Golfe du Lion": {
"n": 13,
"c": [
42.6976,
3.4686
]
},
"Parc naturel régional Baie de Somme Picardie maritime": {
"n": 14,
"c": [
50.1659,
1.7739
]
},
"Parc naturel régional Comminges Barousse Pyrénées": {
"n": 15,
"c": [
42.9839,
0.8082
]
},
"Parc naturel régional Corbières-Fenouillèdes": {
"n": 16,
"c": [
42.9092,
2.6729
]
},
"Parc naturel régional Livradois-Forez": {
"n": 17,
"c": [
45.5773,
3.6411
]
},
"Parc naturel régional Loire-Anjou-Touraine": {
"n": 18,
"c": [
47.2341,
0.2684
]
},
"Parc naturel régional Normandie-Maine": {
"n": 19,
"c": [
48.4157,
-0.1228
]
},
"Parc naturel régional Oise-Pays de France": {
"n": 20,
"c": [
49.1974,
2.5259
]
},
"Parc naturel régional Périgord-Limousin": {
"n": 21,
"c": [
45.6168,
0.7819
]
},
"Parc naturel régional Scarpe-Escaut": {
"n": 22,
"c": [
50.437,
3.4113
]
},
"Parc naturel régional Vallée de la Rance - Côte d'Émeraude": {
"n": 23,
"c": [
48.4768,
-2.0406
]
},
"Parc naturel régional d'Armorique": {
"n": 24,
"c": [
48.3641,
-3.9252
]
},
"Parc naturel régional de Brière": {
"n": 25,
"c": [
47.4085,
-2.2788
]
},
"Parc naturel régional de Camargue": {
"n": 26,
"c": [
43.5165,
4.5559
]
},
"Parc naturel régional de Corse": {
"n": 27,
"c": [
42.0394,
9.0661
]
},
"Parc naturel régional de Lorraine": {
"n": 28,
"c": [
48.9027,
5.8356
]
},
"Parc naturel régional de Millevaches en Limousin": {
"n": 29,
"c": [
45.6796,
2.082
]
},
"Parc naturel régional de l'Aubrac": {
"n": 30,
"c": [
44.6657,
2.9488
]
},
"Parc naturel régional de l'Avesnois": {
"n": 31,
"c": [
50.1622,
4.0153
]
},
"Parc naturel régional de la Brenne": {
"n": 32,
"c": [
46.646,
1.1762
]
},
"Parc naturel régional de la Chartreuse": {
"n": 33,
"c": [
45.4165,
5.7836
]
},
"Parc naturel régional de la Forêt d'Orient": {
"n": 34,
"c": [
48.3216,
4.3886
]
},
"Parc naturel régional de la Haute Vallée de Chevreuse": {
"n": 35,
"c": [
48.6758,
1.9382
]
},
"Parc naturel régional de la Montagne de Reims": {
"n": 36,
"c": [
49.1367,
3.9983
]
},
"Parc naturel régional de la Narbonnaise en Méditerranée": {
"n": 37,
"c": [
43.0573,
2.9597
]
},
"Parc naturel régional de la Sainte-Baume": {
"n": 38,
"c": [
43.3137,
5.8303
]
},
"Parc naturel régional des Alpilles": {
"n": 39,
"c": [
43.7386,
4.9214
]
},
"Parc naturel régional des Ardennes": {
"n": 40,
"c": [
49.9447,
4.6603
]
},
"Parc naturel régional des Ballons des Vosges": {
"n": 41,
"c": [
47.9908,
6.8705
]
},
"Parc naturel régional des Baronnies provençales": {
"n": 42,
"c": [
44.3498,
5.1401
]
},
"Parc naturel régional des Boucles de la Seine normande": {
"n": 43,
"c": [
49.4763,
0.7784
]
},
"Parc naturel régional des Caps et Marais d'Opale": {
"n": 44,
"c": [
50.7712,
2.0056
]
},
"Parc naturel régional des Causses du Quercy": {
"n": 45,
"c": [
44.5563,
1.6908
]
},
"Parc naturel régional des Grands Causses": {
"n": 46,
"c": [
44.0674,
3.0258
]
},
"Parc naturel régional des Landes de Gascogne": {
"n": 47,
"c": [
44.4102,
-0.6758
]
},
"Parc naturel régional des Marais du Cotentin et du Bessin": {
"n": 48,
"c": [
49.347,
-1.416
]
},
"Parc naturel régional des Monts d'Ardèche": {
"n": 49,
"c": [
44.6893,
4.2265
]
},
"Parc naturel régional des Préalpes d'Azur": {
"n": 50,
"c": [
43.7835,
6.9149
]
},
"Parc naturel régional des Pyrénées ariégeoises": {
"n": 51,
"c": [
42.8792,
1.2702
]
},
"Parc naturel régional des Pyrénées catalanes": {
"n": 52,
"c": [
42.5279,
2.1019
]
},
"Parc naturel régional des Volcans d'Auvergne": {
"n": 53,
"c": [
45.4545,
2.8082
]
},
"Parc naturel régional des Vosges du Nord": {
"n": 54,
"c": [
48.9704,
7.5553
]
},
"Parc naturel régional du Doubs Horloger": {
"n": 55,
"c": [
47.1692,
6.6544
]
},
"Parc naturel régional du Golfe du Morbihan": {
"n": 56,
"c": [
47.6291,
-2.6177
]
},
"Parc naturel régional du Gâtinais français": {
"n": 57,
"c": [
48.394,
2.3547
]
},
"Parc naturel régional du Haut-Jura": {
"n": 58,
"c": [
46.4487,
5.89
]
},
"Parc naturel régional du Haut-Languedoc": {
"n": 59,
"c": [
43.5854,
2.7971
]
},
"Parc naturel régional du Luberon": {
"n": 60,
"c": [
43.8497,
5.2331
]
},
"Parc naturel régional du Marais poitevin": {
"n": 61,
"c": [
46.3557,
-1.0067
]
},
"Parc naturel régional du Massif des Bauges": {
"n": 62,
"c": [
45.6827,
6.1635
]
},
"Parc naturel régional du Mont-Ventoux": {
"n": 63,
"c": [
44.1317,
5.2598
]
},
"Parc naturel régional du Morvan": {
"n": 64,
"c": [
47.1013,
4.0678
]
},
"Parc naturel régional du Médoc": {
"n": 65,
"c": [
45.1912,
-0.9599
]
},
"Parc naturel régional du Perche": {
"n": 66,
"c": [
48.3809,
0.7656
]
},
"Parc naturel régional du Pilat": {
"n": 67,
"c": [
45.4042,
4.5738
]
},
"Parc naturel régional du Queyras": {
"n": 68,
"c": [
44.7326,
6.857
]
},
"Parc naturel régional du Vercors": {
"n": 69,
"c": [
44.9702,
5.3845
]
},
"Parc naturel régional du Verdon": {
"n": 70,
"c": [
43.8128,
6.2692
]
},
"Parc naturel régional du Vexin français": {
"n": 71,
"c": [
49.1154,
1.9243
]
}
},
"village": {
"Aiguèze": {
"c": [
44.3042,
4.5564
]
},
"Ainhoa": {
"c": [
43.3072,
-1.4975
]
},
"Angles-sur-l'Anglin": {
"c": [
46.6955,
0.88416
]
},
"Ansouis": {
"c": [
43.73833,
5.46389
]
},
"Apremont-sur-Allier": {
"c": [
46.90694,
3.04766
]
},
"Arlempdes": {
"c": [
44.8661,
3.9239
]
},
"Ars-en-Ré": {
"c": [
46.20806,
-1.51583
]
},
"Aubeterre-sur-Dronne": {
"c": [
45.2725,
0.1711
]
},
"Autoire": {
"c": [
44.85528,
1.82222
]
},
"Auvillar": {
"c": [
44.07028,
0.90056
]
},
"Balazuc": {
"c": [
44.50944,
4.37333
]
},
"Barfleur": {
"c": [
49.67028,
-1.26472
]
},
"Bargème": {
"c": [
43.7308,
6.5736
]
},
"Baume-les-Messieurs": {
"c": [
46.70861,
5.64917
]
},
"Beaulieu-sur-Dordogne": {
"c": [
44.97917,
1.83917
]
},
"Belcastel": {
"c": [
44.38944,
2.33778
]
},
"Bergheim": {
"c": [
48.20583,
7.3625
]
},
"Beuvron-en-Auge": {
"c": [
49.18944,
-0.04444
]
},
"Beynac-et-Cazenac": {
"c": [
44.84111,
1.14472
]
},
"Blangy-le-Château": {
"c": [
49.24417,
0.27361
]
},
"Blesle": {
"c": [
45.31972,
3.17139
]
},
"Bonneval-sur-Arc": {
"c": [
45.37222,
7.04722
]
},
"Bormes-les-Mimosas": {
"c": [
43.1525,
6.3439
]
},
"Brousse-le-Château": {
"c": [
43.99674,
2.62635
]
},
"Bruniquel": {
"c": [
44.05667,
1.66639
]
},
"Camon": {
"c": [
43.0222,
1.9675
]
},
"Candes-Saint-Martin": {
"c": [
47.21167,
0.07417
]
},
"Capdenac": {
"c": [
44.58167,
2.07
]
},
"Cardaillac": {
"c": [
44.68083,
1.99778
]
},
"Carennac": {
"c": [
44.91944,
1.73306
]
},
"Castelnau-de-Montmiral": {
"c": [
43.96639,
1.82167
]
},
"Castelnaud-la-Chapelle": {
"c": [
44.81583,
1.14944
]
},
"Castelnou": {
"c": [
42.62056,
2.70306
]
},
"Chambon-sur-Voueize": {
"c": [
46.19,
2.42583
]
},
"Charroux": {
"c": [
46.18583,
3.16194
]
},
"Château-Chalon": {
"c": [
46.75556,
5.62667
]
},
"Châteauneuf": {
"c": [
47.21972,
4.64194
]
},
"Châtillon-en-Diois": {
"c": [
44.69556,
5.48472
]
},
"Coaraze": {
"c": [
43.865,
7.29583
]
},
"Collonges-la-Rouge": {
"c": [
45.061,
1.655
]
},
"Colmars": {
"c": [
44.18222,
6.62722
]
},
"Comprégnac": {
"c": [
44.0836,
2.9619
]
},
"Conques": {
"c": [
44.60028,
2.39722
]
},
"Cordes-sur-Ciel": {
"c": [
44.06444,
1.95361
]
},
"Cotignac": {
"c": [
43.52972,
6.15
]
},
"Crissay-sur-Manse": {
"c": [
47.15083,
0.48861
]
},
"Curemonte": {
"c": [
44.9999,
1.7409
]
},
"Domme": {
"c": [
44.80222,
1.21444
]
},
"Eguisheim": {
"c": [
48.04361,
7.30667
]
},
"Entrevaux": {
"c": [
43.94944,
6.81083
]
},
"Estaing": {
"c": [
44.55475,
2.67196
]
},
"Eus": {
"c": [
42.64444,
2.45806
]
},
"Flavigny-sur-Ozerain": {
"c": [
47.51278,
4.53194
]
},
"Fontevraud-l'Abbaye": {
"c": [
47.18306,
0.05056
]
},
"Fourcès": {
"c": [
43.99389,
0.23083
]
},
"Gargilesse-Dampierre": {
"c": [
46.51444,
1.59778
]
},
"Gassin": {
"c": [
43.2297,
6.5858
]
},
"Gerberoy": {
"c": [
49.535,
1.85056
]
},
"Gordes": {
"c": [
43.91194,
5.20083
]
},
"Gorges du Tarn Causses": {
"c": [
44.3675,
3.41194
]
},
"Gourdon": {
"c": [
43.72111,
6.97917
]
},
"Grignan": {
"c": [
44.42028,
4.90889
]
},
"Hierges": {
"c": [
50.1058,
4.7406
]
},
"Hiers-Brouage": {
"c": [
45.8505,
-1.0744
]
},
"Hunawihr": {
"c": [
48.18083,
7.31222
]
},
"Hunspach": {
"c": [
48.95361,
7.94306
]
},
"La Bastide-Clairence": {
"c": [
43.4284,
-1.25523
]
},
"La Couvertoirade": {
"c": [
43.91389,
3.31722
]
},
"La Flotte": {
"c": [
46.1886,
-1.3251
]
},
"La Garde-Adhémar": {
"c": [
44.39389,
4.75472
]
},
"La Roche-Guyon": {
"c": [
49.0833,
1.6333
]
},
"La Romieu": {
"c": [
43.98278,
0.49861
]
},
"La Roque-Gageac": {
"c": [
44.82549,
1.18425
]
},
"La Roque-sur-Cèze": {
"c": [
44.1944,
4.5203
]
},
"Lagrasse": {
"c": [
43.09167,
2.62139
]
},
"Larressingle": {
"c": [
43.94583,
0.31111
]
},
"Lautrec": {
"c": [
43.70694,
2.13972
]
},
"Lauzerte": {
"c": [
44.25667,
1.13833
]
},
"Lavardens": {
"c": [
43.76167,
0.51444
]
},
"Lavardin": {
"c": [
47.7425,
0.88694
]
},
"Lavaudieu": {
"c": [
45.26361,
3.45472
]
},
"Lavoûte-Chilhac": {
"c": [
45.1492,
3.4042
]
},
"Le Bec-Hellouin": {
"c": [
49.2325,
0.72167
]
},
"Le Bois-d'Oingt": {
"c": [
45.92111,
4.58611
]
},
"Le Castellet": {
"c": [
43.2036,
5.7772
]
},
"Le Malzieu-Ville": {
"c": [
44.85694,
3.33139
]
},
"Le Poët-Laval": {
"c": [
44.5367,
5.014
]
},
"Les Baux-de-Provence": {
"c": [
43.74389,
4.79528
]
},
"Limeuil": {
"c": [
44.883,
0.88831
]
},
"Locronan": {
"c": [
48.0985,
-4.206
]
},
"Lods": {
"c": [
47.0458,
6.2489
]
},
"Loubressac": {
"c": [
44.8722,
1.8039
]
},
"Lourmarin": {
"c": [
43.76961,
5.36304
]
},
"Lussan": {
"c": [
44.1539,
4.3669
]
},
"Lyons-la-Forêt": {
"c": [
49.40028,
1.47694
]
},
"Marcolès": {
"c": [
44.78306,
2.35361
]
},
"Martel": {
"c": [
44.93778,
1.60972
]
},
"Minerve": {
"c": [
43.35472,
2.74722
]
},
"Mirmande": {
"c": [
44.6992,
4.8361
]
},
"Mittelbergheim": {
"c": [
48.3967,
7.4425
]
},
"Moncontour": {
"c": [
48.36,
-2.63194
]
},
"Monestiés": {
"c": [
44.07194,
2.09778
]
},
"Monflanquin": {
"c": [
44.53306,
0.76861
]
},
"Monpazier": {
"c": [
44.68167,
0.895
]
},
"Mont-Dauphin": {
"c": [
44.67,
6.62444
]
},
"Montbrun-les-Bains": {
"c": [
44.17611,
5.44361
]
},
"Montclus": {
"c": [
44.2614,
4.4206
]
},
"Montpeyroux": {
"c": [
45.6236,
3.205
]
},
"Montréal": {
"c": [
43.95083,
0.20306
]
},
"Montrésor": {
"c": [
47.15667,
1.20167
]
},
"Montsoreau": {
"c": [
47.21722,
0.05778
]
},
"Mornac-sur-Seudre": {
"c": [
45.71056,
-1.02722
]
},
"Mortemart": {
"c": [
46.0425,
0.9572
]
},
"Moustiers-Sainte-Marie": {
"c": [
43.84833,
6.22194
]
},
"Ménerbes": {
"c": [
43.83333,
5.20722
]
},
"Najac": {
"c": [
44.21982,
1.97874
]
},
"Navarrenx": {
"c": [
43.3228,
-0.75806
]
},
"Noyers": {
"c": [
47.6975,
3.99472
]
},
"Olargues": {
"c": [
43.5572,
2.9153
]
},
"Olette": {
"c": [
42.5561,
2.2706
]
},
"Parfondeval": {
"c": [
49.74167,
4.16056
]
},
"Pays de Belvès": {
"c": [
44.77696,
1.0056
]
},
"Penne-d'Agenais": {
"c": [
44.38973,
0.81972
]
},
"Pesmes": {
"c": [
47.28056,
5.56556
]
},
"Piana": {
"c": [
42.24,
8.63694
]
},
"Polignac": {
"c": [
45.0706,
3.8603
]
},
"Pradelles": {
"c": [
44.7706,
3.8831
]
},
"Prats-de-Mollo-la-Preste": {
"c": [
42.40472,
2.47972
]
},
"Prévenchères": {
"c": [
44.52222,
3.91028
]
},
"Pujols": {
"c": [
44.38639,
0.68917
]
},
"Puycelsi": {
"c": [
43.99389,
1.71083
]
},
"Pérouges": {
"c": [
45.903,
5.18
]
},
"Riquewihr": {
"c": [
48.16722,
7.29778
]
},
"Rocamadour": {
"c": [
44.80028,
1.61861
]
},
"Rochefort-en-Terre": {
"c": [
47.70028,
-2.33528
]
},
"Rodemack": {
"c": [
49.46972,
6.23694
]
},
"Roussillon": {
"c": [
43.90306,
5.29361
]
},
"Saint-Amand-de-Coly": {
"c": [
45.06347,
1.24736
]
},
"Saint-Antoine-l'Abbaye": {
"c": [
45.1758,
5.2172
]
},
"Saint-Benoît-du-Sault": {
"c": [
46.44139,
1.39139
]
},
"Saint-Bertrand-de-Comminges": {
"c": [
43.0275,
0.57083
]
},
"Saint-Cirq-Lapopie": {
"c": [
44.46528,
1.67056
]
},
"Saint-Céneri-le-Gérei": {
"c": [
48.38,
-0.05278
]
},
"Saint-Côme-d'Olt": {
"c": [
44.51639,
2.81528
]
},
"Saint-Guilhem-le-Désert": {
"c": [
43.73472,
3.55056
]
},
"Saint-Jean-Pied-de-Port": {
"c": [
43.1632,
-1.2381
]
},
"Saint-Jean-de-Côle": {
"c": [
45.42194,
0.83917
]
},
"Saint-Léon-sur-Vézère": {
"c": [
45.01139,
1.08944
]
},
"Saint-Quirin": {
"c": [
48.61083,
7.06528
]
},
"Saint-Robert": {
"c": [
45.2561,
1.2939
]
},
"Saint-Suliac": {
"c": [
48.57,
-1.9725
]
},
"Saint-Véran": {
"c": [
44.70093,
6.86842
]
},
"Sainte-Agnès": {
"c": [
43.80139,
7.46222
]
},
"Sainte-Croix-en-Jarez": {
"c": [
45.479,
4.6469
]
},
"Sainte-Eulalie-d'Olt": {
"c": [
44.46461,
2.94631
]
},
"Sainte-Suzanne": {
"c": [
48.0975,
-0.35306
]
},
"Salers": {
"c": [
45.13889,
2.495
]
},
"Sancerre": {
"c": [
47.33194,
2.83972
]
},
"Sant'Antonino": {
"c": [
42.59,
8.90556
]
},
"Saorge": {
"c": [
43.98833,
7.55306
]
},
"Sare": {
"c": [
43.3136,
-1.57917
]
},
"Sarrant": {
"c": [
43.77528,
0.93
]
},
"Sauveterre-de-Rouergue": {
"c": [
44.22167,
2.31861
]
},
"Seillans": {
"c": [
43.633,
6.633
]
},
"Semur-en-Brionnais": {
"c": [
46.26361,
4.09167
]
},
"Ségur-le-Château": {
"c": [
45.43028,
1.30583
]
},
"Séguret": {
"c": [
44.20667,
5.02361
]
},
"Talmont-sur-Gironde": {
"c": [
45.5361,
-0.90667
]
},
"Tournemire": {
"c": [
45.05528,
2.48306
]
},
"Tournon-d'Agenais": {
"c": [
44.40083,
0.99611
]
},
"Tourtour": {
"c": [
43.59028,
6.30306
]
},
"Turenne": {
"c": [
45.05417,
1.5825
]
},
"Usson": {
"c": [
45.52833,
3.34
]
},
"Venasque": {
"c": [
43.99694,
5.14722
]
},
"Veules-les-Roses": {
"c": [
49.87417,
0.80028
]
},
"Villefranche-de-Conflent": {
"c": [
42.58806,
2.36861
]
},
"Villeneuve": {
"c": [
44.43806,
2.0325
]
},
"Villeréal": {
"c": [
44.6375,
0.74389
]
},
"Vogüé": {
"c": [
44.55139,
4.41528
]
},
"Vouvant": {
"c": [
46.5722,
-0.7698
]
},
"Vézelay": {
"c": [
47.46639,
3.74833
]
},
"Yvoire": {
"c": [
46.37163,
6.32701
]
},
"Yèvre-la-Ville": {
"c": [
48.14639,
2.32722
]
}
}
};
