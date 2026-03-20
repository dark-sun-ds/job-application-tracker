"use client";
import { signOut } from "@/lib/auth/auth-client";
import { DropdownMenuItem } from "./dropdown-menu";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/const/routes";

const DropdownSignOutBtn = () => {
  const router = useRouter();
  return (
    <DropdownMenuItem
      onClick={async () => {
        const res = await signOut();
        if (res) {
          router.push(ROUTES.MAIN);
          router.refresh();
        } else {
            alert("An error ocurred while signing out")
        }
      }}
    >
      <p className="m-auto">Log Out</p>
    </DropdownMenuItem>
  );
};

export default DropdownSignOutBtn;
