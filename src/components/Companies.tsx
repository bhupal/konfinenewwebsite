import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";

import konfinehrLogo from "@/assets/konfinehr-new-logo.png";
import tricoviaLogo from "@/assets/tricovia-logo.png";
import kowfreshLogo from "@/assets/kowfresh-new-logo.png";
import konfineClinicsLogo from "@/assets/konfine-clinics-logo.png";
import konfineFoodsLogo from "@/assets/konfine-foods-logo.png";

const Companies = () => {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
    margin: "-100px"
  });

  const companies = [
    {
      name: "KonfineHR",
      logo: konfinehrLogo,
      tagline: "HR Solutions & Staffing",
      description:
        "Comprehensive human resource solutions including recruitment, staffing, payroll management, and HR consulting services for businesses of all sizes.",
      website: "https://konfinehr.in",
      color: "from-primary/10 to-secondary/10",
      borderColor: "hover:border-secondary"
    },
   /*
      name: "Tricovia",
      logo: tricoviaLogo,
      tagline: "Hair • Skin • Laser",
      description:
        "Premium aesthetic and dermatological services offering advanced hair restoration, skin treatments, and laser therapy solutions.",
      website: "https://www.tricovia.com",
      color: "from-secondary/10 to-accent/10",
      borderColor: "hover:border-accent"
    */ 
    {
      name: "Konfine Clinics",
      logo: konfineClinicsLogo,
      tagline: "Healthcare Services",
      description:
        "Dedicated to providing quality healthcare solutions and medical services with a focus on accessibility and patient care excellence.",
      website: null,
      color: "from-primary/10 to-primary/5",
      borderColor: "hover:border-primary"
    },
    {
      name: "Konfine Foods & Marketing",
      logo: konfineFoodsLogo,
      tagline: "Food & Marketing Solutions",
      description:
        "Quality food products and comprehensive marketing services, delivering excellence in both culinary and promotional ventures.",
      website: null,
      color: "from-accent/10 to-accent/5",
      borderColor: "hover:border-accent"
    },
    {
      name: "Kowfresh",
      logo: kowfreshLogo,
      tagline: "Dairy Bliss in Every Drop",
      description:
        "Premium dairy products with a commitment to freshness, quality, and traditional values. Established 2025.",
      website: "https://kowfresh.in",
      color: "from-success/10 to-success/5",
      borderColor: "hover:border-success"
    }
  ];

  return (
    <section id="companies" className="py-24 bg-background" ref={ref}>
      <div className="section-container">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-secondary font-semibold tracking-wider uppercase text-sm">
            Our Portfolio
          </span>

          <p className="mt-6 text-muted-foreground text-lg">
            Our diverse portfolio of companies operates across multiple industries,
            each committed to excellence and innovation in their respective fields.
          </p>
        </motion.div>

        {/* Companies Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {companies.map((company, index) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.15
              }}
              className={`card-elevated overflow-hidden group ${company.borderColor} border-2 border-transparent transition-all duration-300`}
            >
              {/* Gradient Background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${company.color} opacity-50`}
              />

              <div className="relative p-6 sm:p-8">
                
                {/* ✅ RESPONSIVE LOGO FIX */}
                <div className="h-24 sm:h-32 md:h-44 mb-6 flex items-center justify-center overflow-hidden">
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="h-full w-auto max-w-full object-contain px-2 sm:px-4 md:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="space-y-3 text-center">
                  <p className="text-secondary font-medium text-sm">
                    {company.tagline}
                  </p>
                  <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                    {company.description}
                  </p>
                </div>

                {/* Website Link */}
                {company.website && (
                  <div className="text-center">
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-6 text-secondary font-medium hover:text-accent transition-colors group/link text-sm sm:text-base"
                    >
                      Visit Website
                      <ExternalLink
                        size={16}
                        className="group-hover/link:translate-x-1 transition-transform"
                      />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Companies;