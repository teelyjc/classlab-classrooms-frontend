import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { Fragment } from "react";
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
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { SignUpUser, signUpUser } from "@/domains/users";
import { useRouter } from "@/hooks/router";
import { isHttpError } from "@/libs/api";
import { pageUrls } from "@/libs/constants";
import { handleError } from "@/libs/error";
import { usersService } from "@/services/users";

function SignUpPage() {
  const { router } = useRouter();
  const signUpForm = useForm<z.infer<typeof signUpUser>>({
    resolver: zodResolver(signUpUser),
    defaultValues: {
      email: "",
      username: "",
      password: "",
      confirmPassword: "",
      firstname: "",
      lastname: "",
    },
  });

  const signUpSubmit = (v: SignUpUser) => {
    usersService.signUp(v).then((r) => {
      if (isHttpError(r)) {
        return handleError(r);
      }
      signUpForm.reset();
      router.push(pageUrls.signInUrl);
    });
  };

  return (
    <Fragment>
      <NavigationBar />

      <div className="mx-auto mt-5 max-w-sm space-y-4">
        <Form {...signUpForm}>
          <form
            onSubmit={signUpForm.handleSubmit(signUpSubmit)}
            className="space-y-4"
          >
            <FormField
              control={signUpForm.control}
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
              control={signUpForm.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>อีเมล</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={signUpForm.control}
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

            <FormField
              control={signUpForm.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ยืนยันรหัสผ่าน</FormLabel>
                  <FormControl>
                    <Input {...field} type="password" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={signUpForm.control}
              name="firstname"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ชื่อจริง</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={signUpForm.control}
              name="lastname"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>นามสกุล</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                </FormItem>
              )}
            />

            <Button type="submit">สมัครสมาชิก</Button>
            <Button variant="link" asChild>
              <Link href={pageUrls.signInUrl}>เข้าสู่ระบบ</Link>
            </Button>
          </form>
        </Form>
      </div>
    </Fragment>
  );
}

export default SignUpPage;
