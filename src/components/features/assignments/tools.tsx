import { CogIcon, SquarePenIcon } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type AssignmentToolsProps = {
  classroomId: string;
};

export function AssignmentTools({ classroomId }: AssignmentToolsProps) {
  return (
    <div>
      <Button asChild>
        <Link href={`/classrooms/${classroomId}/assignments/create`}>
          <SquarePenIcon />
          <span>สร้าง</span>
        </Link>
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className="cursor-pointer">
            <CogIcon />
            <span>ตั้งค่า</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuLabel>ห้องเรียน</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href={`/classrooms/${classroomId}/settings`}>
              ตั้งค่าห้องเรียน
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href={`/classrooms/${classroomId}/participants`}>
              ผู้เข้าร่วม
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
