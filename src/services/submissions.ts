import { http } from "@/libs/api";
import { apiUrls } from "@/libs/constants";

class SubmissionService {
  public uploadAssignmentFiles(classroomId: string, assignmentId: string, files: File[]) {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("assignments", file);
    });
    return http.postForm(apiUrls.submissionUrl(classroomId, assignmentId), formData);
  }
}

export const submissionService = new SubmissionService();
