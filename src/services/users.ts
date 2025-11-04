import { SignUpUser, User } from "@/domains/users";
import { http, throwError } from "@/libs/api";
import { apiUrls } from "@/libs/constants";

class UserService {
  public async getUser(userId: string): Promise<User> {
    return http
      .get(apiUrls.userUrl(userId))
      .then((res) => res.data.data as unknown as User);
  }

  public async signUp(signUpUser: SignUpUser) {
    return http.post(apiUrls.signUp, signUpUser)
      .then(res => res.data.data)
      .catch(throwError);
  }
}

export const usersService = new UserService();
