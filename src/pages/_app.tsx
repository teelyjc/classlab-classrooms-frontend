import "@/styles/globals.css";

import type { AppProps } from "next/app";
import { Fragment } from "react";

import Header from "@/components/common/head";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/contexts/auth-context";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Fragment>
      <AuthProvider>
        <Header />
        <Component {...pageProps} />
        <Toaster />
      </AuthProvider>
    </Fragment>
  );
}
