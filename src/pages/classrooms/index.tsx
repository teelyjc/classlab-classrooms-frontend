import { Fragment } from "react";

import { NavigationBar } from "@/components/common/navbar";
import { ClassroomsContent } from "@/components/features/classrooms/content";
import { ClassroomsHeader } from "@/components/features/classrooms/header";
import { ClassroomLayout } from "@/components/features/classrooms/layout";
import { useClassrooms } from "@/hooks/classrooms";

function ClassroomsListPage() {
  const {
    classrooms,
    size,
    create: createClassroom,
    join: joinClassroom,
  } = useClassrooms();

  return (
    <Fragment>
      <NavigationBar />

      <ClassroomLayout>
        <ClassroomsHeader
          size={size}
          createClassroom={createClassroom}
          joinClassroom={joinClassroom}
        />
        <ClassroomsContent classrooms={classrooms} />
      </ClassroomLayout>
    </Fragment>
  );
}

export default ClassroomsListPage;
