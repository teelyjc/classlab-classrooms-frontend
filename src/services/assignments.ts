import {
  Assignment,
  CreateAssignmentParams,
  EditAssignmentParams,
  GetAssignmentParams,
  GetAssignmentsParams,
} from "@/domains/assignments";
import { http } from "@/libs/api";
import { apiUrls } from "@/libs/constants";

class AssignmentService {
  public async getAssignment(params: GetAssignmentParams): Promise<Assignment> {
    return http
      .get(apiUrls.assignmentUrl(params.classroomId, params.id))
      .then((res) => res.data.data as unknown as Assignment);
  }

  public async getAssignments(
    params: GetAssignmentsParams,
  ): Promise<Assignment[]> {
    return http
      .get(apiUrls.assignmentsUrl(params.classroomId, params.listOptions))
      .then((res) => res.data.data as unknown as Assignment[]);
  }

  public async createAssignment(
    classroomId: string,
    params: CreateAssignmentParams,
  ): Promise<void> {
    return http.post(apiUrls.assignmentsUrl(classroomId), params);
  }

  public async editAssignment(
    classroomId: string,
    assignmentId: string,
    params: EditAssignmentParams,
  ): Promise<void> {
    return http.patch(apiUrls.assignmentUrl(classroomId, assignmentId), params);
  }

  public async deleteAssignment(
    classroomId: string,
    assignmentId: string,
  ): Promise<void> {
    return http.delete(apiUrls.assignmentUrl(classroomId, assignmentId));
  }
}

export const assignmentService = new AssignmentService();
