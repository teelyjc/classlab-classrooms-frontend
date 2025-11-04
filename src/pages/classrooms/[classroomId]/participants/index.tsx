import { formatDistance } from "date-fns";
import * as thTH from "date-fns/locale/th";
import { GetServerSideProps } from "next";
import { Fragment, useEffect } from "react";

import { NavigationBar } from "@/components/common/navbar";
import { Breadcrumbs } from "@/components/features/assignments/breadcrumbs";
import { ClassroomLayout } from "@/components/features/classrooms/layout";
import { LoadingScreen } from "@/components/features/loading-screen";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useClassroom } from "@/hooks/classrooms";

type ClassroomParticipantsPageProps = {
  classroomId: string;
};

export default function ClassroomParticipants({
  classroomId,
}: ClassroomParticipantsPageProps) {
  const {
    update: updateClassroom,
    updateParticipant,
    participants,
    classroom,
  } = useClassroom();

  useEffect(() => {
    updateClassroom(classroomId);
    updateParticipant(classroomId);
  }, [updateClassroom, updateParticipant, classroomId]);

  if (!classroom) {
    return <LoadingScreen />;
  }

  return (
    <Fragment>
      <NavigationBar />

      <ClassroomLayout>
        <Breadcrumbs state={2} classroom={classroom} />

        <Card>
          <CardHeader>
            <CardTitle>ผู้เข้าร่วมห้องเรียน</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableCaption>ผู้เข้าร่วม</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">ลำดับ</TableHead>
                  <TableHead>ชื่อจริง</TableHead>
                  <TableHead>นามสกุล</TableHead>
                  <TableHead>เข้าร่วมเมื่อ</TableHead>
                  <TableHead className="text-right">-</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {participants &&
                  participants.map((participant, i) => (
                    <TableRow key={participant.id}>
                      <TableCell className="font-medium">{i + 1}</TableCell>
                      <TableCell>{participant.firstname}</TableCell>
                      <TableCell>{participant.lastname}</TableCell>
                      <TableCell>
                        {formatDistance(
                          new Date(participant.joinedAt),
                          new Date(),
                          { locale: thTH.th },
                        )}
                      </TableCell>
                      <TableCell className="text-right">-</TableCell>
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

export const getServerSideProps: GetServerSideProps<
  ClassroomParticipantsPageProps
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
