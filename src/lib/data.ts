export const SALON = {
  name: "Salon Céline",
  tagline: "Beauté, cosmétique & soins",
  subtitle: "Votre nouveau salon de beauté à Bagnolet",
  address: "155 Rue Robespierre, 93170 Bagnolet",
  addressShort: "155 Rue Robespierre",
  city: "Bagnolet 93170",
  phone1: "07 52 62 63 45",
  phone2: "09 79 21 45 27",
  phone1Tel: "0752626345",
  phone2Tel: "0979214527",
  email: "contact@salon-celine.fr",
  instagram: "https://www.instagram.com/salon.celine.paris/",
  instagramHandle: "@salon.celine.paris",
  hours: "Tous les jours · 10h — 19h",
  hoursDetail: [
    { day: "Lundi", hours: "10h00 — 19h00" },
    { day: "Mardi", hours: "10h00 — 19h00" },
    { day: "Mercredi", hours: "10h00 — 19h00" },
    { day: "Jeudi", hours: "10h00 — 19h00" },
    { day: "Vendredi", hours: "10h00 — 19h00" },
    { day: "Samedi", hours: "10h00 — 19h00" },
    { day: "Dimanche", hours: "10h00 — 19h00" },
  ],
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=155+Rue+Robespierre+Bagnolet+93170",
  embedUrl: "https://www.google.com/maps?q=155+Rue+Robespierre+93170+Bagnolet&output=embed",
} as const;

export type ServiceItem = {
  name: string;
  duration?: string;
  price: string;
  description?: string;
};

export type ServiceCategory = {
  slug: "coiffure" | "esthetique" | "onglerie";
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  groups: { name: string; items: ServiceItem[] }[];
  highlights: string[];
  comingSoon?: boolean;
};

export const SERVICES: ServiceCategory[] = [
  {
    slug: "coiffure",
    title: "Coiffure",
    subtitle: "L'art de sublimer votre chevelure",
    description:
      "Une coiffure pensée comme une signature. Coupes contemporaines, couleurs sur-mesure, lissages premium et soins haute couture pour révéler la beauté naturelle de votre cheveu.",
    longDescription:
      "Notre équipe de coiffeurs passionnés crée des looks taillés sur mesure. Diagnostic capillaire en début de prestation, gestes experts, produits de salon de référence. Chaque rendez-vous est une parenthèse de bien-être pensée pour magnifier votre style.",
    highlights: [
      "Diagnostic capillaire personnalisé",
      "Produits L'Oréal Professionnel & Kérastase",
      "Coloristes formés aux dernières techniques",
      "Lissages keratine & brésilien sans formaldéhyde",
    ],
    groups: [
      {
        name: "Coupes & Brushings",
        items: [
          { name: "Coupe femme", duration: "45 min", price: "35 €", description: "Diagnostic, shampoing soin, coupe et coiffage" },
          { name: "Coupe homme", duration: "30 min", price: "22 €", description: "Coupe ciseau ou tondeuse, finition" },
          { name: "Coupe enfant (- 12 ans)", duration: "20 min", price: "15 €" },
          { name: "Brushing court", duration: "30 min", price: "25 €" },
          { name: "Brushing long", duration: "45 min", price: "35 €" },
          { name: "Coiffure mariée / soirée", duration: "1h", price: "À partir de 75 €", description: "Sur rendez-vous, essai inclus" },
        ],
      },
      {
        name: "Coloration & Mèches",
        items: [
          { name: "Couleur racines", duration: "1h15", price: "45 €" },
          { name: "Couleur complète", duration: "1h30", price: "65 €" },
          { name: "Balayage", duration: "2h", price: "À partir de 90 €" },
          { name: "Ombré / Tie & Dye", duration: "2h30", price: "À partir de 120 €" },
          { name: "Mèches complètes", duration: "2h30", price: "À partir de 110 €" },
          { name: "Patine / Gloss", duration: "30 min", price: "30 €" },
        ],
      },
      {
        name: "Lissages & Soins",
        items: [
          { name: "Lissage brésilien", duration: "3h", price: "À partir de 150 €" },
          { name: "Lissage tanin", duration: "2h30", price: "À partir de 130 €" },
          { name: "Lissage japonais", duration: "4h", price: "À partir de 200 €" },
          { name: "Soin Kérastase", duration: "30 min", price: "25 €" },
          { name: "Botox capillaire", duration: "1h30", price: "À partir de 80 €" },
        ],
      },
      {
        name: "Tresses & Extensions",
        items: [
          { name: "Tissage", duration: "2h", price: "À partir de 70 €" },
          { name: "Box braids", duration: "4h", price: "À partir de 120 €" },
          { name: "Twists", duration: "3h", price: "À partir de 90 €" },
          { name: "Extensions à chaud", duration: "3h", price: "Sur devis" },
          { name: "Pose de perruque (lace)", duration: "1h30", price: "À partir de 60 €" },
        ],
      },
    ],
  },
  {
    slug: "esthetique",
    title: "Esthétique",
    subtitle: "Soins du visage et du corps",
    description:
      "Soins visage, épilations, maquillages, modelages : une palette complète pensée pour votre bien-être. Cabines individuelles, ambiance feutrée, gestes experts.",
    longDescription:
      "Nos esthéticiennes vous accueillent dans des cabines pensées comme des cocons. Diagnostic peau, protocoles ciblés, marques de cosmétique professionnelle : chaque soin est une expérience sensorielle adaptée à vos besoins du moment.",
    highlights: [
      "Cabines individuelles & ambiance feutrée",
      "Cosmétiques professionnels haut de gamme",
      "Protocoles anti-âge, éclat & purifiant",
      "Diagnostic peau personnalisé",
    ],
    groups: [
      {
        name: "Soins du visage",
        items: [
          { name: "Soin éclat express", duration: "30 min", price: "35 €", description: "Démaquillage, gommage, masque, hydratation" },
          { name: "Soin signature Céline", duration: "1h", price: "65 €", description: "Soin complet personnalisé selon votre type de peau" },
          { name: "Soin anti-âge premium", duration: "1h15", price: "85 €" },
          { name: "Soin purifiant peau mixte", duration: "1h", price: "60 €" },
          { name: "Soin hydratation profonde", duration: "1h", price: "60 €" },
          { name: "Peeling enzymatique", duration: "45 min", price: "55 €" },
        ],
      },
      {
        name: "Épilations à la cire",
        items: [
          { name: "Sourcils", duration: "10 min", price: "10 €" },
          { name: "Lèvre / menton", duration: "10 min", price: "8 €" },
          { name: "Visage complet", duration: "20 min", price: "20 €" },
          { name: "Aisselles", duration: "15 min", price: "12 €" },
          { name: "Bras complets", duration: "20 min", price: "20 €" },
          { name: "Demi-jambes", duration: "20 min", price: "18 €" },
          { name: "Jambes complètes", duration: "30 min", price: "28 €" },
          { name: "Maillot classique", duration: "15 min", price: "15 €" },
          { name: "Maillot brésilien", duration: "20 min", price: "22 €" },
          { name: "Maillot intégral", duration: "25 min", price: "28 €" },
        ],
      },
      {
        name: "Maquillage & Regard",
        items: [
          { name: "Maquillage jour", duration: "30 min", price: "30 €" },
          { name: "Maquillage soirée", duration: "45 min", price: "45 €" },
          { name: "Maquillage mariée (essai inclus)", duration: "1h", price: "À partir de 90 €" },
          { name: "Rehaussement de cils", duration: "1h", price: "55 €" },
          { name: "Teinture cils", duration: "20 min", price: "15 €" },
          { name: "Teinture sourcils", duration: "15 min", price: "12 €" },
          { name: "Restructuration sourcils", duration: "20 min", price: "20 €" },
        ],
      },
      {
        name: "Modelages corps",
        items: [
          { name: "Modelage relaxant 30 min", duration: "30 min", price: "40 €" },
          { name: "Modelage relaxant 1h", duration: "1h", price: "70 €" },
          { name: "Modelage californien", duration: "1h15", price: "85 €" },
          { name: "Gommage corps", duration: "30 min", price: "45 €" },
          { name: "Rituel détox (gommage + modelage)", duration: "1h30", price: "110 €" },
        ],
      },
    ],
  },
  {
    slug: "onglerie",
    comingSoon: true,
    title: "Onglerie",
    subtitle: "Beauté des mains et des pieds",
    description:
      "Notre nouveau pôle onglerie ouvre prochainement au salon. Manucures, pédicures, poses semi-permanentes, gel et nail art : tout sera bientôt disponible.",
    longDescription:
      "L'onglerie arrive très bientôt au Salon Céline. Nous finalisons l'aménagement d'un espace dédié et l'arrivée d'une prothésiste ongulaire experte. Inscrivez-vous pour être prévenue de l'ouverture.",
    highlights: [
      "Hygiène irréprochable, instruments stérilisés",
      "Vernis OPI, Gelish & marques pro",
      "Nail art sur-mesure",
      "Capsules, gel, résine, polygel",
    ],
    groups: [
      {
        name: "Manucure",
        items: [
          { name: "Manucure express", duration: "30 min", price: "20 €", description: "Limage, cuticules, pose vernis classique" },
          { name: "Manucure complète", duration: "45 min", price: "30 €" },
          { name: "Pose vernis semi-permanent", duration: "45 min", price: "30 €" },
          { name: "Manucure + semi-permanent", duration: "1h", price: "40 €" },
          { name: "French manucure semi", duration: "1h", price: "45 €" },
          { name: "Dépose vernis semi", duration: "20 min", price: "10 €" },
        ],
      },
      {
        name: "Pose & Remplissage",
        items: [
          { name: "Pose gel sur ongles naturels", duration: "1h15", price: "40 €" },
          { name: "Pose gel + capsules", duration: "1h30", price: "50 €" },
          { name: "Pose résine / polygel", duration: "1h30", price: "50 €" },
          { name: "Pose chablon (extension)", duration: "1h45", price: "55 €" },
          { name: "Remplissage gel / résine", duration: "1h", price: "35 €" },
          { name: "Babyboomer / Ombré", duration: "1h45", price: "À partir de 55 €" },
        ],
      },
      {
        name: "Pédicure",
        items: [
          { name: "Beauté des pieds", duration: "45 min", price: "30 €", description: "Bain, ponçage, cuticules, hydratation" },
          { name: "Beauté des pieds + vernis", duration: "1h", price: "35 €" },
          { name: "Beauté des pieds + semi", duration: "1h15", price: "45 €" },
          { name: "Pédicure médicale", duration: "1h", price: "55 €" },
        ],
      },
      {
        name: "Nail Art & Finitions",
        items: [
          { name: "Nail art simple (par ongle)", price: "2 €" },
          { name: "Nail art élaboré (par ongle)", price: "À partir de 4 €" },
          { name: "Strass / pierres", price: "À partir de 1 €" },
          { name: "Effet chrome / mirror", price: "5 €" },
          { name: "Réparation ongle cassé", price: "5 €" },
        ],
      },
    ],
  },
];

export const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  {
    label: "Services",
    href: "/services",
    children: [
      { href: "/services/coiffure", label: "Coiffure" },
      { href: "/services/esthetique", label: "Esthétique" },
      { href: "/services/onglerie", label: "Onglerie" },
    ],
  },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/galerie", label: "Galerie" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
] as const;

export const TESTIMONIALS = [
  {
    name: "Sofia M.",
    rating: 5,
    text: "Un vrai coup de cœur. L'équipe est attentive, le salon est sublime et ma coloration n'a jamais été aussi belle. Je recommande à 200%.",
    service: "Balayage & coupe",
    date: "Il y a 2 semaines",
  },
  {
    name: "Aïcha R.",
    rating: 5,
    text: "Manucure semi-permanente parfaite, tenue impeccable plus de 3 semaines. La prothésiste a un vrai talent pour le nail art.",
    service: "Onglerie",
    date: "Il y a 1 mois",
  },
  {
    name: "Marie L.",
    rating: 5,
    text: "J'ai testé le soin signature, une vraie parenthèse. Ma peau était transformée en sortant. Hâte de revenir.",
    service: "Soin visage",
    date: "Il y a 3 jours",
  },
  {
    name: "Inès B.",
    rating: 5,
    text: "Le lissage brésilien a complètement changé mes cheveux. Plus de frisottis, brillance incroyable. Merci Céline !",
    service: "Lissage brésilien",
    date: "Il y a 1 semaine",
  },
  {
    name: "Karima D.",
    rating: 5,
    text: "Accueil chaleureux, salon impeccable, équipe professionnelle. C'est devenu mon adresse beauté de confiance.",
    service: "Coiffure & esthétique",
    date: "Il y a 2 mois",
  },
  {
    name: "Léa P.",
    rating: 5,
    text: "Maquillage mariée parfait, tenue toute la journée. L'esthéticienne a su sublimer mes traits avec naturel et élégance.",
    service: "Maquillage mariée",
    date: "Il y a 1 mois",
  },
];

export const STATS = [
  { value: "1500+", label: "Clientes fidèles" },
  { value: "4.9/5", label: "Note moyenne" },
  { value: "7/7", label: "Ouvert tous les jours" },
  { value: "30+", label: "Prestations" },
];

export const FAQ = [
  {
    q: "Comment prendre rendez-vous ?",
    a: "Trois options : utilisez notre chatbot en bas à droite, appelez-nous au 07 52 62 63 45 ou 09 79 21 45 27, ou remplissez le formulaire sur la page Réservation. Nous confirmons votre créneau dans l'heure.",
  },
  {
    q: "Quels sont vos horaires d'ouverture ?",
    a: "Nous sommes ouverts tous les jours, du lundi au dimanche, de 10h à 19h. Aucune fermeture hebdomadaire pour mieux vous servir.",
  },
  {
    q: "Acceptez-vous les paiements par carte ?",
    a: "Oui, nous acceptons les paiements en espèces, par carte bancaire, sans contact, et Apple Pay / Google Pay.",
  },
  {
    q: "Faites-vous des prestations à domicile ?",
    a: "Pour les mariages et événements, nous proposons des prestations à domicile sur devis. Contactez-nous pour en discuter.",
  },
  {
    q: "Avez-vous un parking à proximité ?",
    a: "Le salon est situé au 155 Rue Robespierre à Bagnolet. Stationnement en zone bleue dans la rue, parking public à 200 mètres. Métro Robespierre (ligne 9) à 5 minutes à pied.",
  },
  {
    q: "Proposez-vous des bons cadeaux ?",
    a: "Oui ! Nos bons cadeaux sont disponibles à partir de 30 € et personnalisables. Idéal pour offrir une parenthèse beauté à un proche. Demandez-les directement au salon.",
  },
  {
    q: "Quel est votre protocole d'hygiène ?",
    a: "Hygiène irréprochable : instruments stérilisés à chaque cliente, postes désinfectés entre chaque prestation, linge propre à usage unique pour chaque rendez-vous.",
  },
  {
    q: "Travaillez-vous tout type de cheveux ?",
    a: "Absolument. Notre équipe maîtrise tous types de cheveux : lisses, ondulés, bouclés, crépus, fins, épais, naturels ou colorés. Nous adaptons techniques et produits à votre nature capillaire.",
  },
];
