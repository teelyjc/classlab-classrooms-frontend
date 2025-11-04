import { Lesson } from "@/domains/lessons";
import { http } from "@/libs/api";
import { apiUrls } from "@/libs/constants";

class LessonService {
  public async list(classroomId: string) {
    return http
      .get(apiUrls.lessonListUrl(classroomId))
      .then((r) => r.data.data as unknown as Lesson[]);
  }

  public async getById(classroomId: string, lessonId: string) {
    return http
      .get(apiUrls.lessonByIdUrl(classroomId, lessonId))
      .then((r) => r.data.data as unknown as Lesson);
  }

  public async listDocuments(classroomId: string) {
    return http
      .get(apiUrls.docsListUrl(classroomId))
      .then((r) => r.data.data as unknown as Lesson[]);
  }

  public async deleteLesson(classroomId: string, lessonId: string) {
    return http
      .delete(apiUrls.lessonDeleteByIdUrl(lessonId, classroomId))
      .then(r => r.data.data as unknown);
  }
}

export const lessonService = new LessonService();
