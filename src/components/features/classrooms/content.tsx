import { ClassroomCard } from "@/components/features/classrooms/card";
import { Classroom } from "@/domains/classrooms";

type ClassroomsContentProps = {
  classrooms: Classroom[];
  searchText: string;
};

export function ClassroomsContent({
  classrooms,
  searchText,
}: ClassroomsContentProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-4">
      {classrooms &&
        classrooms
          .filter((c) =>
            c.title.toLowerCase().includes(searchText.toLowerCase()),
          )
          .map((classroom) => (
            <ClassroomCard classroom={classroom} key={classroom.id} />
          ))}
    </div>
  );
}
