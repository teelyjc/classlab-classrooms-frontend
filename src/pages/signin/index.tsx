import { Fragment } from "react";

function SignInPage() {
  return (
    <Fragment>
      <h1>SignIn</h1>
    </Fragment>
  );
}

export function getServerSideProps() {
  return {
    props: {},
    redirect: {
      destination: "classrooms",
      permanent: true,
    },
  };
}

export default SignInPage;
