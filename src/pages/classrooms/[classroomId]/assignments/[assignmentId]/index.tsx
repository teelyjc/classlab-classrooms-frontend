import { GetServerSideProps } from "next";
import { Fragment, useEffect } from "react";

import { NavigationBar } from "@/components/common/navbar";
import { Breadcrumbs } from "@/components/features/assignments/breadcrumbs";
import { ClassroomLayout } from "@/components/features/classrooms/layout";
import { LoadingScreen } from "@/components/features/loading-screen";
import { useAuth } from "@/contexts/auth-context";
import { UserRole } from "@/domains/users";
import { useAssignment } from "@/hooks/assignments";
import { useClassroom } from "@/hooks/classrooms";
import { useRouter } from "@/hooks/router";
import { pageUrls } from "@/libs/constants";

type AssignmentPageProps = {
  classroomId: string;
  assignmentId: string;
};

export const getServerSideProps: GetServerSideProps<
  AssignmentPageProps
> = async (c) => {
  const classroomId = c.query.classroomId as string;
  const assignmentId = c.query.assignmentId as string;

  if (!classroomId || !assignmentId) {
    return {
      props: {
        classroomId: "0",
        assignmentId: "0",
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
      assignmentId: assignmentId,
    },
  };
};

export default function AssignmentPage({
  classroomId,
  assignmentId,
}: AssignmentPageProps) {
  const { router } = useRouter();
  const { user } = useAuth();
  const { update: updateClassroom, classroom } = useClassroom();
  const { update: updateAssignment, assignment } = useAssignment();

  useEffect(() => {
    updateClassroom(classroomId);
    updateAssignment(classroomId, assignmentId);
  }, [updateClassroom, updateAssignment, classroomId, assignmentId]);

  useEffect(() => {
    if (classroomId && assignmentId) {
      if (user) {
        if (user.role === UserRole.Normal) {
          router.push(pageUrls.submissionsCreateUrl(classroomId, assignmentId));
        } else if (user.role === UserRole.Pro) {
          router.push(pageUrls.submissionsUrl(classroomId, assignmentId));
        }
      }
    }
  }, [router, classroomId, assignmentId, user]);

  if (!classroom || !assignment) {
    return <LoadingScreen />;
  }

  return (
    <Fragment>
      <NavigationBar />

      <ClassroomLayout>
        <Breadcrumbs
          state={1.2}
          classroom={classroom}
          assignment={assignment}
        />

        <h1>{assignment.title}</h1>
      </ClassroomLayout>
    </Fragment>
  );
}
