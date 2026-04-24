import konfineLogo from "@/assets/konfine-logo.jpeg";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Companies", href: "#companies" },
    { label: "Contact", href: "#contact" },
  ];

  const companies = [
    { label: "KonfineHR", href: "https://konfinehr.in" },
    { label: "Tricovia", href: "https://www.tricovia.com" },
    { label: "Konfine Healthcare", href: "#" },
    { label: "Kowfresh", href: "#" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="section-container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="p-3 bg-white/10 backdrop-blur-sm rounded-xl inline-block mb-6">
              <img 
                src={konfineLogo} 
                alt="Konfine" 
                className="h-12 w-auto"
              />
            </div>
            <p className="text-primary-foreground/70 max-w-md mb-6">
              A diversified holding company with a portfolio spanning multiple industries, 
              committed to building businesses that inspire growth and innovation.
            </p>
            <div className="text-sm text-primary-foreground/50">
              <p>GST: 36AALCK5894L1ZN</p>
              <p className="mt-1">Banjara Hills, Hyderabad, Telangana - 500034</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Companies */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6">Our Companies</h4>
            <ul className="space-y-3">
              {companies.map((company) => (
                <li key={company.label}>
                  <a
                    href={company.href}
                    target={company.href.startsWith("http") ? "_blank" : undefined}
                    rel={company.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-primary-foreground/70 hover:text-secondary transition-colors"
                  >
                    {company.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Left */}
          <p className="text-primary-foreground/50 text-sm">
            © {currentYear} Konfine Private Limited. All rights reserved.
          </p>

          {/* Center - Your Branding */}
          <p className="text-primary-foreground/60 text-sm text-center">
            Developed & Maintained by{" "}
            <a
              href="https://www.immensesol.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary font-medium hover:underline"
            >
              Immense Solutions
            </a>
          </p>

          {/* Right */}
          <div className="flex items-center gap-6 text-sm text-primary-foreground/50">
            <a href="#" className="hover:text-secondary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-secondary transition-colors">
              Terms of Service
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;