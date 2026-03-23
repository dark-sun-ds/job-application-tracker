import { Suspense } from "react";

export default function DashboardLayout({children}) {
  return (
    <Suspense fallback={<p>Loading ...</p>}>
      {children}
    </Suspense>
  );
}