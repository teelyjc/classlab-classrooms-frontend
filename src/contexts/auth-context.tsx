import type { ReactNode } from "react";
import {
  createContext,
  Fragment,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { User } from "@/domains/users";
import { authService } from "@/services/auth";

interface AuthContext {
  user: User | undefined;
  auth: () => void;
  signIn: (username: string, password: string, cb?: () => void) => void;
  signOut: (cb: () => void) => void;
}

const context = createContext<AuthContext>({
  user: undefined,
  auth: () => {},
  signIn: () => {},
  signOut: () => {},
});

export function AuthProvider({ children }: { children: Readonly<ReactNode> }) {
  const [user, setUser] = useState<User | undefined>(undefined);

  const auth = useCallback(async () => {
    await authService.auth().then((user) => {
      if (user) {
        setUser(user);
      }
    });
  }, []);

  const signIn = useCallback(
    async (username: string, password: string, cb?: () => void) => {
      authService.signIn(username, password).then(cb);
    },
    [],
  );

  const signOut = useCallback(() => {
    authService.signOut();
  }, []);

  useEffect(() => {
    auth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const memo = useMemo(
    () => ({
      user,
      auth,
      signIn,
      signOut,
    }),
    [user, auth, signIn, signOut],
  );

  return (
    <Fragment>
      <context.Provider value={memo}>{children}</context.Provider>
    </Fragment>
  );
}

export const useAuth = () => {
  const ctx = useContext(context);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider!");
  }
  return ctx;
};
