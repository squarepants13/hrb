import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight, Clock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const Blogs = () => {
  const featuredBlogs = [
    {
      id: 1,
      title: "The Future of Remote Work: HR's Strategic Role",
      excerpt: "Explore how HR professionals can lead the transformation to hybrid work models and create policies that support both productivity and employee wellbeing.",
      author: "Priya Sharma",
      date: "2024-08-10",
      readTime: "8 min read",
      category: "Remote Work",
      image: "remote-work",
      featured: true
    },
    {
      id: 2,
      title: "Building Inclusive Workplaces: A Comprehensive Guide",
      excerpt: "Learn practical strategies for creating diverse and inclusive work environments that drive innovation and business success.",
      author: "Rajesh Kumar",
      date: "2024-08-05",
      readTime: "12 min read",
      category: "Diversity & Inclusion",
      image: "inclusion",
      featured: true
    }
  ];

  const recentBlogs = [
    {
      id: 3,
      title: "Employee Wellness Programs That Actually Work",
      excerpt: "Discover evidence-based wellness initiatives that improve employee satisfaction and reduce healthcare costs.",
      author: "Dr. Anjali Mehta",
      date: "2024-07-28",
      readTime: "6 min read",
      category: "Employee Wellness"
    },
    {
      id: 4,
      title: "Digital Transformation in HR: Tools and Technologies",
      excerpt: "A comprehensive overview of HR tech stack essentials for modern organizations.",
      author: "Vikram Singh",
      date: "2024-07-22",
      readTime: "10 min read",
      category: "HR Technology"
    },
    {
      id: 5,
      title: "Performance Management in the Modern Workplace",
      excerpt: "Moving beyond annual reviews to continuous feedback and development-focused approaches.",
      author: "Sneha Patel",
      date: "2024-07-15",
      readTime: "7 min read",
      category: "Performance Management"
    },
    {
      id: 6,
      title: "Talent Acquisition in a Competitive Market",
      excerpt: "Strategies for attracting and hiring top talent in today's candidate-driven market.",
      author: "Arjun Nair",
      date: "2024-07-08",
      readTime: "9 min read",
      category: "Talent Acquisition"
    },
    {
      id: 7,
      title: "Leadership Development: Building Tomorrow's Leaders",
      excerpt: "Creating effective leadership development programs that prepare employees for future challenges.",
      author: "Ritu Agarwal",
      date: "2024-07-01",
      readTime: "11 min read",
      category: "Leadership"
    },
    {
      id: 8,
      title: "Data-Driven HR: Making Informed Decisions",
      excerpt: "How to leverage HR analytics to drive strategic business decisions and improve outcomes.",
      author: "Sanjay Reddy",
      date: "2024-06-24",
      readTime: "8 min read",
      category: "HR Analytics"
    }
  ];

  const categories = [
    "All", "Remote Work", "Diversity & Inclusion", "Employee Wellness", 
    "HR Technology", "Performance Management", "Talent Acquisition", 
    "Leadership", "HR Analytics"
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              HR Insights & Resources
            </h1>
            <p className="text-xl opacity-90 leading-relaxed">
              Stay ahead with expert insights, industry trends, and practical advice 
              from leading HR professionals across India.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                size="sm"
                className={category === "All" ? "" : "hover:bg-brand-teal hover:text-white"}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Blogs */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-brand-navy mb-4">Featured Articles</h2>
            <p className="text-lg text-gray-600">
              Our most popular and impactful content, curated for HR professionals.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {featuredBlogs.map((blog) => (
              <Card key={blog.id} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-none bg-gradient-card overflow-hidden">
                <div className="h-48 bg-gradient-primary"></div>
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start mb-2">
                    <Badge className="bg-brand-teal text-white">{blog.category}</Badge>
                    <Badge variant="outline" className="border-brand-gold text-brand-gold">
                      Featured
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold text-brand-navy group-hover:text-brand-red transition-colors">
                    {blog.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600 leading-relaxed">{blog.excerpt}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <User size={16} className="mr-1 text-brand-teal" />
                        {blog.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar size={16} className="mr-1 text-brand-teal" />
                        {new Date(blog.date).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Clock size={16} className="mr-1 text-brand-teal" />
                      {blog.readTime}
                    </div>
                  </div>

                  <Link to={`/blogs/${blog.id}`}>
                    <Button variant="hero" className="w-full mt-4">
                      Read Full Article
                      <ArrowRight className="ml-2" size={16} />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Blogs */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-brand-navy mb-4">Latest Articles</h2>
            <p className="text-lg text-gray-600">
              Fresh insights and timely content to keep you informed about the latest HR trends.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {recentBlogs.map((blog) => (
              <Card key={blog.id} className="group hover:shadow-lg transition-all duration-300 border-none bg-white">
                <CardHeader className="pb-4">
                  <Badge variant="secondary" className="w-fit mb-2">{blog.category}</Badge>
                  <CardTitle className="text-lg font-bold text-brand-navy group-hover:text-brand-red transition-colors">
                    {blog.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600 leading-relaxed text-sm">{blog.excerpt}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center">
                      <User size={14} className="mr-1 text-brand-teal" />
                      <span className="text-xs">{blog.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center">
                        <Calendar size={14} className="mr-1 text-brand-teal" />
                        <span className="text-xs">{new Date(blog.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock size={14} className="mr-1 text-brand-teal" />
                        <span className="text-xs">{blog.readTime}</span>
                      </div>
                    </div>
                  </div>

                  <Link to={`/blogs/${blog.id}`}>
                    <Button variant="outline" size="sm" className="w-full mt-4 hover:bg-brand-teal hover:text-white">
                      Read More
                      <ArrowRight className="ml-2" size={14} />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center bg-gradient-card p-12 rounded-2xl">
            <h2 className="text-3xl font-bold text-brand-navy mb-4">
              Stay Updated with HR Insights
            </h2>
            <p className="text-gray-600 mb-8">
              Subscribe to our newsletter and get the latest HR trends, tips, and resources 
              delivered directly to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-teal"
              />
              <Button variant="hero" className="px-8">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blogs;