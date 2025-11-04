import { GetServerSideProps } from "next";
import { ChangeEvent, Fragment, useEffect, useState } from "react";
import { toast } from "sonner";

import { Markdown } from "@/components/common/markdown";
import { NavigationBar } from "@/components/common/navbar";
import { Breadcrumbs } from "@/components/features/assignments/breadcrumbs";
import { ClassroomLayout } from "@/components/features/classrooms/layout";
import { LoadingScreen } from "@/components/features/loading-screen";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAssignment } from "@/hooks/assignments";
import { useClassroom } from "@/hooks/classrooms";
import { submissionService } from "@/services/submissions";

type SubmissionPageProps = {
  classroomId: string;
  assignmentId: string;
};

export const getServerSideProps: GetServerSideProps<
  SubmissionPageProps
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
}: SubmissionPageProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const { update: updateClassroom, classroom } = useClassroom();
  const { update: updateAssignment, assignment } = useAssignment();

  useEffect(() => {
    if (classroomId && assignmentId) {
      updateClassroom(classroomId);
      updateAssignment(classroomId, assignmentId);
    }
  }, [classroomId, assignmentId, updateAssignment, updateClassroom]);

  const handleAddFile = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      const file = files[0];
      setSelectedFiles([file]);
    }
  };

  const handleUploadFiles = () => {
    if (selectedFiles.length > 0) {
      submissionService
        .uploadAssignmentFiles(classroomId, assignmentId, selectedFiles)
        .then(() => {
          toast("สำเร็จ !", { description: "อัพโหลดไฟล์สำเร็จ" });
          setSelectedFiles([]);
        });
    } else {
      toast("ไม่สำเร็จ", { description: "คุณยังไม่ได้เพิ่มไฟล์ใดๆ" });
    }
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

        {assignment.description.length > 0 && (
          <Card>
            <CardContent>
              <Markdown content={assignment.description} />
            </CardContent>
          </Card>
        )}

        <div className="grid w-full max-w-sm items-center gap-3">
          <Label htmlFor="picture">ไฟล์งานที่ต้องการเพิ่ม</Label>
          <Input id="picture" type="file" onChange={handleAddFile} />
        </div>
        <Button
          variant="default"
          onClick={handleUploadFiles}
          className="cursor-pointer"
          disabled={
            assignment.expiredAt
              ? new Date(Date.now()) > new Date(assignment.expiredAt)
              : false
          }
        >
          ส่งงาน
        </Button>
      </ClassroomLayout>
    </Fragment>
  );
}
