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
    title: 'Freelance – Automation & Workflow Spécialiste (n8n)',
    organization: 'Freelance',
    location: 'Safaqis, Tunisia',
    period: 'Août 2025 - Présent',
    description: [
      'Conception et automatisation de workflows avec n8n pour des processus métiers',
      'Intégration de services via APIs REST et Webhooks',
      'Synchronisation de données entre Google Sheets, Gmail, Telegram, WhatsApp',
      'Mise en place de notifications automatiques et de rapports',
      'Gestion des erreurs, tests et optimisation des workflows',
      'Documentation technique et accompagnement des utilisateurs',
    ],
    skills: ['n8n', 'APIs REST', 'Webhooks', 'Google Workspace', 'Automation'],
  },
  {
    type: 'work',
    title: 'Freelance Web & Digital Solutions',
    organization: 'Freelance',
    location: 'Safaqis, Tunisia',
    period: 'Janvier 2025 - Présent',
    description: [
      'Création de sites web vitrines et dynamiques avec WordPress',
      'Personnalisation de thèmes et optimisation SEO de base',
      'Intégration de formulaires, systèmes de contact et automatisations simples',
      'Maintenance, mises à jour et sécurisation des sites web',
    ],
    skills: ['WordPress', 'HTML/CSS', 'JavaScript', 'SEO'],
  },
  {
    type: 'work',
    title: 'Développeur d\'applications Android',
    organization: 'Freelance',
    location: 'Sfax, Tunisia',
    period: 'Septembre 2024 - Octobre 2025',
    description: [
      'Développement de l\'application mobile Sokari avec Android Studio',
      'Application permettant d\'enregistrer les mesures quotidiennes de glycémie',
      'Mise en place de statistiques détaillées et fonctions de suivi',
      'Conception d\'une interface utilisateur intuitive',
      'Optimisation des performances pour une expérience fluide',
    ],
    skills: ['Android Studio', 'Java/Kotlin', 'SQLite', 'UI/UX'],
  },
  {
    type: 'work',
    title: 'Stagiaire - Développement d\'applications multiplateformes',
    organization: 'All Tech Company',
    location: 'Djerba, Tunisia',
    period: 'Janvier 2024 - Juin 2024',
    description: [
      'Création d\'une application multiplateforme pour la restauration et l\'hôtellerie',
      'Développement front-end avec Ionic et Angular',
      'Développement back-end avec .NET Core',
      'Collaboration avec l\'équipe pour recueillir les besoins',
      'Tests des fonctionnalités et intégration des retours utilisateurs',
    ],
    skills: ['Ionic', 'Angular', '.NET Core', 'TypeScript'],
  },
  {
    type: 'education',
    title: 'Licence en Technologies de l\'Information',
    organization: 'Institut Supérieur des Études Technologiques',
    location: 'Djerba, Tunisia',
    period: 'Septembre 2021 - Juillet 2024',
    description: [
      'Spécialisation: Multimédia et Développement Web',
      'Formation complète en développement web et mobile',
      'Projets pratiques en équipe et individuels',
    ],
  },
  {
    type: 'education',
    title: 'Baccalauréat Sciences Techniques',
    organization: 'Lycée Alaahd Aljadid',
    location: 'Sfax, Tunisia',
    period: 'Septembre 2017 - Juillet 2021',
    description: [
      'Obtention du baccalauréat avec succès',
      'Spécialisation en sciences techniques',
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
            Une timeline de mon évolution professionnelle, de mes débuts à mes projets actuels.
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

        {/* Download Resume CTA */}
        <div className="mt-16 text-center reveal">
          <a
            href="/CV_Adam_Naser.pdf"
            download
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white bg-primary rounded-full hover:bg-primary/90 transition-all hover:scale-105 glow"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Télécharger mon CV
          </a>
        </div>
      </div>
    </section>
  );
}
