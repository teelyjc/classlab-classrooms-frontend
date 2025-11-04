import { formatDistance } from "date-fns";
import { th } from "date-fns/locale";
import { DownloadIcon, MenuIcon } from "lucide-react";
import { GetServerSideProps } from "next";
import { Fragment, useEffect } from "react";

import { NavigationBar } from "@/components/common/navbar";
import { Breadcrumbs } from "@/components/features/assignments/breadcrumbs";
import { ClassroomLayout } from "@/components/features/classrooms/layout";
import { LoadingScreen } from "@/components/features/loading-screen";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SubmissionInfo } from "@/domains/submissions";
import { useAssignment } from "@/hooks/assignments";
import { useClassroom } from "@/hooks/classrooms";
import { useSubmissions } from "@/hooks/submissions";
import { http } from "@/libs/api";
import { apiUrls } from "@/libs/constants";

type SubmissionsPageProps = {
  classroomId: string;
  assignmentId: string;
};

export const getServerSideProps: GetServerSideProps<
  SubmissionsPageProps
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

export default function SubmissionsPage({
  classroomId,
  assignmentId,
}: SubmissionsPageProps) {
  const { update: updateClassroom, classroom } = useClassroom();
  const { update: updateAssignment, assignment } = useAssignment();
  const { update: updateSubmissions, submissions } = useSubmissions();

  useEffect(() => {
    if (classroomId && assignmentId) {
      updateClassroom(classroomId);
      updateAssignment(classroomId, assignmentId);
      updateSubmissions(classroomId, assignmentId);
    }
  }, [
    classroomId,
    assignmentId,
    updateAssignment,
    updateClassroom,
    updateSubmissions,
  ]);

  const handleDownload = (
    classroomId: string,
    assignmentId: string,
    submission: SubmissionInfo,
  ) => {
    http
      .get(
        apiUrls.downloadSubmissionUrl(
          classroomId,
          assignmentId,
          submission.submissionId,
        ),
        {
          responseType: "blob",
          headers: { "Content-Type": "application/zip, */*" },
        },
      )
      .then((r) => {
        const url = window.URL.createObjectURL(new Blob([r.data]));
        const link = document.createElement("a");
        link.href = url;
        link.download = `${assignment?.title}-${submission.ownerFullname}.zip`;
        link.click();
      });
  };

  if (!classroom || !assignment) {
    return <LoadingScreen />;
  }

  return (
    <Fragment>
      <NavigationBar />
      <ClassroomLayout>
        <Breadcrumbs
          classroom={classroom}
          assignment={assignment}
          state={1.3}
        />

        <Card>
          <CardContent>
            <Table>
              <TableCaption>รายการงานทั้งหมดที่ได้รับ</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">ลำดับ</TableHead>
                  <TableHead>ผู้ส่ง</TableHead>
                  <TableHead>ส่งเมื่อ</TableHead>
                  <TableHead className="text-right">ตรวจสอบ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {submissions &&
                  submissions.map((submission, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{i + 1}</TableCell>
                      <TableCell>{submission.ownerFullname}</TableCell>
                      <TableCell>
                        {formatDistance(
                          new Date(submission.createdAt),
                          new Date(),
                          { locale: th },
                        )}
                        ที่แล้ว
                      </TableCell>
                      <TableCell className="space-x-2 text-right">
                        <Button
                          variant="outline"
                          onClick={() =>
                            handleDownload(
                              submission.classroomId,
                              submission.assignmentId,
                              submission,
                            )
                          }
                        >
                          <DownloadIcon />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline">
                              <MenuIcon />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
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
      </ClassroomLayout>
    </Fragment>
  );
}
