import { zodResolver } from "@hookform/resolvers/zod";
import { GetServerSideProps } from "next";
import { Fragment, useEffect } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

import { NavigationBar } from "@/components/common/navbar";
import { LoadingScreen } from "@/components/features/loading-screen";
import { SettingLayout } from "@/components/features/settings/layout";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useClassroom } from "@/hooks/classrooms";
import { useInvitation } from "@/hooks/invitation";
import { classroomService } from "@/services/classrooms";

type ClassroomSettingsPageProps = {
  classroomId: string;
};

export default function ClassroomSettingsPage({
  classroomId,
}: ClassroomSettingsPageProps) {
  const { update: updateClassroom, classroom } = useClassroom();
  const {
    update: updateInvitation,
    create: createNewInvitation,
    invitation,
  } = useInvitation();

  const updateClassroomScheme = z.object({
    title: z.string(),
    description: z.string(),
  });

  const classroomUpdateForm = useForm<z.infer<typeof updateClassroomScheme>>({
    resolver: zodResolver(updateClassroomScheme),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  useEffect(() => {
    updateClassroom(classroomId);
    updateInvitation(classroomId);
  }, [updateClassroom, updateInvitation, classroomId]);

  const onClassroomUpdateSubmit = (
    values: z.infer<typeof updateClassroomScheme>,
  ) => {
    if (classroom) {
      classroomService.updateClassroom(
        classroom.id,
        values.title,
        values.description,
      );
    }
  };

  if (!classroom) {
    return <LoadingScreen />;
  }

  return (
    <Fragment>
      <NavigationBar />

      <SettingLayout classroom={classroom}>
        <Form {...classroomUpdateForm}>
          <form
            onSubmit={classroomUpdateForm.handleSubmit(onClassroomUpdateSubmit)}
          >
            <Card>
              <CardHeader>
                <CardTitle>การตั้งค่าทั่วไป</CardTitle>
                <CardDescription>
                  การตั้งค่าให้ผู้อื่นสามารถเห็นรายละเอียดของรายวิชา
                </CardDescription>
              </CardHeader>
              <CardContent className="max-w-md space-y-2.5">
                <FormField
                  name="title"
                  control={classroomUpdateForm.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ชื่อ</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder={classroom.title} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  name="description"
                  control={classroomUpdateForm.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>คำอธิบาย</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          placeholder={classroom.description}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter className="space-x-2.5">
                <Button>แก้ไข</Button>
                <Button variant="secondary">ยกเลิก</Button>
              </CardFooter>
            </Card>
          </form>
        </Form>

        <Card>
          <CardHeader>
            <CardTitle>การเชิญชวนบุคคลอื่น</CardTitle>
            <CardDescription>คุณสามารถตั้งค่ารหัสเชิญชวนที่นี่</CardDescription>
          </CardHeader>
          <CardContent>
            <h1 className="scroll-m-20 text-3xl font-semibold tracking-tight first:mt-0">
              รหัสเข้าร่วมห้องเรียน: {invitation ? invitation.code : ""}
            </h1>
            <p className="leading-7 [&:not(:first-child)]:mt-4">
              เผยแพร่รหัสเข้าร่วมนี้เพื่อให้ผู้อื่นสามารถเข้าร่วมได้
              โดยรหัสเข้าร่วมนี้มีอายุ 24 ชั่วโมงหลังจากสร้างครั้งล่าสุด
            </p>
          </CardContent>
          <CardFooter>
            <Button onClick={() => createNewInvitation(classroomId)}>
              สร้างรหัสเข้าร่วมใหม่
            </Button>
          </CardFooter>
        </Card>
      </SettingLayout>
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
