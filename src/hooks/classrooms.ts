import { useCallback, useEffect, useState } from "react";

import { Classroom, CreateClassroom } from "@/domains/classrooms";
import { classroomService } from "@/services/classrooms";

export function useClassrooms() {
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);

  const update = useCallback(async () => {
    const classes = await classroomService.getClassrooms();
    setClassrooms([...classes]);
  }, []);

  const create = useCallback(
    async (params: CreateClassroom) => {
      await classroomService.createClassroom(params);
      update();
    },
    [update],
  );

  const join = useCallback(async () => {
    update();
  }, [update]);

  useEffect(() => {
    update();
  }, [update]);

  return {
    classrooms,
    size: classrooms.length,
    update,
    create,
    join,
  };
}

export function useClassroom() {
  const [classroom, setClassroom] = useState<Classroom | null>(null);

  const update = useCallback(async (id: string) => {
    const classroom = await classroomService.getClassroom(id);
    setClassroom(classroom);
  }, []);

  return {
    classroom,
    update,
  };
}
