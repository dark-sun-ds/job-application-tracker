import { Briefcase } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { getSession } from "@/lib/auth/auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback } from "../ui/avatar";
import DropdownSignOutBtn from "../ui/dropdown-sign-out-btn";
import { ROUTES } from "@/const/routes";

async function Navbar() {
  const session = await getSession();
  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="container mx-auto flex justify-between h-20 items-center px-4">
        <Link
          href={ROUTES.MAIN}
          className="flex items-center gap-2 text-xl font-semibold text-primary"
        >
          <Briefcase />
          Job Tracker
        </Link>
        <div className="flex items-center gap-4 ">
          {session?.user ? (
            <>
              <Link
                href={ROUTES.DASHBOARD}
                className="ml-4 text-lg font-medium text-primary hover:text-mist-700"
              >
                <Button variant="primary" className="text-m">
                  Dashboard
                </Button>
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Avatar>
                    <AvatarFallback className="bg-white border border-primary text-primary">
                      {session.user.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="min-w-fit p-3">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="border-b border-primary p-0 pb-3 mb-3">
                      <div>
                        <p className="text-xl text-foreground font-bold">
                          {session.user.name}
                        </p>
                        <p className="text-base ">{session.user.email}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownSignOutBtn />
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Link
                href={ROUTES.SIGN_IN}
                className="ml-4 text-lg font-medium text-primary hover:text-mist-700"
              >
                <Button variant="secondary" className="text-m">
                  Log In
                </Button>
              </Link>
              <Link
                href={ROUTES.SIGN_UP}
                className="ml-4 text-lg font-medium text-primary hover:text-mist-700"
              >
                <Button variant="primary" className="text-m">
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
