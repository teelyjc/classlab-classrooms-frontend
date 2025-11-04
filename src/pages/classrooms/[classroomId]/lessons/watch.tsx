import { GetServerSideProps } from "next";
import { Fragment, useEffect } from "react";

import { NavigationBar } from "@/components/common/navbar";
import { Breadcrumbs } from "@/components/features/assignments/breadcrumbs";
import { ClassroomLayout } from "@/components/features/classrooms/layout";
import { LoadingScreen } from "@/components/features/loading-screen";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useClassroom } from "@/hooks/classrooms";
import { useLesson } from "@/hooks/lessons";
import { apiUrls } from "@/libs/constants";

type WatchLessonPageProps = {
  classroomId: string;
  lessonId: string;
};

export default function WatchLessonPage({
  classroomId,
  lessonId,
}: WatchLessonPageProps) {
  const { lesson, update: updateLesson } = useLesson();
  const { classroom, update: updateClassroom } = useClassroom();

  useEffect(() => {
    updateLesson(classroomId, lessonId);
    updateClassroom(classroomId);
  }, [classroomId, lessonId, updateLesson, updateClassroom]);

  if (!lesson || !classroom) {
    return <LoadingScreen />;
  }

  return (
    <Fragment>
      <NavigationBar />
      <ClassroomLayout>
        <Breadcrumbs state={1.4} classroom={classroom} />

        <Card>
          <CardHeader>
            <h1 className="croll-m-20 text-4xl font-extrabold tracking-tight text-balance">
              {lesson.title}
            </h1>
            <p className="leading-7 [&:not(:first-child)]:mt-6">
              {lesson.description
                ? lesson.description
                : "วีดีโอนี้ไม่มีคำอธิบายเพิ่มเติมจากผู้สอน"}
            </p>
          </CardHeader>
          <CardContent>
            <video controls>
              <source src={apiUrls.lessonStreamUrl(classroomId, lessonId)} />
            </video>
          </CardContent>
        </Card>
      </ClassroomLayout>
    </Fragment>
  );
}

export const getServerSideProps: GetServerSideProps<
  WatchLessonPageProps
> = async (c) => {
  const classroomId = c.query.classroomId as string;
  const lessonId = c.query.id as string;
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
      lessonId: lessonId,
    },
  };
};
