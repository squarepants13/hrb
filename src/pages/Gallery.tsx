import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users, Eye } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<any>(null);

  const galleryImages = [
    {
      id: 1,
      title: "HR Tech Summit 2024 - Mumbai",
      description: "Industry leaders discussing the future of HR technology",
      event: "HR Tech Summit",
      date: "2024-03-15",
      location: "Mumbai",
      category: "Conference",
      attendees: 450,
      imageUrl: "/api/placeholder/600/400"
    },
    {
      id: 2,
      title: "Leadership Panel Discussion",
      description: "CEOs and CHROs sharing insights on strategic leadership",
      event: "Leadership Conclave",
      date: "2024-02-28",
      location: "Delhi",
      category: "Panel Discussion",
      attendees: 320,
      imageUrl: "/api/placeholder/600/400"
    },
    {
      id: 3,
      title: "Networking Session - Bangalore",
      description: "HR professionals connecting and sharing experiences",
      event: "Monthly Meetup",
      date: "2024-04-10",
      location: "Bangalore",
      category: "Networking",
      attendees: 180,
      imageUrl: "/api/placeholder/600/400"
    },
    {
      id: 4,
      title: "Workshop on Employee Engagement",
      description: "Hands-on training for improving workplace culture",
      event: "Skills Workshop",
      date: "2024-01-20",
      location: "Hyderabad",
      category: "Workshop",
      attendees: 150,
      imageUrl: "/api/placeholder/600/400"
    },
    {
      id: 5,
      title: "Awards Ceremony 2023",
      description: "Recognizing excellence in HR practices across industries",
      event: "Annual Awards",
      date: "2023-12-15",
      location: "Mumbai",
      category: "Awards",
      attendees: 600,
      imageUrl: "/api/placeholder/600/400"
    },
    {
      id: 6,
      title: "Digital HR Transformation Seminar",
      description: "Exploring digital tools and processes for modern HR",
      event: "Tech Seminar",
      date: "2024-03-05",
      location: "Pune",
      category: "Seminar",
      attendees: 220,
      imageUrl: "/api/placeholder/600/400"
    },
    {
      id: 7,
      title: "Women in HR Leadership Forum",
      description: "Celebrating women leaders and their contributions to HR",
      event: "Leadership Forum",
      date: "2024-03-08",
      location: "Chennai",
      category: "Forum",
      attendees: 280,
      imageUrl: "/api/placeholder/600/400"
    },
    {
      id: 8,
      title: "Startup HR Challenges Roundtable",
      description: "Addressing unique HR challenges in startup environments",
      event: "Roundtable Discussion",
      date: "2024-02-14",
      location: "Gurgaon",
      category: "Roundtable",
      attendees: 120,
      imageUrl: "/api/placeholder/600/400"
    },
    {
      id: 9,
      title: "Annual Conference 2023 - Group Photo",
      description: "All attendees of our flagship annual conference",
      event: "Annual Conference",
      date: "2023-11-25",
      location: "Mumbai",
      category: "Conference",
      attendees: 800,
      imageUrl: "/api/placeholder/600/400"
    }
  ];

  const categories = [
    "All", "Conference", "Workshop", "Networking", "Panel Discussion", 
    "Seminar", "Awards", "Forum", "Roundtable"
  ];

  const filteredImages = selectedCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openModal = (image: any) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Event Gallery
            </h1>
            <p className="text-xl opacity-90 leading-relaxed">
              Relive the moments from our exclusive HR events, conferences, and community gatherings 
              that have shaped the industry.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-brand-navy mb-2">50+</div>
              <p className="text-gray-600">Events Documented</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-brand-navy mb-2">10,000+</div>
              <p className="text-gray-600">Photos Captured</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-brand-navy mb-2">25+</div>
              <p className="text-gray-600">Cities Covered</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-brand-navy mb-2">60,000+</div>
              <p className="text-gray-600">Community Members</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "" : "hover:bg-brand-teal hover:text-white"}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredImages.map((image) => (
              <Card 
                key={image.id} 
                className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-none bg-gradient-card cursor-pointer overflow-hidden"
                onClick={() => openModal(image)}
              >
                <div className="relative">
                  <div className="h-64 bg-gradient-primary relative overflow-hidden">
                    {/* Placeholder for actual image */}
                    <div className="absolute inset-0 bg-gradient-secondary opacity-80"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Eye className="text-white" size={48} opacity={0.7} />
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-brand-teal text-white">{image.category}</Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-black/50 text-white px-2 py-1 rounded text-sm flex items-center">
                      <Users size={14} className="mr-1" />
                      {image.attendees}
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-brand-navy mb-2 group-hover:text-brand-red transition-colors">
                    {image.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {image.description}
                  </p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar size={14} className="mr-2 text-brand-teal" />
                      {new Date(image.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin size={14} className="mr-2 text-brand-teal" />
                      {image.location}
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-brand-navy font-semibold text-sm">{image.event}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Event Highlights */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-brand-navy mb-6">Event Highlights</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our events bring together the best minds in HR to share knowledge, build connections, 
              and drive the industry forward.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-2">Expert Speakers</h3>
              <p className="text-gray-600">
                Industry leaders and subject matter experts sharing their insights and experiences.
              </p>
            </div>
            
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-brand-teal rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-2">Regular Events</h3>
              <p className="text-gray-600">
                Monthly meetups, quarterly conferences, and annual celebrations across major cities.
              </p>
            </div>
            
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="text-brand-navy" size={32} />
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-2">Pan-India Presence</h3>
              <p className="text-gray-600">
                Events held in major business hubs including Mumbai, Delhi, Bangalore, and more.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Modal for image details */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div 
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-brand-navy mb-2">
                    {selectedImage.title}
                  </h2>
                  <Badge className="bg-brand-teal text-white">
                    {selectedImage.category}
                  </Badge>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={closeModal}
                >
                  ✕
                </Button>
              </div>
              
              <div className="h-96 bg-gradient-primary rounded-lg mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-secondary opacity-80"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Eye className="text-white" size={64} opacity={0.7} />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-brand-navy mb-2">Event Details</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Calendar size={16} className="mr-2 text-brand-teal" />
                      <span className="text-gray-600">
                        {new Date(selectedImage.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <MapPin size={16} className="mr-2 text-brand-teal" />
                      <span className="text-gray-600">{selectedImage.location}</span>
                    </div>
                    <div className="flex items-center">
                      <Users size={16} className="mr-2 text-brand-teal" />
                      <span className="text-gray-600">{selectedImage.attendees} Attendees</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-brand-navy mb-2">Description</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {selectedImage.description}
                  </p>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="font-semibold text-brand-navy">Event: {selectedImage.event}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Gallery;