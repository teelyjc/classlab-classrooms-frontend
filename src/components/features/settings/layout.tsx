import { Fragment, ReactNode } from "react";

import { Breadcrumbs } from "@/components/features/assignments/breadcrumbs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Classroom } from "@/domains/classrooms";

type SettingLayoutProps = {
  children: ReactNode;
  classroom: Classroom;
};
export function SettingLayout({ children, classroom }: SettingLayoutProps) {
  return (
    <Fragment>
      <div className="container my-5 space-y-5">
        <Breadcrumbs state={3} classroom={classroom} />

        <Card className="w-full">
          <CardHeader className="border-b">
            <CardTitle>การตั้งค่า</CardTitle>
            <CardDescription>จัดการการตั้งค่าของห้องเรียน</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">{children}</CardContent>
        </Card>
      </div>
    </Fragment>
  );
}
