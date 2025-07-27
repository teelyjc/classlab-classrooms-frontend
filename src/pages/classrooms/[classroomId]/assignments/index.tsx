import { EllipsisIcon } from "lucide-react";
import { GetServerSideProps } from "next";
import Link from "next/link";
import { useRouter } from "next/router";
import { Fragment, useEffect } from "react";

import { NavigationBar } from "@/components/common/navbar";
import { Breadcrumbs } from "@/components/features/assignments/breadcrumbs";
import { AssignmentTools } from "@/components/features/assignments/tools";
import { ClassroomLayout } from "@/components/features/classrooms/layout";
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
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { StatusString } from "@/domains/assignments";
import { useAssignments } from "@/hooks/assignments";
import { useClassroom } from "@/hooks/classrooms";
import { pageUrls } from "@/libs/constants";

type AssignmentPageProps = {
  classroomId: string;
};

function AssignmentPage({ classroomId }: AssignmentPageProps) {
  const router = useRouter();

  const { assignments, update: updateAssignments } = useAssignments();
  const { classroom, update: updateClassroom } = useClassroom();

  useEffect(() => {
    updateClassroom(classroomId);
    updateAssignments(classroomId, { limit: "25", page: "1" });
  }, [updateClassroom, updateAssignments, classroomId]);

  useEffect(() => {
    console.log(assignments);
  }, [assignments]);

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

        <Card className="pt-0 pb-2.5">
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
                      <TableCell
                        className="cursor-pointer"
                        onClick={() => {
                          router.push(
                            pageUrls.assignmentUrl(classroomId, assignment.id),
                          );
                        }}
                      >
                        {assignment.title} <br />
                        {assignment.description}
                      </TableCell>
                      <TableCell>{StatusString(assignment.status)}</TableCell>
                      <TableCell>
                        {new Date(assignment.createdAt).toLocaleString()}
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
                            <DropdownMenuItem variant="destructive">
                              ลบ
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Pagination className="justify-end space-x-2.5">
          <div className="flex flex-row space-x-1.5">
            <p className="my-auto">จำนวนที่ต้องการแสดง</p>
            <Select defaultValue="25">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="15">15</SelectItem>
                  <SelectItem value="25">25</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                  <SelectItem value="75">75</SelectItem>
                  <SelectItem value="100">100</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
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
        </Pagination>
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
