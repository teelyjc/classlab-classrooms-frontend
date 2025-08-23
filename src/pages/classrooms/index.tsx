import { NavigationBar } from "@/components/common/navbar";
import { AuthRoute } from "@/components/features/auth/auth-route";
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
    <AuthRoute>
      <NavigationBar />

      <ClassroomLayout>
        <ClassroomsHeader
          size={size}
          createClassroom={createClassroom}
          joinClassroom={joinClassroom}
        />
        <ClassroomsContent classrooms={classrooms} />
      </ClassroomLayout>
    </AuthRoute>
  );
}

export default ClassroomsListPage;
