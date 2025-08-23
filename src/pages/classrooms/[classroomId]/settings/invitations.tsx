import { GetServerSideProps } from "next";
import { Fragment, useEffect } from "react";

import { NavigationBar } from "@/components/common/navbar";
import { Breadcrumbs } from "@/components/features/assignments/breadcrumbs";
import { ClassroomLayout } from "@/components/features/classrooms/layout";
import { LoadingScreen } from "@/components/features/loading-screen";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { useClassroom } from "@/hooks/classrooms";

type InvitationPageProps = {
  classroomId: string;
};

export const getServerSideProps: GetServerSideProps<
  InvitationPageProps
> = async (c) => {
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

export default function InvitationPage({ classroomId }: InvitationPageProps) {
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
        <Breadcrumbs state={3} classroom={classroom} />

        <h1>ตั้งค่าการเชิญ</h1>
        <Card>
          <CardHeader></CardHeader>
          <CardContent></CardContent>
          <CardFooter></CardFooter>
        </Card>
      </ClassroomLayout>
    </Fragment>
  );
}
