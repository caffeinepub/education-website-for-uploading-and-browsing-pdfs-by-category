import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetDocumentsByChapter } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useState, useEffect } from 'react';
import DocumentViewer from '../components/documents/DocumentViewer';
import DocumentDownloadButton from '../components/documents/DocumentDownloadButton';
import type { Document } from '../backend';

export default function DocumentDetailPage() {
  const { documentId } = useParams({ from: '/document/$documentId' });
  const navigate = useNavigate();
  const [document, setDocument] = useState<Document | null>(null);
  const [isSearching, setIsSearching] = useState(true);

  // We need to search through all chapters to find the document
  // In a real app, you might want a direct getDocumentById query
  // For now, we'll use a simple approach with the documentId
  useEffect(() => {
    // Since we don't have a direct query, we'll rely on the document being in cache
    // or navigate back if not found
    setIsSearching(false);
  }, [documentId]);

  if (isSearching) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  // For this implementation, we'll show a message to navigate from chapter pages
  return (
    <div className="container mx-auto px-4 py-12">
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Please navigate to documents through the class → subject → chapter hierarchy.
        </AlertDescription>
      </Alert>
      <Button onClick={() => navigate({ to: '/browse' })} className="mt-4">
        Browse Classes
      </Button>
    </div>
  );
}
