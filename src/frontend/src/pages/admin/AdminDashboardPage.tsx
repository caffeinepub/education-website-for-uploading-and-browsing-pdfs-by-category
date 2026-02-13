import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FolderTree, Upload, Shield, Loader2 } from 'lucide-react';
import { useAdminGuard } from '../../hooks/useAdminGuard';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../../hooks/useQueries';
import UserProfileSetup from '../../components/auth/UserProfileSetup';

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin, isLoading } = useAdminGuard();
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();

  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Alert>
          <Shield className="h-4 w-4" />
          <AlertDescription>
            Please log in to access the admin dashboard.
          </AlertDescription>
        </Alert>
        <Button onClick={() => navigate({ to: '/' })} className="mt-4">
          Go to Home
        </Button>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Alert variant="destructive">
          <Shield className="h-4 w-4" />
          <AlertDescription>
            Access Denied: You do not have administrator privileges.
          </AlertDescription>
        </Alert>
        <Button onClick={() => navigate({ to: '/' })} className="mt-4">
          Go to Home
        </Button>
      </div>
    );
  }

  return (
    <>
      <UserProfileSetup open={showProfileSetup} />
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground text-lg">
            Manage classes, subjects, chapters, and documents
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          <Card
            className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-primary/50"
            onClick={() => navigate({ to: '/admin/hierarchy' })}
          >
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="rounded-lg bg-primary/10 p-3">
                  <FolderTree className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Manage Hierarchy</CardTitle>
              </div>
              <CardDescription>
                Create and manage classes, subjects, and chapters
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" className="w-full">
                Open Hierarchy Management →
              </Button>
            </CardContent>
          </Card>

          <Card
            className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-primary/50"
            onClick={() => navigate({ to: '/admin/documents' })}
          >
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="rounded-lg bg-primary/10 p-3">
                  <Upload className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Manage Documents</CardTitle>
              </div>
              <CardDescription>
                Upload and manage educational documents
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" className="w-full">
                Open Document Management →
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
