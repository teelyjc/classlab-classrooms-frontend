import Link from "next/link";
import { ReactNode } from "react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Assignment } from "@/domains/assignments";
import { Classroom } from "@/domains/classrooms";

/**
 * 1 - For Assignment's routes
 * 1.4 - For Lesson's routes
 *
 * 2 - For Participants's routes
 *
 * 3 - For Settings's routes
 */
type BreadcrumbState = 1 | 1.1 | 1.2 | 1.3 | 1.4 | 1.5 | 1.5 | 2 | 3 | 4;

type BreadcrumbsProps = {
  state?: BreadcrumbState;
  classroom: Classroom;
  assignment?: Assignment;
  children?: ReactNode;
};

export function Breadcrumbs({
  state,
  children,
  classroom,
  assignment,
}: BreadcrumbsProps) {
  switch (state) {
    case 1:
      return (
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/classrooms">รายวิชาทั้งหมด</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{classroom.title}</BreadcrumbPage>
            </BreadcrumbItem>
            {children}
          </BreadcrumbList>
        </Breadcrumb>
      );

    case 1.1:
      return (
        <Breadcrumbs classroom={classroom}>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>สร้างงานในชั้นเรียน</BreadcrumbPage>
          </BreadcrumbItem>
        </Breadcrumbs>
      );
    case 1.2:
      return (
        <Breadcrumbs classroom={classroom}>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{assignment?.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </Breadcrumbs>
      );
    case 1.3: {
      return (
        <Breadcrumbs classroom={classroom}>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>ส่งงาน {assignment?.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </Breadcrumbs>
      );
    }
    case 1.4: {
      return (
        <Breadcrumbs classroom={classroom}>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>สื่อการสอน</BreadcrumbPage>
          </BreadcrumbItem>
        </Breadcrumbs>
      );
    }
    case 1.5: {
      return (
        <Breadcrumbs classroom={classroom}>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>เอกสารประกอบการเรียน</BreadcrumbPage>
          </BreadcrumbItem>
        </Breadcrumbs>
      );
    }
    case 2:
      return (
        <Breadcrumbs classroom={classroom}>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>ผู้เข้าร่วมทั้งหมด</BreadcrumbPage>
          </BreadcrumbItem>
        </Breadcrumbs>
      );

    case 3:
      return (
        <Breadcrumbs classroom={classroom}>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>ตั้งค่าห้องเรียน</BreadcrumbPage>
          </BreadcrumbItem>
        </Breadcrumbs>
      );

    case 4:
      return (
        <Breadcrumbs classroom={classroom}>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>บทเรียนทั้งหมด</BreadcrumbPage>
          </BreadcrumbItem>
        </Breadcrumbs>
      );

    default:
      return (
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/classrooms">รายวิชาทั้งหมด</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href={`/classrooms/${classroom.id}`}>
                  {classroom.title}
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            {children}
          </BreadcrumbList>
        </Breadcrumb>
      );
  }
}
