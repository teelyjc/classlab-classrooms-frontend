import { zodResolver } from "@hookform/resolvers/zod";
import { GetServerSideProps } from "next";
import { Fragment, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

import { NavigationBar } from "@/components/common/navbar";
import { Breadcrumbs } from "@/components/features/assignments/breadcrumbs";
import { ClassroomLayout } from "@/components/features/classrooms/layout";
import { LoadingScreen } from "@/components/features/loading-screen";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useClassroom } from "@/hooks/classrooms";
import { http } from "@/libs/api";
import { apiUrls } from "@/libs/constants";

type LessonCreatePageProps = {
  classroomId: string;
};

export const getServerSideProps: GetServerSideProps<
  LessonCreatePageProps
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

export default function CreateLessonPage({
  classroomId,
}: LessonCreatePageProps) {
  const { classroom, update: updateClassroom } = useClassroom();

  useEffect(() => {
    updateClassroom(classroomId);
  }, [classroomId, updateClassroom]);

  const videoUploadSchema = z.object({
    title: z.string(),
    description: z.string(),
    attachment: z.instanceof(File).nullable(),
  });

  const documentUploadSchema = z.object({
    title: z.string(),
    description: z.string(),
    attachment: z.instanceof(File).nullable(),
  });

  const uploadVideoForm = useForm<z.infer<typeof videoUploadSchema>>({
    resolver: zodResolver(videoUploadSchema),
    defaultValues: {
      title: "",
      description: "",
      attachment: undefined,
    },
  });

  const uploadDocumentForm = useForm<z.infer<typeof documentUploadSchema>>({
    resolver: zodResolver(documentUploadSchema),
    defaultValues: {
      title: "",
      description: "",
      attachment: undefined,
    },
  });

  const handleSubmit = (values: z.infer<typeof videoUploadSchema>) => {
    const formData = new FormData();
    formData.append("title", values.title);
    formData.append("description", values.description);
    if (values.attachment) {
      formData.append("attachment", values.attachment);
    }
    http.postForm(apiUrls.lessonCreateUrl(classroomId), formData).then(() => {
      toast("อัพโหลดคลิปสำเร็จ");
    });
    uploadVideoForm.reset();
  };

  const handleDocumentSubmit = (
    values: z.infer<typeof documentUploadSchema>,
  ) => {
    const formData = new FormData();
    formData.append("title", values.title);
    formData.append("description", values.description);
    if (values.attachment) {
      formData.append("attachment", values.attachment);
    }
    http.postForm(apiUrls.docsUploadUrl(classroomId), formData).then(() => {
      toast("อัพโหลดเอกสารสำเร็จ!");
    });
    uploadDocumentForm.reset();
  };

  if (!classroom) {
    return <LoadingScreen />;
  }

  return (
    <Fragment>
      <NavigationBar />
      <ClassroomLayout>
        <Breadcrumbs state={1.4} classroom={classroom} />

        <Tabs defaultValue="uploadAsVideo" className="w-[400px]">
          <TabsList>
            <TabsTrigger value="uploadAsVideo">วีดีโอ</TabsTrigger>
            <TabsTrigger value="uploadAsDocument">เอกสาร</TabsTrigger>
          </TabsList>
          <TabsContent value="uploadAsVideo">
            <Card>
              <CardHeader>
                <CardTitle>เพิ่มวีดีโอประกอบการเรียน</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...uploadVideoForm}>
                  <form
                    onSubmit={uploadVideoForm.handleSubmit(handleSubmit)}
                    className="max-w-md space-y-4"
                  >
                    <FormField
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>ชื่อวิดีโอ</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>คำอธิบาย</FormLabel>
                          <FormControl>
                            <Textarea {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      name="attachment"
                      render={({ field: { ref, name, onChange } }) => (
                        <FormItem>
                          <FormLabel>ไฟล์วิดีโอที่ต้องการแนบ</FormLabel>
                          <FormControl>
                            <Input
                              type="file"
                              accept="video/mp4,video/m4p,video/m4v"
                              name={name}
                              ref={ref}
                              onChange={(e) => {
                                const file = e.currentTarget.files?.[0];
                                onChange(file && file);
                              }}
                            />
                          </FormControl>
                          <FormDescription>
                            รองรับไฟล์ประเภท MP4 เท่านั้น
                          </FormDescription>
                        </FormItem>
                      )}
                    />
                    <Button type="submit">เพิ่ม</Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="uploadAsDocument">
            <Card>
              <CardHeader>
                <CardTitle>เพิ่มเอกสารประกอบการเรียน</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...uploadDocumentForm}>
                  <form
                    onSubmit={uploadDocumentForm.handleSubmit(
                      handleDocumentSubmit,
                    )}
                    className="max-w-md space-y-4"
                  >
                    <FormField
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>ชื่อเอกสาร</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>คำอธิบาย</FormLabel>
                          <FormControl>
                            <Textarea {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      name="attachment"
                      render={({ field: { ref, name, onChange } }) => (
                        <FormItem>
                          <FormLabel>ไฟล์เอกสารที่ต้องการแนบ</FormLabel>
                          <FormControl>
                            <Input
                              type="file"
                              accept="application/pdf"
                              name={name}
                              ref={ref}
                              onChange={(e) => {
                                const file = e.currentTarget.files?.[0];
                                onChange(file && file);
                              }}
                            />
                          </FormControl>
                          <FormDescription>
                            รองรับประเภทไฟล์ PDF เท่านั้น
                          </FormDescription>
                        </FormItem>
                      )}
                    />
                    <Button type="submit">เพิ่ม</Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </ClassroomLayout>
    </Fragment>
  );
}
