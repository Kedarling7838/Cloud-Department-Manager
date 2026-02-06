import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { 
  Cloud, 
  ShieldCheck, 
  Server, 
  ArrowRight, 
  Lock, 
  Users, 
  Database 
} from "lucide-react";

export default function Home() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-white selection:bg-primary/20">
      {/* Navigation */}
      <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-primary/10 p-2 rounded-lg">
                <Cloud className="w-6 h-6 text-primary" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-gray-900">
                SecureCloud
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button className="font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all">
                  Login to Portal
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden pt-16 pb-24 lg:pt-32">
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-tr from-blue-50 to-cyan-50 rounded-full blur-3xl -z-10 opacity-60" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>Enterprise-Grade Data Isolation</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold text-gray-900 tracking-tight leading-tight">
              Cloud Privacy for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                Modern Institutions
              </span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-xl text-gray-600 leading-relaxed">
              Experience true data isolation across departments. 
              Role-based access control meets advanced encryption for academics, finance, and exams.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/login">
                <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
                  Access Portal <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-2">
                View Documentation
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="bg-gray-50 py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Architecture of Trust
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our system ensures that sensitive data stays within its designated department, 
              providing complete isolation and security.
            </p>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Lock,
                title: "Role-Based Access",
                desc: "Granular permissions ensure users only access what they need. Finance can't see Exams, and vice versa."
              },
              {
                icon: Database,
                title: "Data Isolation",
                desc: "Separate logical storage containers for each department prevent data leakage and cross-contamination."
              },
              {
                icon: Users,
                title: "Multi-Department",
                desc: "Scalable architecture supporting unlimited departments with custom security policies and workflows."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i} 
                variants={item}
                className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg shadow-gray-200/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-70">
            <Cloud className="w-5 h-5" />
            <span className="font-semibold">SecureCloud Systems</span>
          </div>
          <p className="text-sm text-gray-500">
            © 2024 Cloud Computing Project. GM University, FCIT – MCA.
          </p>
        </div>
      </footer>
    </div>
  );
}
