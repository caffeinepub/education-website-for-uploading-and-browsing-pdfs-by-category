import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useNavigate } from '@tanstack/react-router';
import { BookOpen, FolderTree, Search, Download } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: FolderTree,
      title: 'Organized by Class & Subject',
      description: 'Browse materials organized by class (5-10), subject, and chapter',
    },
    {
      icon: Search,
      title: 'Easy Navigation',
      description: 'Find exactly what you need with our hierarchical browsing system',
    },
    {
      icon: Download,
      title: 'Free Downloads',
      description: 'Download educational materials in various formats completely free',
    },
    {
      icon: BookOpen,
      title: 'In-Browser Viewing',
      description: 'View PDFs directly in your browser without downloads',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <div className="max-w-4xl mx-auto">
          <img
            src="/assets/generated/edu-hero.dim_1600x900.png"
            alt="Student studying with laptop and books"
            className="w-full max-w-2xl mx-auto mb-8 rounded-2xl shadow-lg"
          />
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Junior PDF Hub
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Your free educational resource hub for classes 5 to 10. Access organized learning materials
            by class, subject, and chapter.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => navigate({ to: '/browse' })}
              className="gap-2"
            >
              <BookOpen className="h-5 w-5" />
              Browse Materials
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Junior PDF Hub?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center bg-muted/50 rounded-2xl p-12">
        <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
          Start exploring educational resources organized by class, subject, and chapter.
          All materials are free to access and download.
        </p>
        <Button
          size="lg"
          onClick={() => navigate({ to: '/browse' })}
          className="gap-2"
        >
          Explore Classes
        </Button>
      </section>
    </div>
  );
}
