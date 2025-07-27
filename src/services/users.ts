import { User } from "@/domains/users";
import { http } from "@/libs/api";
import { apiUrls } from "@/libs/constants";

class UserService {
  public async getUser(userId: string): Promise<User> {
    return http
      .get(apiUrls.userUrl(userId))
      .then((res) => res.data.data as unknown as User);
  }
}

export const usersService = new UserService();
