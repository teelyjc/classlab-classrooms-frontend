import clsx from "clsx";
import { MenuIcon } from "lucide-react";
import React from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "@/hooks/router";

export function NavigationBar() {
  const { signOut, user } = useAuth();
  const { router } = useRouter();
  return (
    <div
      className={clsx(
        user ? "py-4" : "py-8",
        user && user.role === "Pro" ? "bg-black" : "bg-gray-700",
      )}
    >
      {user && (
        <div className="container flex justify-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                className={clsx(
                  user && user.role === "Normal" && "bg-white text-black",
                )}
              >
                <MenuIcon />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => {
                  signOut();
                  router.push("/");
                }}
                variant="destructive"
              >
                ออกจากระบบ
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
    </div>
  );
}
