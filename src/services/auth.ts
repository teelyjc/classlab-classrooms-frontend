import { User } from "@/domains/users";
import { http } from "@/libs/api";
import { apiUrls } from "@/libs/constants";

class AuthService {
  public async auth(): Promise<User> {
    return http
      .get(apiUrls.auth)
      .then((res) => res.data.data)
      .catch((e) => console.error(e));
  }

  public async signIn(username: string, password: string) {
    return http
      .post(apiUrls.signIn, { username, password })
      .then((res) => res.data.data);
  }

  public async signOut() {
    return http.delete(apiUrls.signOut).then((res) => res.data.data);
  }
}

export const authService = new AuthService();
