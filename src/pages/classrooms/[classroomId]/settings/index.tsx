import { Label } from "@radix-ui/react-label";
import { GetServerSideProps } from "next";
import { Fragment, useEffect } from "react";

import { NavigationBar } from "@/components/common/navbar";
import { Breadcrumbs } from "@/components/features/assignments/breadcrumbs";
import { ClassroomLayout } from "@/components/features/classrooms/layout";
import { LoadingScreen } from "@/components/features/loading-screen";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useClassroom } from "@/hooks/classrooms";

type ClassroomSettingsPageProps = {
  classroomId: string;
};

export default function ClassroomSettingsPage({
  classroomId,
}: ClassroomSettingsPageProps) {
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

        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle>ข้อมูลห้องเรียน</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            <div className="grid gap-3">
              <Label>ชื่อ</Label>
              <Input type="email" id="email" placeholder="ชื่อ" />
            </div>
            <div className="grid gap-3">
              <Label>คำอธิบาย</Label>
              <Textarea placeholder="คำอธิบายห้องเรียน" />
            </div>
          </CardContent>
          <CardFooter className="space-x-2.5">
            <Button>แก้ไข</Button>
            <Button variant="secondary">ยกเลิก</Button>
          </CardFooter>
        </Card>
      </ClassroomLayout>
    </Fragment>
  );
}

export const getServerSideProps: GetServerSideProps<
  ClassroomSettingsPageProps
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
