import { useCallback, useState } from "react";

import { Lesson } from "@/domains/lessons";
import { lessonService } from "@/services/lessons";

export function useLessons() {
  const [lessons, setLessons] = useState<Lesson[]>([]);

  const update = useCallback((classroomId: string) => {
    lessonService.list(classroomId).then((lessons) => setLessons(lessons));
  }, []);

  const remove = useCallback(async (classroomId: string, lessonId: string) => {
    await lessonService.deleteLesson(classroomId, lessonId);
    update(classroomId);
  }, [update]);

  return {
    lessons,
    update,
    remove
  };
}

export function useDocuments() {
  const [documents, setDocuments] = useState<Lesson[]>([]);
  const update = useCallback((classroomId: string) => {
    lessonService
      .listDocuments(classroomId)
      .then((documents) => setDocuments(documents));
  }, []);
  return { documents, update };
}

export function useLesson() {
  const [lesson, setLesson] = useState<Lesson | null>(null);

  const update = useCallback((classroomId: string, lessonId: string) => {
    lessonService.getById(classroomId, lessonId).then((lesson) => {
      console.log(lesson);
      setLesson(lesson);
    });
  }, []);

  return {
    lesson,
    update,
  };
}
