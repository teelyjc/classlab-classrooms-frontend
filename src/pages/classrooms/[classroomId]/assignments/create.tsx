import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDownIcon, ViewIcon } from "lucide-react";
import { GetServerSideProps } from "next";
import { useRouter } from "next/router";
import { Fragment, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { Markdown } from "@/components/common/markdown";
import { NavigationBar } from "@/components/common/navbar";
import { Breadcrumbs } from "@/components/features/assignments/breadcrumbs";
import { ClassroomLayout } from "@/components/features/classrooms/layout";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  AssignmentStatus,
  CreateAssignment,
  CreateAssignmentScheme,
  StatusString,
} from "@/domains/assignments";
import { useClassroom } from "@/hooks/classrooms";
import { apiUrls } from "@/libs/constants";
import { assignmentService } from "@/services/assignments";

type CreateAssignmentPageProps = {
  classroomId: string;
};

export default function CreateAssignmentPage({
  classroomId,
}: CreateAssignmentPageProps) {
  const router = useRouter();

  const { update: updateClassroom, classroom } = useClassroom();

  const [open, setOpen] = useState(false);
  const [hasExpiresTime, setHasExpiresTime] = useState(false);

  const formCreateAssignment = useForm<CreateAssignment>({
    resolver: zodResolver(CreateAssignmentScheme),
    defaultValues: {
      title: "",
      description: "",
      status: AssignmentStatus.Created,
      expiredAt: undefined,
    },
  });

  const onFormCreateAssignmentSubmit = async (values: CreateAssignment) => {
    if (classroom) {
      assignmentService.createAssignment(classroom.id, values).then(() => {
        router.push(apiUrls.classroomUrl(classroomId));
      });
    }
  };

  useEffect(() => {
    updateClassroom(classroomId);
  }, [updateClassroom, classroomId]);

  return (
    <Fragment>
      <NavigationBar />

      <ClassroomLayout>
        {classroom && <Breadcrumbs state={1.1} classroom={classroom} />}
        <Card className="max-w-lg">
          <CardContent>
            <div className="max-w-md space-y-2.5">
              <Form {...formCreateAssignment}>
                <form
                  onSubmit={formCreateAssignment.handleSubmit(
                    onFormCreateAssignmentSubmit,
                  )}
                  className="space-y-4"
                >
                  <FormField
                    control={formCreateAssignment.control}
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
                    control={formCreateAssignment.control}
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
                        <FormDescription>
                          <span>
                            รองรับการแสดงผล{" "}
                            <a
                              href="https://www.markdownguide.org/basic-syntax/"
                              className="text-blue-500"
                              target="_blank"
                            >
                              Markdown
                            </a>
                          </span>
                        </FormDescription>
                      </FormItem>
                    )}
                  />
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button type="button" variant="secondary">
                        <ViewIcon />
                        ตรวจสอบ
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-h-screen overflow-y-scroll lg:max-w-screen-lg">
                      <DialogHeader>
                        <DialogTitle>
                          ตัวอย่างคำอธิบายของงานที่มอบหมาย
                        </DialogTitle>
                        <DialogDescription></DialogDescription>
                      </DialogHeader>
                      <Markdown
                        content={formCreateAssignment.watch("description")}
                      />
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button variant="outline" type="button">
                            ปิด
                          </Button>
                        </DialogClose>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <FormField
                    control={formCreateAssignment.control}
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
                    control={formCreateAssignment.control}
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
                                  ? field.value.toLocaleDateString()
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
                          formCreateAssignment.resetField("expiredAt");
                        }
                      }}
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
                  <Button type="submit">สร้าง</Button>
                </form>
              </Form>
            </div>
          </CardContent>
        </Card>
      </ClassroomLayout>
    </Fragment>
  );
}

export const getServerSideProps: GetServerSideProps<
  CreateAssignmentPageProps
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
