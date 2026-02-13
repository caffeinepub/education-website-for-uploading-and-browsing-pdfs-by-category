import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import {
  useGetClasses,
  useGetSubjectsByClass,
  useGetChaptersBySubject,
  useGetDocumentsByChapter,
  useUploadDocument,
  useDeleteDocument,
} from '../../hooks/useQueries';
import { useAdminGuard } from '../../hooks/useAdminGuard';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Loader2, Upload, Shield, Trash2, FileText } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { toast } from 'sonner';
import { validateDocumentFile, readFileAsBytes } from '../../lib/fileUpload';
import { ExternalBlob } from '../../backend';

export default function AdminDocumentManagementPage() {
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin, isLoading: guardLoading } = useAdminGuard();

  const { data: classes } = useGetClasses();
  const uploadDocument = useUploadDocument();
  const deleteDocument = useDeleteDocument();

  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedChapter, setSelectedChapter] = useState('');
  const [documentTitle, setDocumentTitle] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [deletingDocId, setDeletingDocId] = useState<string | null>(null);

  const { data: subjects } = useGetSubjectsByClass(selectedClass);
  const { data: chapters } = useGetChaptersBySubject(selectedSubject);
  const { data: documents } = useGetDocumentsByChapter(selectedChapter);

  if (guardLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !isAdmin) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Alert variant="destructive">
          <Shield className="h-4 w-4" />
          <AlertDescription>
            Access Denied: Administrator privileges required.
          </AlertDescription>
        </Alert>
        <Button onClick={() => navigate({ to: '/' })} className="mt-4">
          Go to Home
        </Button>
      </div>
    );
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    const error = validateDocumentFile(selectedFile);
    if (error) {
      toast.error(error);
      e.target.value = '';
      return;
    }

    setFile(selectedFile);
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!documentTitle.trim()) {
      toast.error('Please enter a document title');
      return;
    }

    if (!selectedChapter) {
      toast.error('Please select a chapter');
      return;
    }

    if (!file) {
      toast.error('Please select a file');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    try {
      const bytes = await readFileAsBytes(file);
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((percentage) => {
        setUploadProgress(percentage);
      });

      const fileType = file.type || file.name.split('.').pop() || 'unknown';
      const documentId = `${selectedChapter}-${Date.now()}`;

      await uploadDocument.mutateAsync({
        id: documentId,
        title: documentTitle.trim(),
        chapterId: selectedChapter,
        fileType,
        blob,
      });

      toast.success('Document uploaded successfully!');

      // Reset form
      setDocumentTitle('');
      setFile(null);
      setUploadProgress(0);

      const fileInput = document.getElementById('document-file') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
    } catch (err: any) {
      toast.error(err.message || 'Failed to upload document');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingDocId) return;

    try {
      await deleteDocument.mutateAsync(deletingDocId);
      toast.success('Document deleted successfully');
      setDeletingDocId(null);
    } catch (err: any) {
      toast.error(err.message || 'Failed to delete document');
    }
  };

  return (
    <>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Button variant="ghost" onClick={() => navigate({ to: '/admin' })} className="mb-4">
              ← Back to Admin Dashboard
            </Button>
            <h1 className="text-4xl font-bold mb-2">Manage Documents</h1>
            <p className="text-muted-foreground text-lg">
              Upload and manage educational documents
            </p>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Upload New Document</CardTitle>
              <CardDescription>
                Select a chapter and upload a document (PDF, ZIP, etc.)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpload} className="space-y-4">
                <div>
                  <Label htmlFor="upload-class">Select Class *</Label>
                  <Select
                    value={selectedClass}
                    onValueChange={(value) => {
                      setSelectedClass(value);
                      setSelectedSubject('');
                      setSelectedChapter('');
                    }}
                    disabled={isUploading}
                  >
                    <SelectTrigger id="upload-class">
                      <SelectValue placeholder="Select a class" />
                    </SelectTrigger>
                    <SelectContent>
                      {classes?.map((cls) => (
                        <SelectItem key={cls.id} value={cls.id}>
                          {cls.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="upload-subject">Select Subject *</Label>
                  <Select
                    value={selectedSubject}
                    onValueChange={(value) => {
                      setSelectedSubject(value);
                      setSelectedChapter('');
                    }}
                    disabled={isUploading || !selectedClass}
                  >
                    <SelectTrigger id="upload-subject">
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects?.map((subj) => (
                        <SelectItem key={subj.id} value={subj.id}>
                          {subj.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="upload-chapter">Select Chapter *</Label>
                  <Select
                    value={selectedChapter}
                    onValueChange={setSelectedChapter}
                    disabled={isUploading || !selectedSubject}
                  >
                    <SelectTrigger id="upload-chapter">
                      <SelectValue placeholder="Select a chapter" />
                    </SelectTrigger>
                    <SelectContent>
                      {chapters?.map((ch) => (
                        <SelectItem key={ch.id} value={ch.id}>
                          {ch.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="document-title">Document Title *</Label>
                  <Input
                    id="document-title"
                    placeholder="e.g., Chapter 1 Notes"
                    value={documentTitle}
                    onChange={(e) => setDocumentTitle(e.target.value)}
                    disabled={isUploading}
                  />
                </div>

                <div>
                  <Label htmlFor="document-file">File *</Label>
                  <Input
                    id="document-file"
                    type="file"
                    accept=".pdf,.zip,.doc,.docx,.ppt,.pptx"
                    onChange={handleFileChange}
                    disabled={isUploading}
                  />
                  {file && (
                    <p className="text-sm text-muted-foreground mt-2">
                      Selected: {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                    </p>
                  )}
                </div>

                {isUploading && uploadProgress > 0 && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Uploading...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <Progress value={uploadProgress} />
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isUploading || !selectedChapter}
                  className="w-full gap-2"
                >
                  {isUploading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4" />
                      Upload Document
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {selectedChapter && documents && documents.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Documents in Selected Chapter</CardTitle>
                <CardDescription>{documents.length} document(s)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-primary" />
                        <div>
                          <p className="font-medium">{doc.title}</p>
                          <p className="text-sm text-muted-foreground">
                            Type: {doc.fileType.toUpperCase()}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeletingDocId(doc.id)}
                        className="gap-2 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <AlertDialog open={!!deletingDocId} onOpenChange={(open) => !open && setDeletingDocId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Document</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this document? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleteDocument.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Deleting...
                </>
              ) : (
                'Delete'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
