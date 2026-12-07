import { Briefcase, GraduationCap, Award, Calendar } from 'lucide-react';

interface Experience {
  type: 'work' | 'education' | 'achievement';
  title: string;
  organization: string;
  location: string;
  period: string;
  description: string[];
  skills?: string[];
}

const experiences: Experience[] = [
  {
    type: 'work',
    title: 'Spécialiste Automatisation & Workflows (n8n)',
    organization: 'Freelance',
    location: 'Sfax, Tunisie',
    period: 'Janvier 2025 – Janvier 2026',
    description: [
      'Conception de workflows métier avec n8n et intégration de services tiers via APIs REST et webhooks.',
      'Synchronisation des données avec Google Sheets, Gmail, Telegram et WhatsApp.',
      'Gestion des erreurs, tests, optimisation et documentation technique des automatisations.',
    ],
    skills: ['n8n', 'APIs REST', 'Webhooks', 'Google Workspace'],
  },
  {
    type: 'work',
    title: 'Développeur Web & Solutions Digitales',
    organization: 'Freelance',
    location: 'Sfax, Tunisie',
    period: 'Novembre 2024 – Décembre 2025',
    description: [
      'Création de sites vitrines et dynamiques WordPress avec thèmes personnalisés et SEO de base.',
      'Intégration de formulaires de contact et d’automatisations simples par email.',
      'Maintenance, mises à jour et sécurisation des sites web.',
    ],
    skills: ['WordPress', 'PHP', 'SEO', 'HTML/CSS'],
  },
  {
    type: 'work',
    title: 'Stagiaire Développeur Logiciel – Multicross',
    organization: 'All Tech Company',
    location: 'Djerba, Tunisie',
    period: 'Janvier 2024 – Juin 2024',
    description: [
      'Développement d’une application cross-platform pour la restauration et l’hôtellerie.',
      'Front-end Ionic/Angular et back-end .NET Core.',
      'Recueil des besoins, tests et intégration des retours utilisateurs.',
    ],
    skills: ['Ionic', 'Angular', '.NET Core', 'Agile'],
  },
  {
    type: 'work',
    title: 'Scrum Master',
    organization: 'Zrayeb Company',
    location: 'Djerba, Tunisie',
    period: 'Février 2023 – Mai 2023',
    description: [
      'Pilotage de la création d’un site web pour l’organisation d’événements.',
      'Gestion du backlog produit et animation des cérémonies Scrum.',
      'Collaboration avec les développeurs pour améliorer l’expérience utilisateur.',
    ],
    skills: ['Scrum', 'Backlog', 'UX', 'Communication'],
  },
  {
    type: 'education',
    title: 'Bachelor appliqué en Technologies de l’Information',
    organization: 'Institut Supérieur des Études Technologiques',
    location: 'Djerba, Tunisie',
    period: 'Septembre 2021 – Juillet 2024',
    description: [
      'Spécialité : Multimédia et Développement Web.',
      'Formation en développement web, applications mobiles, bases de données et travaux pratiques.',
    ],
  },
  {
    type: 'education',
    title: 'Baccalauréat – Sciences Techniques',
    organization: 'Lycée Alaahd Aljadid',
    location: 'Sfax, Tunisie',
    period: 'Septembre 2017 – Juillet 2021',
    description: [
      'Formation générale orientée sciences techniques.',
    ],
  },
];

const typeIcons = {
  work: Briefcase,
  education: GraduationCap,
  achievement: Award,
};

const typeColors = {
  work: 'from-cyan-500 to-cyan-600',
  education: 'from-blue-500 to-blue-600',
  achievement: 'from-yellow-500 to-orange-500',
};

const typeLabels = {
  work: 'Expérience Professionnelle',
  education: 'Formation',
  achievement: 'Certification',
};

export default function Experiences() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-block px-4 py-1.5 text-sm font-medium text-primary bg-primary/10 rounded-full mb-4">
            Expérience & Formation
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Mon Parcours Professionnel
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Une évolution du développement logiciel vers les solutions SaaS, e-commerce, ERP et l’automatisation.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500 via-blue-500 to-cyan-500/50 md:-translate-x-1/2" />

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const Icon = typeIcons[exp.type];
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={`${exp.title}-${index}`}
                  className={`relative flex items-start md:items-center gap-6 md:gap-0 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } reveal`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-background border-2 border-cyan-500 md:-translate-x-1/2 z-10" />

                  {/* Content Card */}
                  <div
                    className={`ml-12 md:ml-0 md:w-[45%] ${
                      isLeft ? 'md:pr-12' : 'md:pl-12'
                    }`}
                  >
                    <div className="p-6 glass rounded-2xl hover:bg-white/10 transition-all group">
                      {/* Header */}
                      <div className="flex items-start gap-4 mb-4">
                        <div
                          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${typeColors[exp.type]} flex items-center justify-center flex-shrink-0`}
                        >
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <span className="text-xs font-medium text-cyan-400 uppercase tracking-wider">
                            {typeLabels[exp.type]}
                          </span>
                          <h3 className="text-lg font-semibold text-foreground mt-1">
                            {exp.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {exp.organization}
                          </p>
                        </div>
                      </div>

                      {/* Meta */}
                      <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4" />
                          {exp.period}
                        </span>
                        <span>{exp.location}</span>
                      </div>

                      {/* Description */}
                      <ul className="space-y-2 mb-4">
                        {exp.description.map((item, i) => (
                          <li
                            key={i}
                            className="text-sm text-muted-foreground flex items-start gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>

                      {/* Skills */}
                      {exp.skills && (
                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 text-xs font-medium text-cyan-400 bg-cyan-400/10 rounded-lg"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
