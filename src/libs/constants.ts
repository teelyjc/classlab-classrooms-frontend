import { ListOptions } from "@/domains/shared";

export const pageUrls = (() => {
  return {
    homeUrl: "/",
    docsUrl: "/docs",
    classroomsUrl: "/classrooms",
    signInUrl: "/signin",
    signUpUrl: "/signup",
    classroomUrl: (classroomId: string): string => {
      let baseUrl = "/classrooms/:classroomId";
      baseUrl = baseUrl.replace(":classroomId", classroomId);

      return baseUrl;
    },
    assignmentsUrl: (classroomId: string): string => {
      let baseUrl = "/classrooms/:classroomId/assignments";
      baseUrl = baseUrl.replace(":classroomId", classroomId);

      return baseUrl;
    },
    assignmentCreateUrl: (classroomId: string): string => {
      let baseUrl = "/classrooms/:classroomId/assignments/create";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      return baseUrl;
    },
    submissionsCreateUrl: (
      classroomId: string,
      assignmentId: string,
    ): string => {
      let baseUrl =
        "/classrooms/:classroomId/assignments/:assignmentId/submissions/create";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      baseUrl = baseUrl.replace(":assignmentId", assignmentId);

      return baseUrl;
    },
    submissionsUrl: (classroomId: string, assignmentId: string): string => {
      let baseUrl =
        "/classrooms/:classroomId/assignments/:assignmentId/submissions";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      baseUrl = baseUrl.replace(":assignmentId", assignmentId);

      return baseUrl;
    },
    lessonCreateUrl: (classroomId: string): string => {
      let baseUrl = "/classrooms/:classroomId/lessons/create";
      baseUrl = baseUrl.replace(":classroomId", classroomId);

      return baseUrl;
    },
    lessonWatchUrl: (classroomId: string, lessonId: string): string => {
      let baseUrl = "/classrooms/:classroomId/lessons/watch?id=:lessonId";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      baseUrl = baseUrl.replace(":lessonId", lessonId);
      return baseUrl;
    },
    docsReadUrl: (classroomId: string, documentId: string) => {
      let baseUrl = "/classrooms/:classroomId/lessons/read?id=:documentId";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      baseUrl = baseUrl.replace(":documentId", documentId);
      return baseUrl;
    },
    invitationCreateUrl: (classroomId: string) => {
      let baseUrl = "/classrooms/:classroomId/settings/invitations";
      baseUrl = baseUrl.replace(":classroomId", classroomId);

      return baseUrl;
    },
    classroomSettingsUrl: (classroomId: string): string => {
      let baseUrl = "/classrooms/:classroomId/settings";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      return baseUrl;
    },

    assignmentUrl: (classroomId: string, assignmentId: string): string => {
      const baseUrl = "/classrooms/:classroomId/assignments/:assignmentId";
      return baseUrl
        .replace(":classroomId", classroomId)
        .replace(":assignmentId", assignmentId);
    },
    assignmentEditUrl: (classroomId: string, assignmentId: string): string => {
      const baseUrl = "/classrooms/:classroomId/assignments/:assignmentId/edit";
      return baseUrl
        .replace(":classroomId", classroomId)
        .replace(":assignmentId", assignmentId);
    },
    downloadSubmissionUrl: (
      classroomId: string,
      assignmentId: string,
      submissionId: string,
    ): string => {
      let baseUrl =
        "/classrooms/:classroomId/assignments/:assignmentId/submissions/:submissionId";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      baseUrl = baseUrl.replace(":assignmentId", assignmentId);
      baseUrl = baseUrl.replace(":submissionId", submissionId);

      return baseUrl;
    },
    scoreSubmissionUrl: (classroomId: string, assignmentId: string): string => {
      let baseUrl =
        "/classrooms/:classroomId/assignments/:assignmentId/submissions/score";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      baseUrl = baseUrl.replace(":assignmentId", assignmentId);

      return baseUrl;
    },
  };
})();

export const apiUrls = (() => {
  return {
    auth: "/auth/current",
    signIn: "/auth/signin",
    signOut: "/auth/signout",
    signUp: "/users/signup",
    userUrl: (userId: string) => {
      let baseUrl = "/users/:userId";
      baseUrl = baseUrl.replace(":userId", userId);

      return baseUrl;
    },
    userProfileUrl: (userId: string) => {
      let baseUrl = "/users/:userId/profile-image";
      baseUrl = baseUrl.replace(":userId", userId);

      return baseUrl;
    },
    classroomsUrl: "/classrooms",
    classroomUrl: (classroomId: string): string => {
      let baseUrl = "/classrooms/:classroomId";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      return baseUrl;
    },
    participantsUrl: (classroomId: string): string => {
      let baseUrl = "/classrooms/:classroomId/participants";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      return baseUrl;
    },
    lessonCreateUrl: (classroomId: string): string => {
      let baseUrl = "/classrooms/:classroomId/lessons";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      return baseUrl;
    },
    lessonListUrl: (classroomId: string): string => {
      let baseUrl = "/classrooms/:classroomId/lessons";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      return baseUrl;
    },
    lessonStreamUrl: (classroomId: string, lessonId: string): string => {
      let baseUrl = `${process.env.NEXT_PUBLIC_API_URL}/classrooms/:classroomId/lessons/:lessonId/content`;
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      baseUrl = baseUrl.replace(":lessonId", lessonId);
      return baseUrl;
    },
    lessonByIdUrl: (classroomId: string, lessonId: string): string => {
      let baseUrl = "/classrooms/:classroomId/lessons/:lessonId";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      baseUrl = baseUrl.replace(":lessonId", lessonId);
      return baseUrl;
    },
    lessonDeleteByIdUrl: (lessonId: string, classroomId: string): string => {
      let baseUrl = "/classrooms/:classroomId/lessons/:lessonId";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      baseUrl = baseUrl.replace(":lessonId", lessonId);

      return baseUrl;
    },
    docsUploadUrl: (classroomId: string) => {
      let baseUrl = "/classrooms/:classroomId/lessons/docs";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      return baseUrl;
    },
    docsListUrl: (classroomId: string) => {
      let baseUrl = "/classrooms/:classroomId/lessons/docs";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      return baseUrl;
    },
    docsGetUrl: (classroomId: string, documentId: string) => {
      let baseUrl = "/classrooms/:classroomId/lessons/docs/:documentId";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      baseUrl = baseUrl.replace(":documentId", documentId);
      return process.env.NEXT_PUBLIC_API_URL + baseUrl;
    },
    invitationUrl: (classroomId: string): string => {
      let baseUrl = "/classrooms/:classroomId/invitation";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      return baseUrl;
    },
    joinByInvitationUrl: "/classrooms/invitation/join",
    assignmentsUrl: (
      classroomId: string,
      listOptions?: ListOptions,
    ): string => {
      const baseUrl = "/classrooms/:classroomId/assignments".replace(
        ":classroomId",
        classroomId,
      );

      const params = new URLSearchParams();
      if (listOptions?.limit) params.set("limit", listOptions.limit);
      if (listOptions?.page) params.set("page", listOptions.page);

      return `${baseUrl}?${params}`;
    },
    assignmentUrl: (classroomId: string, assignmentId: string): string => {
      const baseUrl = "/classrooms/:classroomId/assignments/:assignmentId";
      return baseUrl
        .replace(":classroomId", classroomId)
        .replace(":assignmentId", assignmentId);
    },
    submissionUrl: (classroomId: string, assignmentId: string): string => {
      let baseUrl =
        "/classrooms/:classroomId/assignments/:assignmentId/submissions";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      baseUrl = baseUrl.replace(":assignmentId", assignmentId);

      return baseUrl;
    },
    downloadSubmissionUrl: (
      classroomId: string,
      assignmentId: string,
      submissionId: string,
    ): string => {
      let baseUrl =
        "/classrooms/:classroomId/assignments/:assignmentId/submissions/:submissionId";
      baseUrl = baseUrl.replace(":classroomId", classroomId);
      baseUrl = baseUrl.replace(":assignmentId", assignmentId);
      baseUrl = baseUrl.replace(":submissionId", submissionId);

      return baseUrl;
    },
  };
})();
