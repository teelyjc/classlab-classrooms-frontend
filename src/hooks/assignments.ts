import { useCallback, useState } from "react";

import { Assignment, CreateAssignment } from "@/domains/assignments";
import { ListOptions } from "@/domains/shared";
import { assignmentService } from "@/services/assignments";

export function useAssignment() {
  const [assignment, setAssignment] = useState<Assignment | null>(null);

  const update = useCallback(
    async (classroomId: string, assignmentId: string) => {
      const assignment = await assignmentService.getAssignment({
        id: assignmentId,
        classroomId,
      });
      if (assignment) {
        setAssignment(assignment);
      }
    },
    [],
  );

  return {
    assignment,
    update,
  };
}

export function useAssignments() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);

  const update = useCallback(
    async (classroomId: string, listOptions?: ListOptions) => {
      const assignments = await assignmentService.getAssignments({
        classroomId,
        listOptions,
      });
      if (assignments && assignments.length >= 0) {
        setAssignments(assignments);
      }
    },
    [],
  );

  const create = async (classroomId: string, params: CreateAssignment) => {
    await assignmentService.createAssignment(classroomId, params);
  };

  const remove = useCallback(async (classroomId: string, assignmentId: string) => {
    await assignmentService.deleteAssignment(classroomId, assignmentId);
    update(classroomId);
  }, [update]);

  return {
    assignments,
    update,
    create,
    remove
  };
}
