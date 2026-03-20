import { NextRequest, NextResponse } from "next/server";
import { getSession } from "./lib/auth/auth";
import { ROUTES } from "./const/routes";

export default async function proxy(req: NextRequest) {
  const session = await getSession();

  const isSignInPage = req.nextUrl.pathname.startsWith(ROUTES.SIGN_IN);
  const isSignUpPage = req.nextUrl.pathname.startsWith(ROUTES.SIGN_UP);

  if ((isSignInPage || isSignUpPage) && session?.user) {
    return NextResponse.redirect(new URL(ROUTES.DASHBOARD, req.url));
  }

  return NextResponse.next();
}
