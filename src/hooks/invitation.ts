import { useCallback, useState } from "react";

import { Invitation } from "@/domains/classrooms";
import { invitationService } from "@/services/invitation";

export function useInvitation() {
  const [invitation, setInvitation] = useState<Invitation | null>(null);
  const update = useCallback((classroomId: string) => {
    invitationService
      .getInvitation(classroomId)
      .then((inv) => setInvitation(inv));
  }, []);

  // As known as re-new a new code for invitation
  const create = useCallback(
    (classroomId: string) => {
      invitationService
        .reNewInvitation(classroomId)
        .then(() => update(classroomId));
    },
    [update],
  );

  return {
    invitation,
    update,
    create,
  };
}
