import { Fragment, ReactNode, useEffect } from "react";

import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "@/hooks/router";
import { pageUrls } from "@/libs/constants";

export function AuthRoute({ children }: { children: Readonly<ReactNode> }) {
  const { router } = useRouter();
  const { user, isLoading, auth } = useAuth();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push(pageUrls.signInUrl);
    }
  }, [user, auth, isLoading, router]);

  if (isLoading) {
    return <h1>Loading..</h1>;
  }

  return <Fragment>{children}</Fragment>;
}
