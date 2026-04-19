import { motion } from 'framer-motion';
import { BarChart3, Activity, HeartPulse } from 'lucide-react';

const projects = [
  {
    title: 'Netflix Content Analysis and Trends Dashboard',
    subtitle: 'Power BI',
    period: '',
    description:
      'Built an interactive Power BI dashboard to analyse Netflix content—genres, ratings, release trends, and global distribution—across 8,700+ titles.',
    highlights: [
      'Designed visuals and filters for exploration by region, type, and time period',
      'Surfaced content and audience patterns to support data-driven storytelling'
    ],
    tags: ['Power BI', 'EDA', 'Dashboards', 'Entertainment'],
    icon: BarChart3
  },
  {
    title: 'Covid-19 Prediction',
    subtitle: 'Time-series forecasting',
    period: '',
    description:
      'Implemented advanced time-series forecasting using ARIMA models to predict case trends with 89% accuracy, supporting public health policy and resource planning.',
    highlights: [
      'Applied ARIMA to historical case data for forward-looking trend signals',
      'Framed outputs for decision-makers balancing accuracy and interpretability'
    ],
    tags: ['ARIMA', 'Time Series', 'Forecasting', 'Python/R'],
    icon: Activity
  },
  {
    title: 'Cardiovascular Disease (CVD) Prediction',
    subtitle: 'Ensemble modelling',
    period: '',
    description:
      'Built ensemble models combining regression and tree-based methods to reach ~85% accuracy in flagging high-risk individuals, with feature importance for clinical context.',
    highlights: [
      'Compared model stacks to balance sensitivity and specificity',
      'Highlighted drivers of risk to inform preventive care discussions'
    ],
    tags: ['Machine Learning', 'Healthcare', 'Ensemble', 'Feature Importance'],
    icon: HeartPulse
  }
];

const Projects = () => {
  return (
    <section id="projects" className="pt-12 pb-24 relative bg-gradient-subtle">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-4">
            <span className="text-gradient">Featured Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body">
            Dashboards, forecasting, and predictive modelling across media analytics and healthcare use cases.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="glass-card rounded-2xl p-6 sm:p-8 h-full hover-lift flex flex-col relative overflow-hidden">
                {/* Top glow on hover */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4 gap-2">
                    <div className="p-3 rounded-xl bg-primary/10 border border-primary/30 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300 shrink-0">
                      <project.icon className="w-6 h-6 text-primary" />
                    </div>
                    {project.period ? (
                      <span className="text-xs text-muted-foreground font-body">{project.period}</span>
                    ) : null}
                  </div>

                  <h3 className="text-xl font-display font-semibold text-foreground mb-1">
                    {project.title}
                  </h3>
                  <p className="text-primary text-sm font-medium mb-3">{project.subtitle}</p>
                  
                  <p className="text-muted-foreground text-sm mb-4 font-body flex-grow">
                    {project.description}
                  </p>

                  <ul className="space-y-2 mb-4">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex gap-2 text-sm text-muted-foreground font-body">
                        <span className="text-primary shrink-0">✦</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-border">
                    {project.tags.map((tag, idx) => (
                      <span 
                        key={idx}
                        className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground font-body"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
