// Modifiez ces informations avec vos coordonnées et vos vrais liens.
export const profile = {
  name: 'Votre Nom',
  initials: 'VN',
  title: 'Data Analyst & Développeur Python / Web',
  location: 'France',
  email: 'votre.email@exemple.com',
  github: 'https://github.com/onlyartREB',
  linkedin: 'https://www.linkedin.com/in/VOTRE-PROFIL/',
  cv: '/cv.pdf', // Déposez votre CV dans public/cv.pdf
  intro: 'Je transforme les données en décisions et les idées en applications utiles.',
  about: 'Spécialisé en analyse de données et développement Python/Web, je conçois des outils qui automatisent les processus, structurent l’information et facilitent la prise de décision.'
}
export const skills = [
  { category: 'Data & BI', items: ['Python', 'SQL', 'Power BI', 'Excel avancé', 'ETL', 'Data visualisation', 'KPI & Reporting'] },
  { category: 'Développement', items: ['Django', 'React', 'JavaScript', 'HTML / CSS', 'API REST', 'Java'] },
  { category: 'Outils & méthodes', items: ['Git / GitHub', 'Docker', 'Selenium', 'Scraping', 'Agile / Scrum', 'UML'] }
]
export const projects = [
  {
    id: 'rfp', number: '01', category: 'Python · Automatisation', title: 'Plateforme de collecte RFP',
    description: 'Application web Django pour automatiser la collecte d’appels d’offres depuis plusieurs portails, centraliser les résultats et faciliter leur exploitation.',
    highlights: ['Scraping Selenium', 'Tableau de bord Django', 'Export Excel & alertes email'],
    tags: ['Python', 'Django', 'Selenium', 'SQL'], image: '/projects/rfp.png', github: '', demo: '', featured: true
  },
  {
    id: 'hospital', number: '02', category: 'Java · Simulation', title: 'Simulation hospitalière multi-agents',
    description: 'Simulation de l’arrivée et de l’orientation de patients vers plusieurs hôpitaux avec suivi de l’occupation des lits et de l’attente.',
    highlights: ['Agents autonomes JADE', 'Gestion des capacités', 'Indicateurs de performance'],
    tags: ['Java', 'JADE', 'Simulation', 'KPI'], image: '/projects/hospital.png', github: '', demo: '', featured: true
  },
  {
    id: 'future', number: '03', category: 'Data · À compléter', title: 'Votre prochain projet Data',
    description: 'Ajoutez ici une analyse de données avec un jeu de données, des indicateurs, une visualisation et des conclusions concrètes.',
    highlights: ['Problématique', 'Analyse exploratoire', 'Dashboard & recommandations'],
    tags: ['Python', 'SQL', 'Power BI'], image: '/projects/data.png', github: '', demo: '', featured: false
  }
  ,{
    id: 'transitflow', number: '04', category: 'Data · Mobilité', title: 'TransitFlow — Suivi des transports',
    description: 'Application de suivi des départs de transports publics suisses avec recherche de gares, horaires et indicateurs de retard en direct.',
    highlights: ['API REST de transports publics', 'Recherche et filtres', 'KPI sur les retards'],
    tags: ['React', 'API REST', 'Data'], image: '/projects/transitflow.png', github: 'https://github.com/onlyartREB/transitflow', demo: '', featured: true
  },
  {
    id: 'financescope', number: '05', category: 'Data · Visualisation', title: 'FinanceScope — Analyse financière',
    description: 'Tableau de bord interactif pour analyser des transactions CSV, filtrer les dépenses et visualiser les tendances et catégories.',
    highlights: ['Import / export CSV', 'KPI et graphiques', 'Analyse locale des données'],
    tags: ['React', 'Recharts', 'CSV'], image: '/projects/financescope.png', github: 'https://github.com/onlyartREB/financescope', demo: '', featured: true
  },
  {
    id: 'careertrack', number: '06', category: 'Web · Productivité', title: 'CareerTrack — Suivi de candidatures',
    description: 'Application de gestion des candidatures avec statuts, statistiques, recherche, édition et sauvegarde locale.',
    highlights: ['Gestion CRUD', 'Tableau de bord', 'Export CSV'],
    tags: ['React', 'JavaScript', 'LocalStorage'], image: '/projects/careertrack.png', github: 'https://github.com/onlyartREB/careertrack', demo: '', featured: true
  }

]
