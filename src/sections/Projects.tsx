import { useState } from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

const projects: Project[] = [
  {
    title: 'SokkarCare - Diabetes Management Platform',
    description: 'Plateforme web moderne pour la gestion personnalisée de la santé diabétique. Suivi en temps réel de la glycémie, analytics avancées, et conseils adaptés à votre profil. Interface intuitive et recommandations basées sur les données.',
    image: 'gradient-1',
    tags: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://sokkar-care.vercel.app',
    githubUrl: 'https://github.com/adamnaser1/Sokkar-Care',
    featured: true,
  },
  {
    title: 'CaloCal - Smart Nutrition Tracker',
    description: 'Application IA pour le suivi intelligent des calories et macronutriments. Vision par IA pour la reconnaissance automatique des repas de la cuisine tunisienne et nord-africaine. Suivi nutritionnel avancé avec recommandations personnalisées.',
    image: 'gradient-2',
    tags: ['React TSX', 'Vite', 'Supabase', 'Vision AI', 'Tailwind CSS'],
    liveUrl: 'https://calocal-self.vercel.app',
    githubUrl: 'https://github.com/adamnaser1/CaloCal',
    featured: true,
  },
  {
    title: 'Developer Portfolio - WordPress',
    description: 'Portfolio professionnel vitrine créé avec WordPress. Showcasing pour un développeur avec design moderne, sections de services, projets, et formulaire de contact automatisé. Example de maîtrise de WordPress et design web.',
    image: 'gradient-3',
    tags: ['WordPress', 'PHP', 'JavaScript', 'WooCommerce', 'SEO'],
    liveUrl: 'https://dev-adam-portfolio.pantheonsite.io',
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    title: 'Sokari - Diabetes Management App',
    description: 'Application mobile Android pour le suivi quotidien de la glycémie, avec statistiques détaillées et fonctions de suivi pour une meilleure gestion du diabète.',
    image: 'gradient-4',
    tags: ['Android Studio', 'Java', 'SQLite', 'Material Design'],
    liveUrl: '#',
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    title: 'Hospitality Management System',
    description: 'Application multiplateforme pour la gestion de restaurants et hôtels, avec système de réservation, gestion des commandes et tableau de bord administrateur.',
    image: 'gradient-2',
    tags: ['Ionic', 'Angular', '.NET Core', 'TypeScript', 'SQL Server'],
    liveUrl: '#',
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    title: 'Workflow Automation Suite',
    description: 'Suite d\'automatisation n8n pour synchronisation de données entre Google Sheets, Gmail, Telegram et WhatsApp avec notifications automatiques.',
    image: 'gradient-3',
    tags: ['n8n', 'APIs REST', 'Webhooks', 'Google Workspace'],
    liveUrl: '#',
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    title: 'E-Commerce WordPress',
    description: 'Site e-commerce complet avec WordPress et WooCommerce, incluant paiement en ligne, gestion des stocks et optimisation SEO.',
    image: 'gradient-4',
    tags: ['WordPress', 'WooCommerce', 'PHP', 'JavaScript', 'SEO'],
    liveUrl: '#',
    githubUrl: 'https://github.com',
    featured: false,
  },
  {
    title: 'Business Portfolio Website',
    description: 'Site vitrine professionnel avec design moderne, formulaires de contact automatisés et intégration réseaux sociaux.',
    image: 'gradient-5',
    tags: ['WordPress', 'HTML/CSS', 'JavaScript', 'n8n'],
    liveUrl: '#',
    githubUrl: 'https://github.com',
    featured: false,
  },
  {
    title: 'Task Management Dashboard',
    description: 'Tableau de bord de gestion de tâches avec React, permettant le suivi des projets, assignation des tâches et rapports automatisés.',
    image: 'gradient-6',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: '#',
    githubUrl: 'https://github.com',
    featured: false,
  },
];

const gradients: Record<string, string> = {
  'gradient-1': 'from-red-500 to-pink-600',      // SokkarCare - Health/Medical
  'gradient-2': 'from-green-500 to-emerald-600',  // CaloCal - Nutrition/Health
  'gradient-3': 'from-purple-500 to-violet-600',  // WordPress Portfolio
  'gradient-4': 'from-cyan-500 to-blue-600',      // Sokari Android
  'gradient-5': 'from-rose-500 to-pink-600',      // Legacy
  'gradient-6': 'from-indigo-500 to-blue-600',    // Legacy
};

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'featured'>('all');

  const filteredProjects = filter === 'featured' 
    ? projects.filter(p => p.featured)
    : projects;

  return (
    <section id="projects" className="relative py-24 md:py-32">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-block px-4 py-1.5 text-sm font-medium text-primary bg-primary/10 rounded-full mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Mes Projets Récents
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Une sélection de mes réalisations, démontrant mes compétences en développement et automation.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-2 mb-12 reveal">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2.5 text-sm font-medium rounded-full transition-all ${
              filter === 'all'
                ? 'bg-primary text-white'
                : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            Tous les Projets
          </button>
          <button
            onClick={() => setFilter('featured')}
            className={`px-6 py-2.5 text-sm font-medium rounded-full transition-all ${
              filter === 'featured'
                ? 'bg-primary text-white'
                : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            En Vedette
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={project.title}
              className="reveal-scale group"
              style={{ transitionDelay: `${(index % 6) * 100}ms` }}
            >
              <div className="h-full glass rounded-2xl overflow-hidden hover:bg-white/10 transition-all hover:-translate-y-2 hover:glow">
                {/* Project Image */}
                <div className={`relative h-48 bg-gradient-to-br ${gradients[project.image]} overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-2 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <span className="text-2xl font-bold text-white">
                          {project.title.charAt(0)}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
                      aria-label="Voir le projet"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
                      aria-label="Voir le code"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs font-medium text-muted-foreground bg-muted rounded-lg"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-2.5 py-1 text-xs font-medium text-muted-foreground bg-muted rounded-lg">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More CTA */}
        <div className="mt-16 text-center reveal">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-foreground bg-secondary rounded-full hover:bg-secondary/80 transition-all hover:scale-105 border border-border"
          >
            <Github className="w-5 h-5" />
            Voir plus sur GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
