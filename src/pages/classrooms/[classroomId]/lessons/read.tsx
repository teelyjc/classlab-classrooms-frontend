import { GetServerSideProps } from "next";
import { Fragment, useEffect } from "react";

import { NavigationBar } from "@/components/common/navbar";
import { Breadcrumbs } from "@/components/features/assignments/breadcrumbs";
import { ClassroomLayout } from "@/components/features/classrooms/layout";
import { LoadingScreen } from "@/components/features/loading-screen";
import { useClassroom } from "@/hooks/classrooms";
import { apiUrls } from "@/libs/constants";

type ReadDocumentPageProps = {
  classroomId: string;
  documentId: string;
};

export default function ReadDocumentPage({
  classroomId,
  documentId,
}: ReadDocumentPageProps) {
  const { classroom, update: updateClassroom } = useClassroom();

  useEffect(() => {
    updateClassroom(classroomId);
  }, [classroomId, updateClassroom]);

  if (!classroom) {
    return <LoadingScreen />;
  }
  return (
    <Fragment>
      <NavigationBar />
      <ClassroomLayout>
        <Breadcrumbs state={1.5} classroom={classroom} />
        <object
          data={apiUrls.docsGetUrl(classroomId, documentId)}
          width={"100%"}
          height="100%"
          className="m-auto h-screen"
          type="application/pdf"
        />
      </ClassroomLayout>
    </Fragment>
  );
}

export const getServerSideProps: GetServerSideProps<
  ReadDocumentPageProps
> = async (c) => {
  const classroomId = c.query.classroomId as string;
  const documentId = c.query.id as string;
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
      documentId: documentId,
    },
  };
};
