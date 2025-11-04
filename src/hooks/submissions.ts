import { useCallback, useState } from "react";

import { SubmissionInfo } from "@/domains/submissions";
import { submissionService } from "@/services/submissions";

export function useSubmissions() {
  const [submissions, setSubmissions] = useState<SubmissionInfo[]>([]);

  const update = useCallback((classroomId: string, assignmentId: string) => {
    submissionService.list(classroomId, assignmentId).then((submissions) => {
      setSubmissions(submissions);
    });
  }, []);

  return {
    submissions,
    update,
  };
}
