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
  auth: () => Promise<void>;
  signIn: (
    username: string,
    password: string,
    cb?: () => void,
  ) => Promise<void>;
  signOut: (cb: () => void) => Promise<void>;
  isLoading: boolean;
}

const context = createContext<AuthContext>({
  user: undefined,
  auth: async () => {},
  signIn: async () => {},
  signOut: async () => {},
  isLoading: true,
});

export function AuthProvider({ children }: { children: Readonly<ReactNode> }) {
  const [user, setUser] = useState<User | undefined>(undefined);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const auth = useCallback(async () => {
    await authService
      .auth()
      .then((user) => {
        if (user) {
          setUser(user);
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const signIn = useCallback(
    async (username: string, password: string, cb?: () => void) => {
      authService.signIn(username, password).then(cb);
    },
    [],
  );

  const signOut = useCallback(async () => {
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
      isLoading,
    }),
    [user, auth, signIn, signOut, isLoading],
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
