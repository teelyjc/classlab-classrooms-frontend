import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDownIcon } from "lucide-react";
import { GetServerSideProps } from "next";
import { useRouter } from "next/router";
import { Fragment, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { NavigationBar } from "@/components/common/navbar";
import { Breadcrumbs } from "@/components/features/assignments/breadcrumbs";
import { ClassroomLayout } from "@/components/features/classrooms/layout";
import { LoadingScreen } from "@/components/features/loading-screen";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  AssignmentStatus,
  EditAssignment,
  EditAssignmentScheme,
  StatusString,
} from "@/domains/assignments";
import { useAssignment } from "@/hooks/assignments";
import { useClassroom } from "@/hooks/classrooms";
import { pageUrls } from "@/libs/constants";
import { assignmentService } from "@/services/assignments";

type AssignmentEditPageProps = {
  classroomId: string;
  assignmentId: string;
};

export const getServerSideProps: GetServerSideProps<
  AssignmentEditPageProps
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

export default function AssignmentEditPage({
  classroomId,
  assignmentId,
}: AssignmentEditPageProps) {
  const router = useRouter();

  const { update: updateClassroom, classroom } = useClassroom();
  const { update: updateAssignment, assignment } = useAssignment();

  const [open, setOpen] = useState<boolean>();
  const [hasExpiresTime, setHasExpiresTime] = useState(false);

  const formEditAssignment = useForm<EditAssignment>({
    resolver: zodResolver(EditAssignmentScheme),
    defaultValues: {
      title: "",
      description: "",
      status: undefined,
      expiredAt: undefined,
    },
  });

  const onFormEditAssignment = async (params: EditAssignment) => {
    assignmentService
      .editAssignment(classroomId, assignmentId, params)
      .then(() => {
        router.push(pageUrls.classroomUrl(classroomId));
      });
  };

  // -- update current classroom
  useEffect(() => {
    if (classroomId) updateClassroom(classroomId);
  }, [updateClassroom, classroomId]);

  // -- update current assignment
  useEffect(() => {
    if (classroomId && assignmentId) {
      updateAssignment(classroomId, assignmentId);
    }
  }, [updateAssignment, classroomId, assignmentId]);

  useEffect(() => {
    if (assignment) {
      formEditAssignment.setValue("title", assignment.title);
      formEditAssignment.setValue("description", assignment.description);

      if (assignment.expiredAt) {
        formEditAssignment.setValue(
          "expiredAt",
          new Date(assignment.expiredAt),
        );
      }

      formEditAssignment.setValue("status", assignment.status);
    }
  }, [assignment, formEditAssignment]);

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

        <Card>
          <CardHeader>
            <CardTitle>แก้ไขข้อมูลของงานที่มอบหมาย</CardTitle>
            <CardDescription>
              การแก้ไขข้อมูลของงานที่มอบหมายให้แก่ผู้เรียนเช่น ชื่อและคำอธิบาย
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="max-w-md space-y-2.5">
              <Form {...formEditAssignment}>
                <form
                  onSubmit={formEditAssignment.handleSubmit(
                    onFormEditAssignment,
                  )}
                  className="space-y-4"
                >
                  <FormField
                    control={formEditAssignment.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>ชื่องาน</FormLabel>
                        <FormControl>
                          <Input placeholder="ชื่อ" {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={formEditAssignment.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>คำอธิบายงาน</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            placeholder="คำอธิบายเกี่ยวกับงาน"
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={formEditAssignment.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>สถานะ</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="เลือกสถานะของงาน" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {(
                              Object.keys(AssignmentStatus) as Array<
                                keyof typeof AssignmentStatus
                              >
                            ).map((status) => (
                              <SelectItem key={status} value={status}>
                                {StatusString(status)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={formEditAssignment.control}
                    name="expiredAt"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>วันที่ครบกำหนด</FormLabel>
                        <FormControl>
                          <Popover open={open} onOpenChange={setOpen}>
                            <PopoverTrigger asChild>
                              <Button
                                disabled={hasExpiresTime}
                                variant="outline"
                                id="date"
                                className="w-48 justify-between font-normal"
                              >
                                {field.value
                                  ? new Date(field.value).toLocaleDateString()
                                  : "เลือกวันที่"}
                                <ChevronDownIcon />
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent
                              className="w-auto overflow-hidden p-0"
                              align="start"
                            >
                              <Calendar
                                disabled={(currentDate) =>
                                  new Date() > currentDate
                                }
                                mode="single"
                                selected={field.value}
                                required={false}
                                captionLayout="dropdown"
                                onSelect={field.onChange}
                              />
                            </PopoverContent>
                          </Popover>
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <Label className="hover:bg-accent/50 flex items-start gap-3 rounded-lg border p-3 has-[[aria-checked=true]]:border-black has-[[aria-checked=true]]:bg-white dark:has-[[aria-checked=true]]:border-black dark:has-[[aria-checked=true]]:bg-black">
                    <Checkbox
                      id="toggle-2"
                      className="data-[state=checked]:border-black data-[state=checked]:bg-black data-[state=checked]:text-white dark:data-[state=checked]:border-black dark:data-[state=checked]:bg-black"
                      onCheckedChange={(checked) => {
                        if (!checked) {
                          setHasExpiresTime(false);
                        } else {
                          setHasExpiresTime(true);
                          formEditAssignment.setValue(
                            "expiredAt",
                            assignment.expiredAt,
                          );
                        }
                      }}
                      defaultChecked={!!assignment.expiredAt}
                    />
                    <div className="grid gap-1.5 font-normal">
                      <p className="text-sm leading-none font-medium">
                        ไม่มีกำหนดส่ง
                      </p>
                      <p className="text-muted-foreground text-sm">
                        คุณสามารถกำหนดให้งานของคุณมีการครบกำหนด
                        เมื่อครบกำหนดแล้ว งานจะไม่สามารถมาส่งได้
                      </p>
                    </div>
                  </Label>
                  <Button type="submit">แก้ไข</Button>
                </form>
              </Form>
            </div>
          </CardContent>
        </Card>
      </ClassroomLayout>
    </Fragment>
  );
}
