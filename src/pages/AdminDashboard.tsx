import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Calendar, FileText, Images, Users, LogOut, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const adminStatus = localStorage.getItem('isAdmin');
    if (adminStatus !== 'true') {
      navigate('/admin/login');
    } else {
      setIsAdmin(true);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    toast({
      title: "Logged out",
      description: "You have been logged out successfully",
    });
    navigate('/');
  };

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-aura relative">
      <div className="absolute inset-0 bg-gradient-subtle opacity-20"></div>
      
      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage BEING HR content and events</p>
          </div>
          <Button onClick={handleLogout} variant="outline" className="bg-white/70 backdrop-blur-sm">
            <LogOut className="mr-2" size={16} />
            Logout
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-glass-card backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Members</p>
                  <p className="text-2xl font-bold">60,000+</p>
                </div>
                <Users className="text-brand-teal" size={24} />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-glass-card backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Events</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
                <Calendar className="text-brand-navy" size={24} />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-glass-card backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Published Blogs</p>
                  <p className="text-2xl font-bold">25</p>
                </div>
                <FileText className="text-brand-gold" size={24} />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-glass-card backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Gallery Images</p>
                  <p className="text-2xl font-bold">150</p>
                </div>
                <Images className="text-brand-red" size={24} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content Management */}
        <Card className="bg-gradient-glass-card backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle>Content Management</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="events">
              <TabsList className="bg-white/50 backdrop-blur-sm">
                <TabsTrigger value="events">Events</TabsTrigger>
                <TabsTrigger value="blogs">Blogs</TabsTrigger>
                <TabsTrigger value="gallery">Gallery</TabsTrigger>
              </TabsList>
              
              <TabsContent value="events" className="mt-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Upcoming Events</h3>
                  <Button size="sm" className="bg-brand-teal hover:bg-brand-teal/90">
                    <Plus className="mr-2" size={16} />
                    Add Event
                  </Button>
                </div>
                <div className="space-y-3">
                  {[
                    { title: "HR Leadership Summit 2024", date: "2024-03-15", status: "upcoming" },
                    { title: "Digital Transformation Workshop", date: "2024-03-20", status: "published" },
                    { title: "Talent Acquisition Masterclass", date: "2024-04-01", status: "draft" }
                  ].map((event, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white/50 rounded-lg">
                      <div>
                        <h4 className="font-medium">{event.title}</h4>
                        <p className="text-sm text-muted-foreground">{event.date}</p>
                      </div>
                      <Badge variant={event.status === 'published' ? 'default' : 'secondary'}>
                        {event.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="blogs" className="mt-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Recent Blogs</h3>
                  <Button size="sm" className="bg-brand-navy hover:bg-brand-navy/90">
                    <Plus className="mr-2" size={16} />
                    New Blog
                  </Button>
                </div>
                <div className="space-y-3">
                  {[
                    { title: "Future of Remote Work in HR", author: "Shyam Kumar", status: "published" },
                    { title: "AI in Recruitment: Best Practices", author: "HR Team", status: "draft" },
                    { title: "Employee Wellbeing Strategies", author: "Wellness Committee", status: "review" }
                  ].map((blog, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white/50 rounded-lg">
                      <div>
                        <h4 className="font-medium">{blog.title}</h4>
                        <p className="text-sm text-muted-foreground">By {blog.author}</p>
                      </div>
                      <Badge variant={blog.status === 'published' ? 'default' : 'secondary'}>
                        {blog.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="gallery" className="mt-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Gallery Management</h3>
                  <Button size="sm" className="bg-brand-gold hover:bg-brand-gold/90 text-brand-navy">
                    <Plus className="mr-2" size={16} />
                    Upload Images
                  </Button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Array.from({ length: 8 }).map((_, index) => (
                    <div key={index} className="aspect-square bg-white/30 rounded-lg flex items-center justify-center">
                      <Images className="text-muted-foreground" size={32} />
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;