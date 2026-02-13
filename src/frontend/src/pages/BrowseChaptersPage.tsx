import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetClasses, useGetSubjectsByClass, useGetChaptersBySubject } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function BrowseChaptersPage() {
  const { classId, subjectId } = useParams({ from: '/browse/$classId/$subjectId' });
  const navigate = useNavigate();
  const { data: classes } = useGetClasses();
  const { data: subjects } = useGetSubjectsByClass(classId);
  const { data: chapters, isLoading, error } = useGetChaptersBySubject(subjectId);

  const currentClass = classes?.find((c) => c.id === classId);
  const currentSubject = subjects?.find((s) => s.id === subjectId);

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
            Failed to load chapters. Please try again later.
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
          onClick={() => navigate({ to: '/browse/$classId', params: { classId } })}
          className="mb-4"
        >
          ← Back to {currentClass?.name || 'Subjects'}
        </Button>
        <h1 className="text-4xl font-bold mb-2">{currentSubject?.name || subjectId}</h1>
        <p className="text-muted-foreground text-lg">
          Select a chapter to view available documents
        </p>
      </div>

      {!chapters || chapters.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <FileText className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No Chapters Available</h3>
            <p className="text-muted-foreground">
              Chapters will appear here once they are added by the administrator.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {chapters.map((chapter) => (
            <Card
              key={chapter.id}
              className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-primary/50"
              onClick={() =>
                navigate({
                  to: '/browse/$classId/$subjectId/$chapterId',
                  params: { classId, subjectId, chapterId: chapter.id },
                })
              }
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-3">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{chapter.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  View documents and learning materials
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
