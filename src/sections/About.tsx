import { Code2, Globe, Zap, Smartphone } from 'lucide-react';

const stats = [
  { value: '3+', label: 'Années d\'expérience' },
  { value: '20+', label: 'Projets réalisés' },
  { value: '15+', label: 'Clients satisfaits' },
  { value: '100%', label: 'Satisfaction client' },
];

const services = [
  {
    icon: Globe,
    title: 'WordPress Development',
    description: 'Création de sites web vitrines et dynamiques avec WordPress, personnalisation de thèmes et optimisation SEO.',
  },
  {
    icon: Zap,
    title: 'Automation n8n',
    description: 'Conception et automatisation de workflows, intégration d\'APIs REST et Webhooks pour optimiser les processus métiers.',
  },
  {
    icon: Smartphone,
    title: 'Applications Mobiles',
    description: 'Développement d\'applications Android avec Android Studio et applications multiplateformes avec Ionic/Flutter.',
  },
  {
    icon: Code2,
    title: 'Full-Stack Development',
    description: 'Développement web complet avec React, Angular, Node.js et .NET Core pour des solutions robustes.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-block px-4 py-1.5 text-sm font-medium text-primary bg-primary/10 rounded-full mb-4">
            À Propos de Moi
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Passionné par les
            <span className="text-gradient"> Solutions Digitales</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Développeur orienté solutions digitales, spécialisé dans la création de sites performants et l'automatisation des processus.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Image/Visual Side */}
          <div className="reveal-left">
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative aspect-square max-w-md mx-auto lg:mx-0">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl rotate-6 opacity-50" />
                <div className="relative h-full bg-card rounded-3xl border border-border overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20" />
                  <div className="h-full flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-32 h-32 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                        <span className="text-5xl font-bold text-white">AN</span>
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">Adam Naser</h3>
                      <p className="text-muted-foreground">Développeur WordPress & n8n</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 md:bottom-8 md:-right-8 p-4 glass rounded-2xl animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                    <Zap className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Automation</p>
                    <p className="text-xs text-muted-foreground">Expert n8n</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content Side */}
          <div className="reveal-right">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              Je conçois et développe des solutions digitales qui font la différence
            </h3>
            <div className="space-y-4 text-muted-foreground mb-8">
              <p>
                Diplômé en Technologies de l'Information spécialité Multimédia et Développement Web, j'ai acquis une solide expertise dans le développement web et mobile, ainsi que dans l'automatisation des processus métiers.
              </p>
              <p>
                Mon approche combine expertise technique et créativité. Je crois que les meilleures solutions ne se contentent pas de fonctionner - elles optimisent réellement les processus et améliorent la productivité.
              </p>
              <p>
                Spécialisé en <strong className="text-foreground">WordPress</strong> pour la création de sites web performants et en <strong className="text-foreground">n8n</strong> pour l'automatisation des workflows, j'accompagne mes clients de la conception à la mise en production.
              </p>
            </div>

            {/* Skills Tags */}
            <div className="flex flex-wrap gap-2">
              {['WordPress', 'n8n', 'React', 'Angular', 'Node.js', 'Ionic', 'Android Studio', '.NET Core', 'Flutter'].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm font-medium text-muted-foreground bg-muted rounded-lg border border-border hover:border-cyan-500/50 hover:text-cyan-400 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="reveal p-6 md:p-8 glass rounded-2xl text-center"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <p className="text-3xl md:text-4xl font-bold text-gradient mb-2">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Services */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-10 reveal">
            Mes Services
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="reveal-scale group p-6 glass rounded-2xl hover:bg-white/10 transition-all hover:-translate-y-2"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4 group-hover:bg-cyan-500/30 transition-colors">
                  <service.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">{service.title}</h4>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
