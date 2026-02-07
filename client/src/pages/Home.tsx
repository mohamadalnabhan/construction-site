import { motion } from "framer-motion";
import { 
  Building2, 
  Ruler, 
  Hammer, 
  ClipboardCheck, 
  CheckCircle2, 
  ShieldCheck, 
  Search,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Linkedin
} from "lucide-react";
import Navbar from "@/components/Navbar";
import SectionHeader from "@/components/SectionHeader";
import ContactForm from "@/components/ContactForm";
import { Button } from "@/components/ui/button";

export default function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* Construction site sunset background */}
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop" 
            alt="Construction Site Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        <div className="container-padding relative z-10 text-center text-white pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 border border-accent text-accent rounded-full text-xs font-bold tracking-[0.2em] uppercase mb-6 bg-black/20 backdrop-blur-sm">
              Premium Construction Services
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold uppercase leading-tight mb-6 text-shadow">
              Building Your Vision,<br />
              <span className="text-accent">Laying the Foundation</span><br />
              For Tomorrow
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-200 mb-10 font-light leading-relaxed">
              We specialize in commercial and residential construction with an unwavering commitment to quality, safety, and timely delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-accent text-primary hover:bg-accent/90 font-bold text-lg px-8 py-6 uppercase tracking-wider rounded-none"
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Get a Free Quote
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-primary font-bold text-lg px-8 py-6 uppercase tracking-wider rounded-none bg-transparent"
                onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
              >
                View Our Work
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-white">
        <div className="container-padding">
          <SectionHeader 
            title="Our Expertise" 
            subtitle="Comprehensive Services" 
          />

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              {
                icon: <Building2 className="w-10 h-10" />,
                title: "Custom Home Building",
                desc: "Crafting dream homes from the ground up with premium materials and personalized design."
              },
              {
                icon: <Building2 className="w-10 h-10" />, 
                title: "Commercial Construction",
                desc: "Scalable solutions for offices, retail spaces, and industrial facilities built for business."
              },
              {
                icon: <Hammer className="w-10 h-10" />,
                title: "Renovation & Remodeling",
                desc: "Transforming existing spaces with modern upgrades while preserving structural integrity."
              },
              {
                icon: <ClipboardCheck className="w-10 h-10" />,
                title: "Project Management",
                desc: "End-to-end oversight ensuring your project stays on time, on budget, and up to code."
              }
            ].map((service, index) => (
              <motion.div 
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 }
                }}
                className="group p-8 border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-xl hover:border-accent/30 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-0 bg-accent group-hover:h-full transition-all duration-300" />
                <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-accent transition-colors mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-primary">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{service.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section id="projects" className="py-24 bg-gray-900 text-white">
        <div className="container-padding">
          <SectionHeader 
            title="Featured Projects" 
            subtitle="Our Portfolio" 
            light={true}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                img: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop", // Modern Villa
                title: "Verdant Villa",
                cat: "Residential"
              },
              {
                img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop", // Skyscraper
                title: "Skyline Offices",
                cat: "Commercial"
              },
              {
                img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop", // Modern Interior
                title: "Modern Residential",
                cat: "Renovation"
              }
            ].map((project, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="group relative h-[400px] overflow-hidden cursor-pointer"
              >
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute bottom-0 left-0 w-full p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-accent text-xs font-bold uppercase tracking-widest mb-2 block">
                    {project.cat}
                  </span>
                  <h3 className="text-2xl text-white font-display uppercase tracking-wide">
                    {project.title}
                  </h3>
                  <div className="h-0.5 w-0 bg-accent group-hover:w-full transition-all duration-500 mt-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why-us" className="py-24 bg-gray-50">
        <div className="container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp}>
              <SectionHeader 
                title="Why Choose Apex Construct" 
                subtitle="The Apex Advantage" 
                centered={false}
              />
              <p className="text-lg text-muted-foreground mb-8">
                With over 25 years of experience in the construction industry, we have built a reputation for excellence, integrity, and innovation. We don't just build structures; we build lasting relationships.
              </p>
              
              <div className="space-y-6">
                {[
                  {
                    icon: <ShieldCheck className="w-6 h-6 text-accent" />,
                    title: "Quality & Safety First",
                    desc: "Rigorous safety protocols and premium materials for lasting results."
                  },
                  {
                    icon: <Ruler className="w-6 h-6 text-accent" />,
                    title: "Precision Engineering",
                    desc: "Attention to detail in every measurement and structural element."
                  },
                  {
                    icon: <Search className="w-6 h-6 text-accent" />,
                    title: "Transparent Process",
                    desc: "Clear communication and timeline updates throughout the project."
                  }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1 bg-primary/5 p-3 rounded-full h-fit">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-primary mb-2">{item.title}</h4>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[600px] hidden lg:block"
            >
              <div className="absolute inset-0 bg-primary/10 -rotate-6 transform rounded-3xl" />
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop" 
                alt="Construction Worker" 
                className="absolute inset-0 w-full h-full object-cover rounded-xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
              />
              <div className="absolute -bottom-8 -left-8 bg-accent p-8 rounded-lg shadow-xl max-w-xs">
                <p className="text-5xl font-display font-bold text-primary mb-2">25+</p>
                <p className="text-primary font-bold uppercase tracking-wide">Years of Excellence</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-white relative">
        <div className="container-padding">
          <SectionHeader 
            title="Start Your Project" 
            subtitle="Get In Touch" 
          />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 shadow-2xl rounded-2xl overflow-hidden bg-white">
            {/* Contact Info Side */}
            <div className="lg:col-span-2 bg-primary p-12 text-white flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-display mb-8 text-white">Contact Information</h3>
                <p className="text-white/80 mb-12">
                  Ready to bring your vision to life? Contact us today for a free consultation and quote.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-accent mt-1" />
                    <div>
                      <p className="font-bold text-lg mb-1">Our Location</p>
                      <p className="text-white/70 text-sm">123 Construction Ave, Suite 100<br />Building City, ST 12345</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-accent mt-1" />
                    <div>
                      <p className="font-bold text-lg mb-1">Phone Number</p>
                      <p className="text-white/70 text-sm">+1 (555) 123-4567</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-accent mt-1" />
                    <div>
                      <p className="font-bold text-lg mb-1">Email Address</p>
                      <p className="text-white/70 text-sm">info@apexconstruct.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <p className="font-bold mb-4 uppercase text-xs tracking-widest">Follow Us</p>
                <div className="flex gap-4">
                  {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                    <a key={i} href="#" className="bg-white/10 p-2 rounded-full hover:bg-accent hover:text-primary transition-all">
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form Side */}
            <div className="lg:col-span-3 p-8 lg:p-12 bg-gray-50">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-12 border-t border-white/10">
        <div className="container-padding">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="bg-accent p-1.5 rounded-lg">
                <HardHat className="h-5 w-5 text-primary" />
              </div>
              <span className="font-display font-bold text-xl tracking-tighter uppercase">
                Apex<span className="text-accent">Construct</span>
              </span>
            </div>
            
            <p className="text-white/50 text-sm">
              &copy; {new Date().getFullYear()} Apex Construct Inc. All rights reserved.
            </p>

            <div className="flex gap-6 text-sm text-white/70">
              <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
