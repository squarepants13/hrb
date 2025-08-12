import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, TrendingUp, Calendar, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import heroBg from "@/assets/hero-bg.jpg";
import networkingIcon from "@/assets/networking-icon.jpg";
import learningIcon from "@/assets/learning-icon.jpg";
import eventsIcon from "@/assets/events-icon.jpg";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section - ChatGPT 5 inspired minimal design */}
      <section className="relative pt-16 pb-20 overflow-hidden bg-gradient-aura">
        <div className="absolute inset-0 bg-gradient-subtle opacity-40"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight text-foreground">
              Empowering HR Professionals
              <span className="block text-brand-teal/80">
                Across India
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-muted-foreground leading-relaxed">
              Join the largest community of HR professionals with over 60,000 members 
              from IT, Media, Manufacturing, and Startups.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button size="lg" className="text-lg px-8 py-4 bg-brand-teal hover:bg-brand-teal/90 backdrop-blur-sm">
                  Join the Community
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link to="/events">
                <Button size="lg" variant="outline" className="text-lg px-8 py-4 bg-white/10 backdrop-blur-sm border-white/30 hover:bg-white/20">
                  Explore Events
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Subtle floating aura elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-brand-teal/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-brand-navy/10 rounded-full blur-xl animate-pulse delay-300"></div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-glass-card backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-3xl font-bold text-brand-navy mb-2">60,000+</h3>
              <p className="text-gray-600">Active Members</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-white" size={32} />
              </div>
              <h3 className="text-3xl font-bold text-brand-navy mb-2">500+</h3>
              <p className="text-gray-600">Events Hosted</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-teal rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-white" size={32} />
              </div>
              <h3 className="text-3xl font-bold text-brand-navy mb-2">15+</h3>
              <p className="text-gray-600">Industry Sectors</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-brand-navy">Your Growth,</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-primary">Our Mission.</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              BEING HR is India's leading community for HR professionals, offering unmatched 
              opportunities to connect, learn, and grow. With over 60,000 members from industries 
              like IT, Media, Manufacturing, and Startups, we are redefining HR's role as a 
              strategic partner in business success.
            </p>
          </div>

          <div className="text-center mb-16">
            <p className="text-xl text-brand-navy font-semibold mb-4">
              Whether you're looking to expand your knowledge, learn new skills, connect with 
              other professionals, or create new business opportunities, BEING HR is the right partner for you.
            </p>
            <Link to="/about">
              <Button variant="accent" size="lg">
                Learn More About Us
                <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="text-brand-navy">What We </span>
            <span className="text-transparent bg-clip-text bg-gradient-primary">Offer</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Networking */}
            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-white/20 bg-gradient-glass-card backdrop-blur-md">
              <CardContent className="p-8 text-center">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden">
                  <img 
                    src={networkingIcon} 
                    alt="Networking" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold text-brand-navy mb-4">Networking</h3>
                <h4 className="text-lg font-semibold text-brand-teal mb-3">Networking Opportunities</h4>
                <p className="text-gray-600 leading-relaxed">
                  Connect with HR professionals in your city, participate in events, 
                  and join specialized WhatsApp groups.
                </p>
              </CardContent>
            </Card>

            {/* Learning */}
            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-white/20 bg-gradient-glass-card backdrop-blur-md">
              <CardContent className="p-8 text-center">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden">
                  <img 
                    src={learningIcon} 
                    alt="Learning" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold text-brand-navy mb-4">Learning</h3>
                <h4 className="text-lg font-semibold text-brand-teal mb-3">Learning & Development</h4>
                <p className="text-gray-600 leading-relaxed">
                  Stay updated through workshops, webinars, and curated content 
                  designed for HR professionals.
                </p>
              </CardContent>
            </Card>

            {/* Events */}
            <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-white/20 bg-gradient-glass-card backdrop-blur-md">
              <CardContent className="p-8 text-center">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden">
                  <img 
                    src={eventsIcon} 
                    alt="Events" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold text-brand-navy mb-4">Events</h3>
                <h4 className="text-lg font-semibold text-brand-teal mb-3">Exclusive Events</h4>
                <p className="text-gray-600 leading-relaxed">
                  Join HR conclaves, conferences, mock interview programs, 
                  and industry-leading panel discussions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your HR Career?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of HR professionals who are already part of our thriving community.
          </p>
          <Link to="/signup">
            <Button size="lg" className="bg-white text-brand-navy hover:bg-gray-100 text-lg px-8 py-4">
              Join BEING HR Today
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;