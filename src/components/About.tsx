import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Users, TrendingUp, Award } from "lucide-react";
const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px"
  });
  const values = [{
    icon: Target,
    title: "Vision",
    description: "To be the leading multi-sector business conglomerate in India, driving innovation and excellence across industries."
  }, {
    icon: Users,
    title: "People First",
    description: "We believe in nurturing talent and creating opportunities for growth across all our ventures."
  }, {
    icon: TrendingUp,
    title: "Growth",
    description: "Continuous expansion through strategic investments and sustainable business practices."
  }, {
    icon: Award,
    title: "Excellence",
    description: "Committed to delivering exceptional quality and service in every sector we operate."
  }];
  return <section id="about" className="bg-muted/30 py-[20px]" ref={ref}>
      <div className="section-container">
        {/* Section Header */}
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={isInView ? {
        opacity: 1,
        y: 0
      } : {}} transition={{
        duration: 0.6
      }} className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary font-semibold tracking-wider uppercase text-sm">About Us</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-serif font-bold text-foreground">
            A Legacy of <span className="text-secondary">Innovation</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-lg">
            Konfine Private Limited is a diversified business conglomerate headquartered in Hyderabad, 
            Telangana. We operate through our sister companies across multiple sectors including 
            HR solutions, healthcare, beauty & wellness, and dairy products.
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => <motion.div key={value.title} initial={{
          opacity: 0,
          y: 30
        }} animate={isInView ? {
          opacity: 1,
          y: 0
        } : {}} transition={{
          duration: 0.6,
          delay: index * 0.1
        }} className="card-elevated p-8 text-center group">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                <value.icon className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                {value.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {value.description}
              </p>
            </motion.div>)}
        </div>

        {/* Stats */}
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={isInView ? {
        opacity: 1,
        y: 0
      } : {}} transition={{
        duration: 0.6,
        delay: 0.5
      }} className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[{
          value: "5",
          label: "Companies"
        }, {
          value: "5+",
          label: "Industries"
        }, {
          value: "100+",
          label: "Team Members"
        }, {
          value: "2025",
          label: "Established"
        }].map(stat => <div key={stat.label} className="text-center">
              <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-muted-foreground text-sm uppercase tracking-wider">
                {stat.label}
              </div>
            </div>)}
        </motion.div>
      </div>
    </section>;
};
export default About;