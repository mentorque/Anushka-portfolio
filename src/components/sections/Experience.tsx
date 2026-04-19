import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import ScrollStack, { ScrollStackItem } from '@/components/ScrollStack';

const experiences = [
  {
    title: 'Data Analyst',
    company: 'SynccIT Solution Pvt Ltd, Mumbai, India',
    period: 'April 2021 – December 2022',
    highlights: [
      'Boosted stakeholder decision-making by 30% with interactive Power BI dashboards visualising engagement and revenue trends',
      'Increased user retention by 15% via data storytelling insights on customer behaviour',
      'Enhanced campaign ROI by 12% by collaborating with the marketing team to produce visual performance reports from data points',
      'Cut manual reporting time by 30% by automating recurring reports and data summaries with Python (Pandas) and LLM-based scripts',
      'Processed and validated 50,000+ records using SQL within a 5-member team, ensuring accurate datasets for reliable dashboard insights',
      'Improved data reliability and reporting quality by cleaning and transforming datasets',
      'Enabled trend analysis for non-technical teams by transforming complex data into charts and KPIs'
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="pt-24 pb-12 relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-4">
            <span className="text-gradient">Work Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body">
            Analytics, dashboards, and automation that improved engagement, retention, and reporting efficiency.
          </p>
        </motion.div>

        <ScrollStack
          useWindowScroll={true}
          itemDistance={40}
          itemStackDistance={10}
          stackPosition="35%"
          scaleEndPosition="25%"
          baseScale={0.96}
          itemScale={0.01}
          rotationAmount={0}
          blurAmount={0}
          className="max-w-4xl mx-auto"
        >
          {experiences.map((exp, index) => (
            <ScrollStackItem key={index}>
              <div className="glass-card rounded-2xl p-6 sm:p-8 hover-lift relative overflow-hidden" style={{ background: 'hsl(var(--card) / 0.98)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}>
                {/* Gradient border effect on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/25 via-primary/15 to-transparent" />
                
                <div className="relative z-10 flex flex-col">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-lg bg-primary/10 border border-primary/30">
                          <Briefcase className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-display font-semibold text-foreground">
                          {exp.title}
                        </h3>
                      </div>
                      <p className="text-primary font-medium">{exp.company}</p>
                    </div>
                    
                    <div className="flex items-center gap-2 text-muted-foreground shrink-0">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-body">{exp.period}</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-3 flex-grow mt-2">
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex gap-3 text-muted-foreground font-body text-sm sm:text-base">
                        <span className="text-primary mt-1.5 shrink-0">▹</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
};

export default Experience;
