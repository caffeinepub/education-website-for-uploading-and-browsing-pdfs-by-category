import { useState } from 'react';
import type { ExternalBlob } from '../../backend';
import PdfViewer from '../pdfs/PdfViewer';
import { Card, CardContent } from '@/components/ui/card';
import { FileText, Download } from 'lucide-react';
import DocumentDownloadButton from './DocumentDownloadButton';

interface DocumentViewerProps {
  blob: ExternalBlob;
  fileType: string;
  title: string;
  onRetry?: () => void;
}

export default function DocumentViewer({ blob, fileType, title, onRetry }: DocumentViewerProps) {
  const isPdf = fileType.toLowerCase().includes('pdf') || fileType === 'application/pdf';

  if (isPdf) {
    return <PdfViewer blob={blob} onRetry={onRetry} />;
  }

  // For non-PDF files, show download-only panel
  return (
    <Card className="border-2">
      <CardContent className="flex flex-col items-center justify-center py-16">
        <FileText className="h-16 w-16 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold mb-2">Download to View</h3>
        <p className="text-muted-foreground mb-6 text-center max-w-md">
          This file type cannot be previewed in the browser. Please download it to view the content.
        </p>
        <DocumentDownloadButton blob={blob} filename={title} fileType={fileType} />
      </CardContent>
    </Card>
  );
}
