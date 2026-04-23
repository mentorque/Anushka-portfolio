import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { GradientButton } from '@/components/ui/gradient-button';

type Certificate = {
  title: string;
  description: string;
  file?: string;
  image?: string;
  year?: string;
};

const certificates: Certificate[] = [
  {
    title: 'Google Data Analytics Professional Certificate',
    description: 'Data analysis foundations and SQL, spreadsheets, and data visualization.',
    image: 'Google Data Analytics Professional Certificate.jpeg',
    year: '2026',
  },
  {
    title: 'Python Basics',
    description: 'Python programming fundamentals.',
    image: 'Python Basics.jpeg',
    year: '2022',
  },
  {
    title: 'Introduction to Data Science',
    description: 'Data science concepts and methodologies.',
    url: 'https://www.credly.com/badges/5132288d-c115-473d-bc7d-a5c8b5119f03',
    year: '2025',
  },
  {
    title: 'The Complete AI Guide',
    description: 'Comprehensive AI concepts and practical applications.',
    file: 'The Complete AI Guide.pdf',
  },
  {
    title: 'The Complete Financial Analyst Course',
    description: 'Financial analysis skills and modelling fundamentals.',
    file: 'The Complete Financial Analyst Course.pdf',
  },
  {
    title: 'Six Sigma Foundations',
    description: 'Process improvement and quality foundations.',
    file: 'CertificateOfCompletion_Six Sigma Foundations (3).pdf',
  },
];

const getCertificateLink = (cert: Certificate) => {
  if (cert.file) return `/certificates/${encodeURIComponent(cert.file)}`;
  if (cert.image) return `/certificates/${encodeURIComponent(cert.image)}`;
  if (cert.url) return cert.url;
  return '#';
};

const Certificates = () => {
  return (
    <section id="certificates" className="py-24 relative bg-gradient-subtle">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-4">
            <span className="text-gradient">Certificates</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body">
            Professional certifications. Open each PDF or link to verify details.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              <div className="glass-card rounded-2xl p-6 h-full hover-lift flex flex-col relative overflow-hidden group">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-primary/10 border border-primary/30 group-hover:bg-primary/20 transition-colors shrink-0">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-display font-semibold text-foreground leading-snug">
                      {cert.title}
                    </h3>
                    {cert.year && (
                      <p className="text-primary text-sm font-medium mt-1">
                        {cert.year}
                      </p>
                    )}
                    <p className="text-muted-foreground text-sm font-body mt-2">
                      {cert.description}
                    </p>
                  </div>
                </div>
                <div className="mt-auto pt-4">
                  <GradientButton variant="variant" size="sm" className="w-full" asChild>
                    <a
                      href={getCertificateLink(cert)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View certificate
                    </a>
                  </GradientButton>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
