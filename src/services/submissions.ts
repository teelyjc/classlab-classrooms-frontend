import { SubmissionInfo } from "@/domains/submissions";
import { http } from "@/libs/api";
import { apiUrls } from "@/libs/constants";

class SubmissionService {
  public uploadAssignmentFiles(
    classroomId: string,
    assignmentId: string,
    files: File[],
  ) {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("assignments", file);
    });
    return http.postForm(
      apiUrls.submissionUrl(classroomId, assignmentId),
      formData,
    );
  }

  public async list(classroomId: string, assignmentId: string) {
    return http
      .get(apiUrls.submissionUrl(classroomId, assignmentId))
      .then((res) => res.data.data as unknown as SubmissionInfo[]);
  }
}

export const submissionService = new SubmissionService();
