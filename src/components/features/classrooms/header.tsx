import { zodResolver } from "@hookform/resolvers/zod";
import { FilePlusIcon, HousePlusIcon } from "lucide-react";
import { Fragment, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/contexts/auth-context";
import { CreateClassroom, JoinClassroom } from "@/domains/classrooms";
import {
  CreateClassroomScheme,
  JoinClassroomScheme,
} from "@/domains/classrooms";
import { UserRole } from "@/domains/users";

type ClassroomsHeaderProps = {
  size: number;
  createClassroom: (params: CreateClassroom) => Promise<void>;
  joinClassroom: (params: JoinClassroom) => Promise<void>;
  setSearchText: (searchText: string) => void;
};

export function ClassroomsHeader({
  size,
  createClassroom,
  joinClassroom,
  setSearchText,
}: ClassroomsHeaderProps) {
  const { user } = useAuth();
  const [isCreateFormOpen, setIsCreateFormOpen] = useState<boolean>(false);
  const [isJoinFormOpen, setIsJoinFormOpen] = useState<boolean>(false);

  const createForm = useForm<CreateClassroom>({
    resolver: zodResolver(CreateClassroomScheme),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  const onCreateClassroomSubmit = ({ title, description }: CreateClassroom) => {
    createClassroom({ title, description });
    toast("สำเร็จ !", { description: "สร้างห้องเรียนเรียบร้อย" });
    createForm.reset();
    setIsCreateFormOpen(false);
  };

  const joinForm = useForm<JoinClassroom>({
    resolver: zodResolver(JoinClassroomScheme),
    defaultValues: {
      code: "",
    },
  });

  const onJoinFormSubmit = ({ code }: JoinClassroom) => {
    joinClassroom({ code });
    toast("สำเร็จ !", { description: "เข้าร่วมรายวิชาแล้ว" });
    joinForm.reset();
    setIsJoinFormOpen(false);
  };

  return (
    <Fragment>
      <h2 className="scroll-m-20 border-b pb-2 text-2xl font-semibold tracking-tight first:mt-0">
        รายวิชาของคุณ{" "}
        <Badge className="h-8 min-w-8 rounded-full px-1" variant="secondary">
          {size}
        </Badge>
      </h2>

      <div className="flex flex-row space-x-1.5">
        <Input
          placeholder="ค้นหารายวิชาของคุณ"
          onChange={(e) => setSearchText(e.currentTarget.value)}
        />

        <Dialog open={isJoinFormOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setIsJoinFormOpen(true)}>
              <FilePlusIcon />
              <span>เข้าร่วม</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="[&>button]:hidden">
            <Form {...joinForm}>
              <form
                onSubmit={joinForm.handleSubmit(onJoinFormSubmit)}
                className="space-y-4"
              >
                <DialogHeader>
                  <DialogTitle>เข้าร่วมรายวิชา</DialogTitle>
                  <DialogDescription>
                    คุณสามารถเข้าร่วมรายวิชาของคุณได้
                    โดยการกรอกรหัสเข้าร่วมที่ได้รับจากผู้ดูแลห้องเรียนที่นี่
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-3">
                  <FormField
                    control={joinForm.control}
                    name="code"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>รหัสเข้าร่วมรายวิชา</FormLabel>
                        <FormControl>
                          <Input
                            type="text"
                            placeholder="รหัสเข้าร่วม"
                            {...field}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
                <DialogFooter>
                  <Button type="submit" variant="default">
                    เข้าร่วม
                  </Button>
                  <DialogClose asChild onClick={() => setIsJoinFormOpen(false)}>
                    <Button type="button" variant="secondary">
                      ยกเลิก
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
        {user && user.role == UserRole.Pro && (
          <Dialog open={isCreateFormOpen}>
            <DialogTrigger asChild>
              <Button
                variant="secondary"
                onClick={() => setIsCreateFormOpen(true)}
              >
                <HousePlusIcon />
                <span>สร้าง</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="[&>button]:hidden">
              <Form {...createForm}>
                <form
                  onSubmit={createForm.handleSubmit(onCreateClassroomSubmit)}
                  className="space-y-4"
                >
                  <DialogHeader>
                    <DialogTitle>สร้างรายวิชา</DialogTitle>
                    <DialogDescription>
                      สร้างรายวิชาเพื่อให้นักเรียนและนักศึกษาของคุณเข้าร่วม
                    </DialogDescription>
                  </DialogHeader>
                  <FormField
                    name="title"
                    control={createForm.control}
                    render={({ field }) => (
                      <FormItem>
                        <div className="grid gap-3">
                          <FormLabel>ชื่อรายวิชา</FormLabel>
                          <FormControl>
                            <Input
                              type="text"
                              placeholder="ชื่อรายวิชา"
                              {...field}
                            />
                          </FormControl>
                        </div>
                      </FormItem>
                    )}
                  />
                  <FormField
                    name="description"
                    control={createForm.control}
                    render={({ field }) => (
                      <FormItem>
                        <div className="grid gap-3">
                          <FormLabel>คำอธิบายห้องเรียน</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="คำอธบายห้องเรียน"
                              {...field}
                            />
                          </FormControl>
                        </div>
                      </FormItem>
                    )}
                  />
                  <DialogFooter>
                    <Button
                      type="submit"
                      variant="default"
                      className="cursor-pointer"
                    >
                      สร้าง
                    </Button>
                    <DialogClose
                      asChild
                      onClick={() => setIsCreateFormOpen(false)}
                    >
                      <Button type="button" variant="secondary">
                        ยกเลิก
                      </Button>
                    </DialogClose>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </Fragment>
  );
}
