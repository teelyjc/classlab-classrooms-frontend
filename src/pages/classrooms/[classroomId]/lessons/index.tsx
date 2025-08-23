import { GetServerSideProps } from "next";
import { Fragment, useEffect } from "react";

import { NavigationBar } from "@/components/common/navbar";
import { Breadcrumbs } from "@/components/features/assignments/breadcrumbs";
import { ClassroomLayout } from "@/components/features/classrooms/layout";
import { LoadingScreen } from "@/components/features/loading-screen";
import { useClassroom } from "@/hooks/classrooms";

type LessonPageProps = {
  classroomId: string;
};

export default function LessonPage({ classroomId }: LessonPageProps) {
  const { update: updateClassroom, classroom } = useClassroom();

  useEffect(() => {
    updateClassroom(classroomId);
  }, [updateClassroom, classroomId]);

  if (!classroom) {
    return <LoadingScreen />;
  }

  return (
    <Fragment>
      <NavigationBar />

      <ClassroomLayout>
        <Breadcrumbs state={4} classroom={classroom} />

        <h1>บทเรียนทั้งหมด</h1>
      </ClassroomLayout>
    </Fragment>
  );
}

export const getServerSideProps: GetServerSideProps<LessonPageProps> = async (
  c,
) => {
  const classroomId = c.query.classroomId as string;
  if (!classroomId) {
    return {
      props: {
        classroomId: "0",
      },
      redirect: {
        destination: "/classrooms",
        permanent: true,
      },
    };
  }

  return {
    props: {
      classroomId: classroomId,
    },
  };
};
