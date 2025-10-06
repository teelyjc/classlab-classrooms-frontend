import { Invitation } from "@/domains/classrooms";
import { http } from "@/libs/api";
import { apiUrls } from "@/libs/constants";

class InvitationService {
  public async getInvitation(classroomId: string) {
    return http
      .get(apiUrls.invitationUrl(classroomId))
      .then((res) => res.data.data as unknown as Invitation);
  }

  public async reNewInvitation(classroomId: string) {
    return http.post(apiUrls.invitationUrl(classroomId));
  }
}

export const invitationService = new InvitationService();
