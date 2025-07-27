import { GetServerSideProps } from "next";
import { Fragment, useEffect } from "react";

import { NavigationBar } from "@/components/common/navbar";
import { Breadcrumbs } from "@/components/features/assignments/breadcrumbs";
import { ClassroomLayout } from "@/components/features/classrooms/layout";
import { useAssignment } from "@/hooks/assignments";
import { useClassroom } from "@/hooks/classrooms";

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
  const { update: updateClassroom, classroom } = useClassroom();
  const { update: updateAssignment, assignment } = useAssignment();

  useEffect(() => {
    updateClassroom(classroomId);
    updateAssignment(classroomId, assignmentId);
  }, [updateClassroom, updateAssignment, classroomId, assignmentId]);

  if (!classroom || !assignment) {
    return <h1>Loading..</h1>;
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
