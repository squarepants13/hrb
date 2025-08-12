import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, Clock, ArrowRight, ExternalLink } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Events = () => {
  const upcomingEvents = [
    {
      id: 1,
      title: "HR Technology Summit 2024",
      date: "2024-08-25",
      time: "09:00 AM - 06:00 PM",
      location: "Mumbai Convention Center",
      type: "Conference",
      attendees: 450,
      description: "Explore the latest HR technology trends and innovations shaping the future of work.",
      status: "upcoming"
    },
    {
      id: 2,
      title: "Strategic Workforce Planning Workshop",
      date: "2024-09-10",
      time: "02:00 PM - 05:00 PM",
      location: "Online Webinar",
      type: "Workshop",
      attendees: 200,
      description: "Learn advanced techniques for strategic workforce planning and talent management.",
      status: "upcoming"
    },
    {
      id: 3,
      title: "Leadership Development Conclave",
      date: "2024-09-28",
      time: "10:00 AM - 04:00 PM",
      location: "Delhi Business Hub",
      type: "Conclave",
      attendees: 350,
      description: "Connect with industry leaders and develop your leadership capabilities.",
      status: "upcoming"
    }
  ];

  const pastEvents = [
    {
      id: 4,
      title: "Employee Engagement Best Practices",
      date: "2024-07-15",
      time: "11:00 AM - 03:00 PM",
      location: "Bangalore Tech Park",
      type: "Seminar",
      attendees: 280,
      description: "Successful strategies for improving employee engagement and retention.",
      status: "completed"
    },
    {
      id: 5,
      title: "Digital HR Transformation",
      date: "2024-06-20",
      time: "09:30 AM - 05:30 PM",
      location: "Hyderabad Convention Center",
      type: "Conference",
      attendees: 520,
      description: "Complete guide to digitizing HR processes and improving efficiency.",
      status: "completed"
    }
  ];

  const handleRequestAttendance = (eventId: number, eventTitle: string) => {
    // This would typically generate a registration link and log the request
    alert(`Registration request for "${eventTitle}" has been logged. You will receive a registration link shortly.`);
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              HR Events & Conferences
            </h1>
            <p className="text-xl opacity-90 leading-relaxed">
              Join exclusive HR events, workshops, and conferences designed to accelerate 
              your professional growth and expand your network.
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-brand-navy mb-4">Upcoming Events</h2>
            <p className="text-lg text-gray-600">
              Don't miss out on these exciting opportunities to learn and network with fellow HR professionals.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-none bg-gradient-card">
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start mb-2">
                    <Badge className="bg-brand-teal text-white">{event.type}</Badge>
                    <Badge variant="outline" className="border-brand-gold text-brand-gold">
                      {event.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold text-brand-navy group-hover:text-brand-red transition-colors">
                    {event.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600 leading-relaxed">{event.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar size={16} className="mr-2 text-brand-teal" />
                      {new Date(event.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock size={16} className="mr-2 text-brand-teal" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin size={16} className="mr-2 text-brand-teal" />
                      {event.location}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Users size={16} className="mr-2 text-brand-teal" />
                      {event.attendees} Expected Attendees
                    </div>
                  </div>

                  <Button 
                    className="w-full mt-6" 
                    variant="hero"
                    onClick={() => handleRequestAttendance(event.id, event.title)}
                  >
                    Request Attendance
                    <ExternalLink className="ml-2" size={16} />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-brand-navy mb-4">Past Events</h2>
            <p className="text-lg text-gray-600">
              Look back at our successful events and the impact they've made on the HR community.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {pastEvents.map((event) => (
              <Card key={event.id} className="hover:shadow-lg transition-shadow border-none bg-white">
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary">{event.type}</Badge>
                    <Badge variant="outline" className="border-gray-400 text-gray-600">
                      {event.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold text-brand-navy">
                    {event.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600 leading-relaxed">{event.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Calendar size={16} className="mr-2 text-brand-teal" />
                      {new Date(event.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <MapPin size={16} className="mr-2 text-brand-teal" />
                      {event.location}
                    </div>
                    <div className="flex items-center">
                      <Clock size={16} className="mr-2 text-brand-teal" />
                      {event.time}
                    </div>
                    <div className="flex items-center">
                      <Users size={16} className="mr-2 text-brand-teal" />
                      {event.attendees} Attended
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Event Types Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-brand-navy mb-6">Types of Events We Host</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              From intimate workshops to large-scale conferences, we offer diverse event formats 
              to cater to different learning preferences and professional needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-2">Conferences</h3>
              <p className="text-gray-600">Large-scale industry gatherings with keynote speakers and networking.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-teal rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-2">Workshops</h3>
              <p className="text-gray-600">Hands-on learning sessions focused on specific skills and techniques.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <ArrowRight className="text-brand-navy" size={32} />
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-2">Conclaves</h3>
              <p className="text-gray-600">Strategic discussions with industry leaders and decision makers.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-2">Webinars</h3>
              <p className="text-gray-600">Online sessions for convenient learning from anywhere.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Events;