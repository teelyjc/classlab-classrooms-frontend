import { ClassroomCard } from "@/components/features/classrooms/card";
import { Classroom } from "@/domains/classrooms";

type ClassroomsContentProps = {
  classrooms: Classroom[];
};

export function ClassroomsContent({ classrooms }: ClassroomsContentProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-4">
      {classrooms &&
        classrooms.map((classroom) => (
          <ClassroomCard classroom={classroom} key={classroom.id} />
        ))}
    </div>
  );
}
