import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Info } from 'lucide-react';
import { useEffect } from 'react';

export default function CategoriesRedirectPage() {
  const navigate = useNavigate();

  useEffect(() => {
    // Auto-redirect after 3 seconds
    const timer = setTimeout(() => {
      navigate({ to: '/browse' });
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <Card className="text-center py-12">
          <CardContent>
            <Info className="h-16 w-16 mx-auto mb-4 text-primary" />
            <h2 className="text-2xl font-bold mb-4">Page Moved</h2>
            <p className="text-muted-foreground mb-6">
              We've reorganized our content! Browse materials are now organized by Class → Subject → Chapter.
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              Redirecting you to the new browse page...
            </p>
            <Button onClick={() => navigate({ to: '/browse' })} size="lg">
              Go to Browse
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
