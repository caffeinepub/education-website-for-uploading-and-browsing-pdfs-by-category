import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Download, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { ExternalBlob } from '../../backend';

interface DocumentDownloadButtonProps {
  blob: ExternalBlob;
  filename: string;
  fileType?: string;
}

export default function DocumentDownloadButton({
  blob,
  filename,
  fileType,
}: DocumentDownloadButtonProps) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const bytes = await blob.getBytes();

      // Determine MIME type
      let mimeType = 'application/octet-stream';
      if (fileType) {
        if (fileType.includes('/')) {
          mimeType = fileType;
        } else {
          const ext = fileType.toLowerCase();
          const mimeMap: Record<string, string> = {
            pdf: 'application/pdf',
            zip: 'application/zip',
            doc: 'application/msword',
            docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            ppt: 'application/vnd.ms-powerpoint',
            pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
          };
          mimeType = mimeMap[ext] || mimeType;
        }
      }

      const blobObj = new Blob([bytes], { type: mimeType });
      const url = URL.createObjectURL(blobObj);

      // Add extension if not present
      let downloadFilename = filename;
      if (fileType && !filename.includes('.')) {
        const ext = fileType.includes('/') ? fileType.split('/')[1] : fileType;
        downloadFilename = `${filename}.${ext}`;
      }

      const link = document.createElement('a');
      link.href = url;
      link.download = downloadFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);
      toast.success('Download started');
    } catch (err) {
      console.error('Download failed:', err);
      toast.error('Failed to download file');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Button onClick={handleDownload} disabled={downloading} className="gap-2">
      {downloading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Downloading...
        </>
      ) : (
        <>
          <Download className="h-4 w-4" />
          Download
        </>
      )}
    </Button>
  );
}
