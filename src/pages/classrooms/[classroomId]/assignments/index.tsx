import { formatDistance } from "date-fns";
import * as thTH from "date-fns/locale/th";
import { BookOpenIcon, EllipsisIcon, PlayIcon } from "lucide-react";
import { GetServerSideProps } from "next";
import Link from "next/link";
import { Fragment, useEffect } from "react";

import { NavigationBar } from "@/components/common/navbar";
import { Breadcrumbs } from "@/components/features/assignments/breadcrumbs";
import { AssignmentTools } from "@/components/features/assignments/tools";
import { ClassroomLayout } from "@/components/features/classrooms/layout";
import { LoadingScreen } from "@/components/features/loading-screen";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAuth } from "@/contexts/auth-context";
import { StatusString } from "@/domains/assignments";
import { UserRole } from "@/domains/users";
import { useAssignments } from "@/hooks/assignments";
import { useClassroom } from "@/hooks/classrooms";
import { useDocuments, useLessons } from "@/hooks/lessons";
import { useRouter } from "@/hooks/router";
import { pageUrls } from "@/libs/constants";

type AssignmentPageProps = {
  classroomId: string;
};

function AssignmentPage({ classroomId }: AssignmentPageProps) {
  const { user } = useAuth();
  const { router } = useRouter();
  const {
    assignments,
    update: updateAssignments,
    remove: removeAssignment,
  } = useAssignments();
  const { classroom, update: updateClassroom } = useClassroom();
  const { lessons, update: updateLessons, remove: removeLesson } = useLessons();
  const { documents, update: updateDocuments } = useDocuments();

  useEffect(() => {
    updateClassroom(classroomId);
    updateAssignments(classroomId, { limit: "25", page: "1" });
    updateLessons(classroomId);
    updateDocuments(classroomId);
  }, [
    updateClassroom,
    updateAssignments,
    updateLessons,
    updateDocuments,
    classroomId,
  ]);

  if (!user) {
    return <LoadingScreen />;
  }

  return (
    <Fragment>
      <NavigationBar />

      <ClassroomLayout>
        <div className="flex flex-col space-y-2.5">
          {classroom ? (
            <Fragment>
              <Breadcrumbs state={1} classroom={classroom} />
              <AssignmentTools classroomId={classroomId} />
            </Fragment>
          ) : (
            <Skeleton className="h-8 w-[30%]" />
          )}
        </div>

        <Card className="my-5 py-0">
          <CardHeader className="flex flex-col items-stretch border-b !p-0 sm:flex-row">
            <div className="flex flex-1 flex-col justify-center gap-1 px-6 pt-4 pb-3 sm:!py-0">
              {classroom ? (
                <Fragment>
                  <CardTitle>{classroom.title}</CardTitle>
                  <CardDescription>{classroom.description}</CardDescription>
                </Fragment>
              ) : (
                <Fragment>
                  <Skeleton className="h-5 w-[40%]" />
                  <Skeleton className="h-10 w-[80%]" />
                </Fragment>
              )}
            </div>
            <div className="flex">
              <div className="relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left transition duration-200 ease-in-out even:border-l hover:bg-slate-50 sm:border-t-0 sm:border-l sm:px-8 sm:py-6">
                <span className="text-muted-foreground text-xs">จำนวนงาน</span>
                <span className="text-lg font-bold sm:text-3xl">
                  {classroom?.assignmentCount}
                </span>
              </div>
              <div className="relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left transition duration-200 ease-in-out even:border-l hover:bg-slate-50 sm:border-t-0 sm:border-l sm:px-8 sm:py-6">
                <span className="text-muted-foreground text-xs">
                  จำนวนผู้เข้าร่วม
                </span>
                <span className="text-lg font-bold sm:text-3xl">
                  {classroom?.participantCount}
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance">
              เอกสารประกอบการเรียน
            </h1>
            <Table>
              <TableCaption>
                เนื้อหาบทเรียนที่เป็นรูปแบบเอกสารจะปรากฏที่นี่
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>ลำดับ</TableHead>
                  <TableHead>ชื่อ</TableHead>
                  <TableHead>คำอธิบาย</TableHead>
                  <TableHead>สร้างเมื่อ</TableHead>
                  <TableHead className="text-right">-</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {documents &&
                  documents.map((lesson, i) => (
                    <TableRow key={lesson.id}>
                      <TableCell>{i + 1}</TableCell>
                      <TableCell>{lesson.title}</TableCell>
                      <TableCell>{lesson.description}</TableCell>
                      <TableCell>
                        {formatDistance(
                          new Date(lesson.createdAt),
                          new Date(),
                          {
                            locale: thTH.th,
                          },
                        )}
                      </TableCell>
                      <TableCell className="space-x-2 text-right">
                        <Button variant="secondary" asChild>
                          <Link
                            href={pageUrls.docsReadUrl(classroomId, lesson.id)}
                          >
                            <BookOpenIcon />
                          </Link>
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="secondary">
                              <EllipsisIcon />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem asChild>
                              <Link
                                href={pageUrls.docsReadUrl(
                                  classroomId,
                                  lesson.id,
                                )}
                              >
                                อ่าน
                              </Link>
                            </DropdownMenuItem>
                            {user.role === UserRole.Pro && (
                              <DropdownMenuItem
                                variant="destructive"
                                onClick={async () => {
                                  removeLesson(classroomId, lesson.id);
                                }}
                              >
                                ลบ
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="m-0 py-8">
          <CardHeader>
            <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance">
              วีดีโอบทเรียน
            </h1>
          </CardHeader>
          <CardContent>
            <Table>
              <TableCaption>
                เนื้อหาบทเรียนทั้งหมดที่ผู้ดูแลได้เพิ่มไว้
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>ลำดับ</TableHead>
                  <TableHead>ชื่อ</TableHead>
                  <TableHead>คำอธิบาย</TableHead>
                  <TableHead>สร้างเมื่อ</TableHead>
                  <TableHead className="text-right">-</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lessons &&
                  lessons.map((lesson, i) => (
                    <TableRow key={lesson.id}>
                      <TableCell>{i + 1}</TableCell>
                      <TableCell>{lesson.title}</TableCell>
                      <TableCell>{lesson.description}</TableCell>
                      <TableCell>
                        {formatDistance(
                          new Date(lesson.createdAt),
                          new Date(),
                          {
                            locale: thTH.th,
                          },
                        )}
                      </TableCell>
                      <TableCell className="space-x-2 text-right">
                        <Button
                          variant="secondary"
                          className="cursor-pointer"
                          onClick={() =>
                            router.push(
                              pageUrls.lessonWatchUrl(classroomId, lesson.id),
                            )
                          }
                        >
                          <PlayIcon />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="secondary">
                              <EllipsisIcon />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem asChild>
                              <Link
                                href={pageUrls.lessonWatchUrl(
                                  classroomId,
                                  lesson.id,
                                )}
                              >
                                ดู
                              </Link>
                            </DropdownMenuItem>
                            {user.role === UserRole.Pro && (
                              <DropdownMenuItem
                                variant="destructive"
                                onClick={async () => {
                                  removeLesson(classroomId, lesson.id);
                                }}
                              >
                                ลบ
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="my-5 pb-2.5">
          <CardHeader>
            <CardTitle className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance">
              แบบฝึกหัด
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableCaption>รายการของงานในชั้นเรียน</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">อันดับ</TableHead>
                  <TableHead>ชื่องาน</TableHead>
                  <TableHead>สถานะ</TableHead>
                  <TableHead>มอบหมายเมื่อ</TableHead>
                  <TableHead>กำหนดส่ง</TableHead>
                  <TableHead className="text-right">-</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {classroom &&
                  assignments &&
                  assignments.map((assignment, idx) => (
                    <TableRow key={assignment.id}>
                      <TableCell className="font-medium">{idx + 1}</TableCell>
                      <TableCell>{assignment.title}</TableCell>
                      <TableCell>{StatusString(assignment.status)}</TableCell>
                      <TableCell>
                        {formatDistance(
                          new Date(assignment.createdAt),
                          new Date(),
                          { locale: thTH.th },
                        )}
                        ที่แล้ว
                      </TableCell>
                      <TableCell>
                        {assignment.expiredAt
                          ? new Date(assignment.expiredAt).toLocaleString()
                          : "ไม่มีกำหนดส่ง"}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="secondary">
                              <EllipsisIcon />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            {user.role === UserRole.Pro ? (
                              <DropdownMenuItem asChild>
                                <Link
                                  href={pageUrls.assignmentUrl(
                                    classroomId,
                                    assignment.id,
                                  )}
                                >
                                  รายละเอียด
                                </Link>
                              </DropdownMenuItem>
                            ) : (
                              <DropdownMenuItem asChild>
                                <Link
                                  href={pageUrls.submissionsCreateUrl(
                                    classroomId,
                                    assignment.id,
                                  )}
                                >
                                  ส่งงาน
                                </Link>
                              </DropdownMenuItem>
                            )}
                            {user.role === UserRole.Pro && (
                              <Fragment>
                                <DropdownMenuItem asChild>
                                  <Link
                                    href={pageUrls.assignmentEditUrl(
                                      classroomId,
                                      assignment.id,
                                    )}
                                  >
                                    แก้ไข
                                  </Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                {user.role === UserRole.Pro && (
                                  <DropdownMenuItem
                                    variant="destructive"
                                    onClick={() => {
                                      removeAssignment(
                                        classroomId,
                                        assignment.id,
                                      );
                                    }}
                                  >
                                    ลบ
                                  </DropdownMenuItem>
                                )}
                              </Fragment>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>

            {/* <Pagination className="justify-end space-x-2.5">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious href="#" />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">1</PaginationLink>
                  <PaginationLink href="#">2</PaginationLink>
                  <PaginationLink href="#">3</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext href="#" />
                </PaginationItem>
              </PaginationContent>
            </Pagination> */}
          </CardContent>
        </Card>
      </ClassroomLayout>
    </Fragment>
  );
}

export default AssignmentPage;

export const getServerSideProps: GetServerSideProps<
  AssignmentPageProps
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
