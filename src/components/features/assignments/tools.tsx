import { CogIcon, FileIcon, SquarePenIcon, VideoIcon } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/auth-context";
import { UserRole } from "@/domains/users";
import { pageUrls } from "@/libs/constants";

type AssignmentToolsProps = {
  classroomId: string;
};

export function AssignmentTools({ classroomId }: AssignmentToolsProps) {
  const { user } = useAuth();
  if (!user) {
    return <h1>Loading..</h1>;
  }
  return (
    <div>
      {user.role === UserRole.Pro && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="cursor-pointer">
              <SquarePenIcon />
              <span>สร้าง</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem asChild>
              <Link href={pageUrls.lessonCreateUrl(classroomId)}>
                <VideoIcon />
                เพิ่มสื่อการสอน
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={pageUrls.assignmentCreateUrl(classroomId)}>
                <FileIcon />
                เพิ่มแบบฝึกหัด
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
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
          {user.role === UserRole.Pro && (
            <Fragment>
              <DropdownMenuItem asChild>
                <Link href={pageUrls.classroomSettingsUrl(classroomId)}>
                  ตั้งค่าห้องเรียน
                </Link>
              </DropdownMenuItem>
            </Fragment>
          )}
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
