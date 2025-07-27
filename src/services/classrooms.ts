import { Classroom, CreateClassroom } from "@/domains/classrooms";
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
}

export const classroomService = new ClassroomService();
