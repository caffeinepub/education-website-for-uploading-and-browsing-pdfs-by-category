import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import type { ExternalBlob } from '../../backend';

interface PdfViewerProps {
  blob: ExternalBlob;
  onRetry?: () => void;
}

export default function PdfViewer({ blob, onRetry }: PdfViewerProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string>('');

  useEffect(() => {
    try {
      const url = blob.getDirectURL();
      setPdfUrl(url);
      setLoading(false);
    } catch (err) {
      console.error('Failed to get PDF URL:', err);
      setError(true);
      setLoading(false);
    }
  }, [blob]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[600px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Failed to load PDF. Please try again.
          </AlertDescription>
        </Alert>
        {onRetry && (
          <Button onClick={onRetry} className="mt-4">
            Retry
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="w-full">
      <iframe
        src={pdfUrl}
        className="w-full min-h-[600px] md:min-h-[800px] border-0"
        title="PDF Viewer"
        onError={() => setError(true)}
      />
    </div>
  );
}
