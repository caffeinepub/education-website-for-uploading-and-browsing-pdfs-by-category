import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import {
  useGetClasses,
  useGetSubjectsByClass,
  useGetChaptersBySubject,
  useCreateClass,
  useCreateSubject,
  useCreateChapter,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, Plus, Shield } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { toast } from 'sonner';

export default function AdminHierarchyManagementPage() {
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin, isLoading: guardLoading } = useAdminGuard();

  const { data: classes } = useGetClasses();
  const createClass = useCreateClass();
  const createSubject = useCreateSubject();
  const createChapter = useCreateChapter();

  const [classId, setClassId] = useState('');
  const [className, setClassName] = useState('');

  const [selectedClassForSubject, setSelectedClassForSubject] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [subjectName, setSubjectName] = useState('');

  const [selectedClassForChapter, setSelectedClassForChapter] = useState('');
  const [selectedSubjectForChapter, setSelectedSubjectForChapter] = useState('');
  const [chapterId, setChapterId] = useState('');
  const [chapterName, setChapterName] = useState('');

  const { data: subjectsForChapter } = useGetSubjectsByClass(selectedClassForChapter);
  const { data: chaptersPreview } = useGetChaptersBySubject(selectedSubjectForChapter);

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

  const handleCreateClass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!classId.trim() || !className.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      await createClass.mutateAsync({ id: classId.trim(), name: className.trim() });
      toast.success('Class created successfully');
      setClassId('');
      setClassName('');
    } catch (err: any) {
      toast.error(err.message || 'Failed to create class');
    }
  };

  const handleCreateSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subjectId.trim() || !subjectName.trim() || !selectedClassForSubject) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      await createSubject.mutateAsync({
        id: subjectId.trim(),
        name: subjectName.trim(),
        classId: selectedClassForSubject,
      });
      toast.success('Subject created successfully');
      setSubjectId('');
      setSubjectName('');
    } catch (err: any) {
      toast.error(err.message || 'Failed to create subject');
    }
  };

  const handleCreateChapter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chapterId.trim() || !chapterName.trim() || !selectedSubjectForChapter) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      await createChapter.mutateAsync({
        id: chapterId.trim(),
        name: chapterName.trim(),
        subjectId: selectedSubjectForChapter,
      });
      toast.success('Chapter created successfully');
      setChapterId('');
      setChapterName('');
    } catch (err: any) {
      toast.error(err.message || 'Failed to create chapter');
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Button variant="ghost" onClick={() => navigate({ to: '/admin' })} className="mb-4">
            ← Back to Admin Dashboard
          </Button>
          <h1 className="text-4xl font-bold mb-2">Manage Hierarchy</h1>
          <p className="text-muted-foreground text-lg">
            Create and organize classes, subjects, and chapters
          </p>
        </div>

        <Tabs defaultValue="class" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="class">Classes</TabsTrigger>
            <TabsTrigger value="subject">Subjects</TabsTrigger>
            <TabsTrigger value="chapter">Chapters</TabsTrigger>
          </TabsList>

          <TabsContent value="class">
            <Card>
              <CardHeader>
                <CardTitle>Create New Class</CardTitle>
                <CardDescription>Add a new class (e.g., Class 5, Class 6)</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateClass} className="space-y-4">
                  <div>
                    <Label htmlFor="class-id">Class ID *</Label>
                    <Input
                      id="class-id"
                      placeholder="e.g., class-5"
                      value={classId}
                      onChange={(e) => setClassId(e.target.value)}
                      disabled={createClass.isPending}
                    />
                  </div>
                  <div>
                    <Label htmlFor="class-name">Class Name *</Label>
                    <Input
                      id="class-name"
                      placeholder="e.g., Class 5"
                      value={className}
                      onChange={(e) => setClassName(e.target.value)}
                      disabled={createClass.isPending}
                    />
                  </div>
                  <Button type="submit" disabled={createClass.isPending} className="gap-2">
                    {createClass.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" />
                        Create Class
                      </>
                    )}
                  </Button>
                </form>

                {classes && classes.length > 0 && (
                  <div className="mt-6 pt-6 border-t">
                    <h3 className="font-semibold mb-3">Existing Classes ({classes.length})</h3>
                    <div className="space-y-2">
                      {classes.map((cls) => (
                        <div key={cls.id} className="p-3 border rounded-lg">
                          <p className="font-medium">{cls.name}</p>
                          <p className="text-sm text-muted-foreground">ID: {cls.id}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="subject">
            <Card>
              <CardHeader>
                <CardTitle>Create New Subject</CardTitle>
                <CardDescription>Add a subject to a class</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateSubject} className="space-y-4">
                  <div>
                    <Label htmlFor="subject-class">Select Class *</Label>
                    <Select
                      value={selectedClassForSubject}
                      onValueChange={setSelectedClassForSubject}
                      disabled={createSubject.isPending}
                    >
                      <SelectTrigger id="subject-class">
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
                    <Label htmlFor="subject-id">Subject ID *</Label>
                    <Input
                      id="subject-id"
                      placeholder="e.g., mathematics"
                      value={subjectId}
                      onChange={(e) => setSubjectId(e.target.value)}
                      disabled={createSubject.isPending}
                    />
                  </div>
                  <div>
                    <Label htmlFor="subject-name">Subject Name *</Label>
                    <Input
                      id="subject-name"
                      placeholder="e.g., Mathematics"
                      value={subjectName}
                      onChange={(e) => setSubjectName(e.target.value)}
                      disabled={createSubject.isPending}
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={createSubject.isPending || !classes || classes.length === 0}
                    className="gap-2"
                  >
                    {createSubject.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" />
                        Create Subject
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="chapter">
            <Card>
              <CardHeader>
                <CardTitle>Create New Chapter</CardTitle>
                <CardDescription>Add a chapter to a subject</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateChapter} className="space-y-4">
                  <div>
                    <Label htmlFor="chapter-class">Select Class *</Label>
                    <Select
                      value={selectedClassForChapter}
                      onValueChange={(value) => {
                        setSelectedClassForChapter(value);
                        setSelectedSubjectForChapter('');
                      }}
                      disabled={createChapter.isPending}
                    >
                      <SelectTrigger id="chapter-class">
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
                    <Label htmlFor="chapter-subject">Select Subject *</Label>
                    <Select
                      value={selectedSubjectForChapter}
                      onValueChange={setSelectedSubjectForChapter}
                      disabled={createChapter.isPending || !selectedClassForChapter}
                    >
                      <SelectTrigger id="chapter-subject">
                        <SelectValue placeholder="Select a subject" />
                      </SelectTrigger>
                      <SelectContent>
                        {subjectsForChapter?.map((subj) => (
                          <SelectItem key={subj.id} value={subj.id}>
                            {subj.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="chapter-id">Chapter ID *</Label>
                    <Input
                      id="chapter-id"
                      placeholder="e.g., chapter-1"
                      value={chapterId}
                      onChange={(e) => setChapterId(e.target.value)}
                      disabled={createChapter.isPending}
                    />
                  </div>
                  <div>
                    <Label htmlFor="chapter-name">Chapter Name *</Label>
                    <Input
                      id="chapter-name"
                      placeholder="e.g., Introduction to Algebra"
                      value={chapterName}
                      onChange={(e) => setChapterName(e.target.value)}
                      disabled={createChapter.isPending}
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={createChapter.isPending || !selectedSubjectForChapter}
                    className="gap-2"
                  >
                    {createChapter.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" />
                        Create Chapter
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
