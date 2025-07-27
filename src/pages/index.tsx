import Link from "next/link";
import { Fragment } from "react";

import { Button } from "@/components/ui/button";

function IndexPage() {
  return (
    <Fragment>
      <div className="container my-5">
        <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
          ClassLab Self-Hosted Classroom Platform
        </h1>
        <p className="text-center leading-7 [&:not(:first-child)]:mt-6">
          <b>ClassLab</b> ระบบห้องเรียนแบบโฮสต์ด้วยตนเอง (Self-Hosted Classroom
          Management) <br />
          แพลตฟอร์มสำหรับระหว่างนักเรียนและนักศึกษากับอาจารย์ที่จะช่วยเสริมสร้างการมีส่วนร่วมการเรียนรู้และประสบการณ์
        </p>
        <div className="mt-5 flex flex-row justify-center space-x-2.5">
          <Button asChild variant="default">
            <Link href="/signin">เข้าสู่ระบบ</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/docs">คู่มือการใช้งาน</Link>
          </Button>
        </div>
      </div>
    </Fragment>
  );
}

export default IndexPage;
