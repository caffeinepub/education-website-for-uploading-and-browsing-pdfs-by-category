import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Class, Subject, Chapter, Document, UserProfile } from '../backend';
import { ExternalBlob } from '../backend';

// User profile queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Admin check query
export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

// Hierarchy queries
export function useGetClasses() {
  const { actor, isFetching } = useActor();

  return useQuery<Class[]>({
    queryKey: ['classes'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getClasses();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetSubjectsByClass(classId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Subject[]>({
    queryKey: ['subjects', classId],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSubjectsByClass(classId);
    },
    enabled: !!actor && !isFetching && !!classId,
  });
}

export function useGetChaptersBySubject(subjectId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Chapter[]>({
    queryKey: ['chapters', subjectId],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getChaptersBySubject(subjectId);
    },
    enabled: !!actor && !isFetching && !!subjectId,
  });
}

export function useGetDocumentsByChapter(chapterId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Document[]>({
    queryKey: ['documents', chapterId],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDocumentsByChapter(chapterId);
    },
    enabled: !!actor && !isFetching && !!chapterId,
  });
}

// Admin mutations for hierarchy
export function useCreateClass() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, name }: { id: string; name: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.createClass(id, name);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['classes'] });
    },
  });
}

export function useCreateSubject() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, name, classId }: { id: string; name: string; classId: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.createSubject(id, name, classId);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['subjects', variables.classId] });
    },
  });
}

export function useCreateChapter() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, name, subjectId }: { id: string; name: string; subjectId: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.createChapter(id, name, subjectId);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['chapters', variables.subjectId] });
    },
  });
}

// Admin mutations for documents
export function useUploadDocument() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      title,
      chapterId,
      fileType,
      blob,
    }: {
      id: string;
      title: string;
      chapterId: string;
      fileType: string;
      blob: ExternalBlob;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.uploadDocument(id, title, chapterId, fileType, blob);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['documents', variables.chapterId] });
    },
  });
}

export function useDeleteDocument() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.deleteDocument(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
    },
  });
}
