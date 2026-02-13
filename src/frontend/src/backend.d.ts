import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Class {
    id: ClassId;
    name: string;
}
export type SubjectId = string;
export interface Document {
    id: DocumentId;
    title: string;
    blob: ExternalBlob;
    fileType: string;
    chapterId: ChapterId;
}
export interface Chapter {
    id: ChapterId;
    name: string;
    subjectId: SubjectId;
}
export type ChapterId = string;
export type DocumentId = string;
export type ClassId = string;
export interface Subject {
    id: SubjectId;
    name: string;
    classId: ClassId;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createChapter(id: ChapterId, name: string, subjectId: SubjectId): Promise<void>;
    createClass(id: ClassId, name: string): Promise<void>;
    createSubject(id: SubjectId, name: string, classId: ClassId): Promise<void>;
    deleteDocument(id: DocumentId): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getChaptersBySubject(subjectId: SubjectId): Promise<Array<Chapter>>;
    getClasses(): Promise<Array<Class>>;
    getDocumentsByChapter(chapterId: ChapterId): Promise<Array<Document>>;
    getDocumentsByFileType(fileType: string): Promise<Array<Document>>;
    getSubjectsByClass(classId: ClassId): Promise<Array<Subject>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    uploadDocument(id: DocumentId, title: string, chapterId: ChapterId, fileType: string, blob: ExternalBlob): Promise<void>;
}
