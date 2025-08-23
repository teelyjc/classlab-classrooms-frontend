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
      const baseUrl = "/users/:userId/profile-image";
      baseUrl.replace(":userId", userId);

      return baseUrl;
    },
    classroomsUrl: "/classrooms",
    classroomUrl: (classroomId: string): string => {
      const baseUrl = "/classrooms/:classroomId";

      return baseUrl.replace(":classroomId", classroomId);
    },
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
  };
})();
