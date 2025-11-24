# Lommel Tourism Dashboard

Een interactief dashboard voor planning en visualisatie van toeristische data in Lommel.

![Dashboard Preview](https://img.shields.io/badge/Status-Ready-success)
![Version](https://img.shields.io/badge/Version-1.0-blue)

## 📊 Over dit Dashboard

Dit dashboard visualiseert belangrijke toeristische data voor Lommel, gebaseerd op:
- **Rapport Toerisme Lommel** (2023) - Synthesenota met bezoekersstatistieken en trends
- **Design Challenge** - Student experience onderzoek en doelgroep analyse
- **User Research** - Inzichten van 15 UA studenten over hun voorkeuren

## ✨ Kenmerken

### Data Visualisaties
- **Bezoekersstatistieken**: Trends van overnachtingen en aankomsten (2017-2021)
- **Accommodatie Analyse**: Verdeling van 11,363 bedden over verschillende categorieën
- **Student Activiteiten**: Populairste activiteiten onder jongeren
- **Transport Voorkeuren**: Hoe bezoekers Lommel bereiken
- **SWOT Analyse**: Strategische positie van toerisme in Lommel

### Doelgroep Persona's
- Avontuurzoekers (Adventure Seekers)
- Inzichtzoekers (Insight Seekers)
- Harmonie-zoekers
- Gezinnen
- Sociale genieteers
- Studenten
- Comfort-zoekers

### Interactieve Functies
- 📈 Dynamische grafieken met hover tooltips
- 🎯 Klikbare persona kaarten
- 🧭 Smooth scroll navigatie
- 📱 Volledig responsive design
- ✨ Animaties en micro-interacties

## 🚀 Hoe te Gebruiken

### Optie 1: Direct Openen
1. Navigeer naar de `dashboard` map
2. Open `index.html` in een moderne browser (Chrome, Firefox, Safari, Edge)
3. Het dashboard laadt automatisch met alle data

### Optie 2: Via Terminal
```bash
cd "Lommel Glazenhuis/dashboard"
open index.html
```

### Optie 3: Met Lokale Server (optioneel)
Voor een optimale ervaring kun je een lokale server draaien:

```bash
cd "Lommel Glazenhuis/dashboard"
python3 -m http.server 8000
# Of met Node.js:
npx serve .
```

Dan navigeer naar: `http://localhost:8000`

## 📊 Dashboard Secties

### 1. Overzicht
- Totaal aantal bedden: **11,363**
- Overnachtingen 2019: **1.03M**
- Marktaandeel Limburg: **23%**
- Belangrijkste troef: **Zand, Glas, Natuur**

### 2. Bezoekersstatistieken
Lijn grafiek met trends van 2017-2021:
- Groei tot 2019: 1M+ overnachtingen
- COVID impact in 2020-2021
- Herstelcijfers 2021

### 3. Accommodatie
Cirkeldiagram met verdeling:
- Camping: 66.7% (7,584 bedden)
- Vakantiepark: 28.6% (3,250 bedden)
- Hotel: 2.8% (321 bedden)
- Overige: 2.0%

### 4. Persona's
7 doelgroepen met hun kenmerken en voorkeuren

### 5. Student Inzichten
- Top activiteiten: Kayaking, Wandelen, Waterski
- Transport: Auto (60%), Trein (30%), Bus (10%)
- Belangrijkste bevindingen over individueel vs groepsgedrag

### 6. SWOT Analyse
Strategische analyse van:
- **Strengths**: Unieke natuur, grote capaciteit, merkidentiteit
- **Weaknesses**: Beperkte bekendheid jongeren, bereikbaarheid
- **Opportunities**: Student markt, adventure activiteiten
- **Threats**: Concurrentie, draagkracht, klimaat

## 🎨 Design Systeem

### Kleurenpalet
Geïnspireerd door "Pure Energie" en Zand/Glas/Natuur:
- **Primary Gold**: `hsl(38, 85%, 60%)` - Zand en warmte
- **Secondary Teal**: `hsl(175, 65%, 45%)` - Glas en natuur
- **Accent Coral**: `hsl(12, 85%, 65%)` - Energie
- **Background Dark**: Modern donker thema met glassmorphism

### Effecten
- Glassmorphism kaarten met blur effects
- Gradient teksten en iconen
- Smooth animaties en transities
- Responsive hover states

## 🔧 Technologie Stack

- **HTML5**: Semantische structuur met SEO best practices
- **CSS3**: Modern design met custom properties en flexbox/grid
- **JavaScript (ES6+)**: Interactiviteit en data management
- **Chart.js 4.4.0**: Professionele data visualisaties

## 📱 Browser Compatibiliteit

✅ Chrome 90+
✅ Firefox 88+
✅ Safari 14+
✅ Edge 90+

## 📈 Data Bronnen

Alle data in dit dashboard is geëxtraheerd uit:
1. `Rapport_Toerisme_Lommel.txt` - Officiële cijfers Toerisme Vlaanderen
2. `Design_Challenge.txt` - Workshop resultaten UA studenten
3. `User_Research.txt` - Onderzoeksdata en aannames

## 🔮 Toekomstige Uitbreidingen

Mogelijke verbeteringen:
- [ ] Data upload functionaliteit voor nieuwe cijfers
- [ ] Export naar PDF/Excel
- [ ] Filter opties per jaar/seizoen
- [ ] Vergelijkingstool met andere regio's
- [ ] Real-time data integratie
- [ ] Multi-language support (NL/EN/DE)
- [ ] Gedetailleerde kaart met POI's

## 📄 Bestanden

```
dashboard/
├── index.html      # Hoofd HTML structuur
├── style.css       # Complete design systeem
├── script.js       # JavaScript functionaliteit
└── README.md       # Deze documentatie
```

## 💡 Tips

- Klik op de navigatie pills voor smooth scroll
- Hover over grafieken voor gedetailleerde data
- Klik op persona kaarten voor interactie
- Open browser console voor data debugging (`window.lommelData`)

## 📞 Contact & Support

Voor vragen over de data of dashboard functionaliteit:
- **Stad Lommel**: kristel.bosmans@lommel.be
- **Project Data**: Rapport Toerisme Lommel (november 2023)

---

**Gebouwd met ❤️ voor Lommel Tourism**

*"Pure Energie - Zand, Glas, Natuur"*
