import { BookOpen, ChevronRight, Shield, Users } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { pageUrls } from "@/libs/constants";

function IndexPage() {
  return (
    <div className="bg-background min-h-screen">
      <div className="container mx-auto max-w-4xl px-6 py-20">
        {/* Hero Section */}
        <div className="mb-20 text-center">
          <Badge variant="secondary" className="mb-6">
            Self-Hosted Classroom Platform
          </Badge>

          <h1 className="text-foreground mb-6 scroll-m-20 text-5xl font-bold tracking-tight md:text-6xl">
            ClassLab
          </h1>

          <p className="text-muted-foreground mx-auto mb-10 max-w-2xl text-xl leading-relaxed">
            ระบบห้องเรียนแบบโฮสต์ด้วยตนเอง สำหรับนักเรียน นักศึกษา และอาจารย์
            <br />
            เสริมสร้างการมีส่วนร่วมและประสบการณ์การเรียนรู้
          </p>

          {/* CTA Buttons */}
          <div className="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="group" asChild>
              <Link href={pageUrls.classroomsUrl}>
                เข้าสู่ระบบ
                <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-16 grid gap-6 md:grid-cols-3">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6 text-center">
              <div className="bg-secondary mb-4 inline-flex rounded-lg p-3">
                <Users className="text-secondary-foreground h-6 w-6" />
              </div>
              <h3 className="text-foreground mb-2 text-lg font-semibold">
                เชื่อมต่อ
              </h3>
              <p className="text-muted-foreground text-sm">
                สร้างชุมชนการเรียนรู้ระหว่างนักเรียนและอาจารย์
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-6 text-center">
              <div className="bg-secondary mb-4 inline-flex rounded-lg p-3">
                <BookOpen className="text-secondary-foreground h-6 w-6" />
              </div>
              <h3 className="text-foreground mb-2 text-lg font-semibold">
                เรียนรู้
              </h3>
              <p className="text-muted-foreground text-sm">
                เครื่องมือที่ช่วยเพิ่มประสิทธิภาพการเรียนการสอน
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-6 text-center">
              <div className="bg-secondary mb-4 inline-flex rounded-lg p-3">
                <Shield className="text-secondary-foreground h-6 w-6" />
              </div>
              <h3 className="text-foreground mb-2 text-lg font-semibold">
                ปลอดภัย
              </h3>
              <p className="text-muted-foreground text-sm">
                ควบคุมข้อมูลด้วยตนเองแบบ Self-Hosted
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Simple Stats */}
        <div className="border-t pt-12">
          <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            <div>
              <div className="text-foreground text-2xl font-bold">
                Open Source
              </div>
              <div className="text-muted-foreground mt-1 text-sm">โค้ดเปิด</div>
            </div>
            <div>
              <div className="text-foreground text-2xl font-bold">
                Self-Hosted
              </div>
              <div className="text-muted-foreground mt-1 text-sm">โฮสต์เอง</div>
            </div>
            <div>
              <div className="text-foreground text-2xl font-bold">ฟรี</div>
              <div className="text-muted-foreground mt-1 text-sm">
                ไม่มีค่าใช้จ่าย
              </div>
            </div>
            <div>
              <div className="text-foreground text-2xl font-bold">ไม่จำกัด</div>
              <div className="text-muted-foreground mt-1 text-sm">
                ผู้ใช้งาน
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default IndexPage;
