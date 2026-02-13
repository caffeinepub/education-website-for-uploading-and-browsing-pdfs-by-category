import Map "mo:core/Map";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import Storage "blob-storage/Storage";

module {
  type Category = { name : Text };
  type PDF = {
    category : Text;
    title : Text;
    blob : Storage.ExternalBlob;
  };

  type ClassId = Text;
  type SubjectId = Text;
  type ChapterId = Text;
  type DocumentId = Text;

  type Class = {
    id : ClassId;
    name : Text;
  };

  type Subject = {
    id : SubjectId;
    name : Text;
    classId : ClassId;
  };

  type Chapter = {
    id : ChapterId;
    name : Text;
    subjectId : SubjectId;
  };

  type Document = {
    id : DocumentId;
    title : Text;
    chapterId : ChapterId;
    fileType : Text;
    blob : Storage.ExternalBlob;
  };

  type UserProfile = {
    name : Text;
  };

  type OldActor = {
    categories : Map.Map<Text, ()>;
    pdfs : Map.Map<Text, PDF>;
  };

  type NewActor = {
    classes : Map.Map<ClassId, Class>;
    subjects : Map.Map<SubjectId, Subject>;
    chapters : Map.Map<ChapterId, Chapter>;
    documents : Map.Map<DocumentId, Document>;
    userProfiles : Map.Map<Principal, UserProfile>;
    accessControlState : AccessControl.AccessControlState;
  };

  public func run(old : OldActor) : NewActor {
    // Migrate existing data into new structures
    let chapters = Map.empty<ChapterId, Chapter>();
    let documents = Map.empty<DocumentId, Document>();

    // Migrate categories to empty classes structure
    let classes = Map.empty<ClassId, Class>();

    // Migrate pdfs to new documents structure
    for ((title, pdf) in old.pdfs.entries()) {
      documents.add(
        title,
        {
          id = title;
          title;
          chapterId = pdf.category;
          fileType = "pdf";
          blob = pdf.blob;
        },
      );
    };

    { classes; subjects = Map.empty<SubjectId, Subject>(); chapters; documents; userProfiles = Map.empty<Principal, UserProfile>(); accessControlState = AccessControl.initState() };
  };
};
