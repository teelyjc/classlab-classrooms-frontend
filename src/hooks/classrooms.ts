import { useCallback, useEffect, useState } from "react";

import {
  Classroom,
  CreateClassroom,
  JoinClassroom,
} from "@/domains/classrooms";
import { Participant } from "@/domains/users";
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
      await update();
    },
    [update],
  );

  const join = useCallback(
    async (params: JoinClassroom) => {
      await classroomService.joinByInvitationCode(params.code);
      await update();
    },
    [update],
  );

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
  const [participants, setParticipants] = useState<Participant[]>([]);

  const update = useCallback((id: string) => {
    classroomService
      .getClassroom(id)
      .then((classroom) => setClassroom(classroom));
  }, []);

  const updateParticipant = useCallback((id: string) => {
    classroomService.listParticipants(id).then((p) => {
      if (p) {
        setParticipants(p);
      }
    });
  }, []);

  return {
    classroom,
    participants,
    update,
    updateParticipant,
  };
}
