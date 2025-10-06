import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { Fragment, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { NavigationBar } from "@/components/common/navbar";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "@/hooks/router";
import { pageUrls } from "@/libs/constants";

function SignInPage() {
  const { signIn, auth, isLoading, user } = useAuth();
  const { router } = useRouter();

  useEffect(() => {
    if (!isLoading && user) {
      router.push("/classrooms");
    }
  }, [isLoading, user, router]);

  const signInScheme = z.object({
    username: z.string().min(4, "ชื่อผู้ใช้ควรมีมากกว่า 5 ตัวอักษร"),
    password: z.string().min(8, "รหัสผ่านควรมีไม่น้อยกว่า 8 ตัวอักษร"),
  });

  const form = useForm<z.infer<typeof signInScheme>>({
    resolver: zodResolver(signInScheme),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const signInSubmit = async ({
    username,
    password,
  }: z.infer<typeof signInScheme>) => {
    signIn(username, password, async () => {
      form.reset();
      await auth();
      router.push(pageUrls.classroomsUrl);
    });
  };

  return (
    <Fragment>
      <NavigationBar />

      <div className="mx-auto mt-5 max-w-sm space-y-4">
        <h1 className="text-center">เข้าสู่ระบบ</h1>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(signInSubmit)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ชื่อผู้ใช้งาน</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>รหัสผ่าน</FormLabel>
                  <FormControl>
                    <Input {...field} type="password" />
                  </FormControl>
                </FormItem>
              )}
            />
            <Button className="cursor-pointer" type="submit">
              เข้าสู่ระบบ
            </Button>
            <Button variant="link" asChild>
              <Link href={pageUrls.signUpUrl}>สมัครสมาชิก</Link>
            </Button>
          </form>
        </Form>
      </div>
    </Fragment>
  );
}

export default SignInPage;
