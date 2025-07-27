import { GetServerSideProps } from "next";

export default function ClassroomPage() {
  return "Just a redirect page ¯\_(ツ)_/¯";
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  return {
    redirect: {
      destination: `/classrooms/${ctx.query.classroomId}/assignments`,
      permanent: true,
    },
  };
};
