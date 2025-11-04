import { ListIcon } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Classroom } from "@/domains/classrooms";

type ClassroomCardProps = {
  classroom: Classroom;
};

export function ClassroomCard({ classroom }: ClassroomCardProps) {
  return (
    <Card className="h-full border transition duration-200 ease-in-out hover:border-gray-300">
      <CardHeader>
        <Link
          href={`/classrooms/${classroom.id}/assignments`}
          key={classroom.id}
        >
          <CardTitle>{classroom.title}</CardTitle>
          <CardDescription className="line-clamp-3 overflow-hidden">
            {classroom.description}
          </CardDescription>
        </Link>
      </CardHeader>
      <CardFooter className="mt-auto">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              <ListIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem asChild>
              <Link href={`/classrooms/${classroom.id}/settings`}>ตั้งค่า</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={`/classrooms/${classroom.id}`}>เข้า</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardFooter>
    </Card>
  );
}
