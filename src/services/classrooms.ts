import { Classroom, CreateClassroom } from "@/domains/classrooms";
import { Participant } from "@/domains/users";
import { http } from "@/libs/api";
import { apiUrls } from "@/libs/constants";

class ClassroomService {
  public async createClassroom(params: CreateClassroom): Promise<void> {
    return http.post(apiUrls.classroomsUrl, params);
  }

  public async getClassrooms(): Promise<Classroom[]> {
    return http
      .get(apiUrls.classroomsUrl)
      .then((res) => res.data.data as unknown as Classroom[]);
  }

  public async getClassroom(id: string): Promise<Classroom> {
    return http
      .get(apiUrls.classroomUrl(id))
      .then((res) => res.data.data as unknown as Classroom);
  }

  public async joinByInvitationCode(code: string): Promise<void> {
    return http.post(apiUrls.joinByInvitationUrl, { code });
  }

  public async listParticipants(classroomId: string): Promise<Participant[]> {
    return http
      .get(apiUrls.participantsUrl(classroomId))
      .then((res) => res.data.data as unknown as Participant[]);
  }

  public async updateClassroom(classroomId: string, title: string, description: string) {
    return http.patch(apiUrls.classroomUrl(classroomId), { title, description })
      .then(res => res.data.data as unknown as object);
  }
}

export const classroomService = new ClassroomService();
