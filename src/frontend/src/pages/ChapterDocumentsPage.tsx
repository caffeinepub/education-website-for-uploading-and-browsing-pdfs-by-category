import { useParams, useNavigate } from '@tanstack/react-router';
import {
  useGetClasses,
  useGetSubjectsByClass,
  useGetChaptersBySubject,
  useGetDocumentsByChapter,
} from '../hooks/useQueries';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Loader2, AlertCircle, File } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

export default function ChapterDocumentsPage() {
  const { classId, subjectId, chapterId } = useParams({
    from: '/browse/$classId/$subjectId/$chapterId',
  });
  const navigate = useNavigate();
  const { data: classes } = useGetClasses();
  const { data: subjects } = useGetSubjectsByClass(classId);
  const { data: chapters } = useGetChaptersBySubject(subjectId);
  const { data: documents, isLoading, error } = useGetDocumentsByChapter(chapterId);

  const currentClass = classes?.find((c) => c.id === classId);
  const currentSubject = subjects?.find((s) => s.id === subjectId);
  const currentChapter = chapters?.find((ch) => ch.id === chapterId);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Failed to load documents. Please try again later.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <Button
          variant="ghost"
          onClick={() =>
            navigate({ to: '/browse/$classId/$subjectId', params: { classId, subjectId } })
          }
          className="mb-4"
        >
          ← Back to {currentSubject?.name || 'Chapters'}
        </Button>
        <h1 className="text-4xl font-bold mb-2">{currentChapter?.name || chapterId}</h1>
        <p className="text-muted-foreground text-lg">
          {currentClass?.name} • {currentSubject?.name}
        </p>
        <p className="text-muted-foreground mt-2">
          {documents?.length || 0} document{documents?.length !== 1 ? 's' : ''} available
        </p>
      </div>

      {!documents || documents.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <FileText className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No Documents Yet</h3>
            <p className="text-muted-foreground">
              Documents will appear here once they are uploaded by the administrator.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {documents.map((document) => (
            <Card
              key={document.id}
              className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-primary/50"
              onClick={() =>
                navigate({
                  to: '/document/$documentId',
                  params: { documentId: document.id },
                })
              }
            >
              <CardContent className="pt-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="rounded-lg bg-primary/10 p-3 shrink-0">
                    {document.fileType.toLowerCase().includes('pdf') ? (
                      <FileText className="h-6 w-6 text-primary" />
                    ) : (
                      <File className="h-6 w-6 text-primary" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold mb-1">{document.title}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {document.fileType.toUpperCase()}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
