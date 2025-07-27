import "@/styles/globals.css";

import type { AppProps } from "next/app";
import { Fragment } from "react";

import Header from "@/components/common/head";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Fragment>
      <Header />
      <Component {...pageProps} />
    </Fragment>
  );
}
