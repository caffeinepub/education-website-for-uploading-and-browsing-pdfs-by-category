import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";
import MixinAuthorization "authorization/MixinAuthorization";
import Migration "migration";
import AccessControl "authorization/access-control";

(with migration = Migration.run)
actor {
  include MixinStorage();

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

  // User profile type
  public type UserProfile = {
    name : Text;
  };

  // Persistent maps for classes, subjects, chapters, and documents
  let classes = Map.empty<ClassId, Class>();
  let subjects = Map.empty<SubjectId, Subject>();
  let chapters = Map.empty<ChapterId, Chapter>();
  let documents = Map.empty<DocumentId, Document>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Authorization state (persistent)
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // USER PROFILE FUNCTIONS

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // ADMIN FUNCTIONS

  // Create new class (admin only)
  public shared ({ caller }) func createClass(id : ClassId, name : Text) : async () {
    enforceAdmin(caller);
    validateName(name);

    if (classes.containsKey(id)) {
      Runtime.trap("Class ID already exists");
    };

    classes.add(id, { id; name });
  };

  // Create new subject (admin only)
  public shared ({ caller }) func createSubject(id : SubjectId, name : Text, classId : ClassId) : async () {
    enforceAdmin(caller);
    validateName(name);

    if (not classes.containsKey(classId)) {
      Runtime.trap("Parent class does not exist");
    };

    if (subjects.containsKey(id)) {
      Runtime.trap("Subject ID already exists");
    };

    subjects.add(id, { id; name; classId });
  };

  // Create new chapter (admin only)
  public shared ({ caller }) func createChapter(id : ChapterId, name : Text, subjectId : SubjectId) : async () {
    enforceAdmin(caller);
    validateName(name);

    if (not subjects.containsKey(subjectId)) {
      Runtime.trap("Parent subject does not exist");
    };

    if (chapters.containsKey(id)) {
      Runtime.trap("Chapter ID already exists");
    };

    chapters.add(id, { id; name; subjectId });
  };

  // Upload new document (admin only)
  public shared ({ caller }) func uploadDocument(id : DocumentId, title : Text, chapterId : ChapterId, fileType : Text, blob : Storage.ExternalBlob) : async () {
    enforceAdmin(caller);
    validateName(title);

    if (not chapters.containsKey(chapterId)) {
      Runtime.trap("Parent chapter does not exist");
    };

    if (documents.containsKey(id)) {
      Runtime.trap("Document ID already exists");
    };

    documents.add(
      id,
      {
        id;
        title;
        chapterId;
        fileType;
        blob;
      },
    );
  };

  // Delete document (admin only)
  public shared ({ caller }) func deleteDocument(id : DocumentId) : async () {
    enforceAdmin(caller);

    if (not documents.containsKey(id)) {
      Runtime.trap("Document not found");
    };

    documents.remove(id);
  };

  // PUBLIC FUNCTIONS (accessible to all users including guests)

  // Query all classes
  public query ({ caller }) func getClasses() : async [Class] {
    classes.values().toArray();
  };

  // Query subjects by class
  public query ({ caller }) func getSubjectsByClass(classId : ClassId) : async [Subject] {
    subjects.values().toArray().filter(
      func(subject) { subject.classId == classId }
    );
  };

  // Query chapters by subject
  public query ({ caller }) func getChaptersBySubject(subjectId : SubjectId) : async [Chapter] {
    chapters.values().toArray().filter(
      func(chapter) { chapter.subjectId == subjectId }
    );
  };

  // Query documents by chapter
  public query ({ caller }) func getDocumentsByChapter(chapterId : ChapterId) : async [Document] {
    documents.values().toArray().filter(
      func(document) { document.chapterId == chapterId }
    );
  };

  // Query all documents by file type (e.g. "pdf")
  public query ({ caller }) func getDocumentsByFileType(fileType : Text) : async [Document] {
    documents.values().toArray().filter(
      func(document) { document.fileType == fileType }
    );
  };

  // HELPER FUNCTIONS

  func enforceAdmin(caller : Principal) {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
  };

  func validateName(name : Text) {
    if (name.trim(#char(' ')).isEmpty()) {
      Runtime.trap("Name cannot be empty");
    };
  };
};
