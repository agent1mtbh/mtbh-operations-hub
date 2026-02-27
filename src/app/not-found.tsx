import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound(): React.JSX.Element {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3">
      <h2 className="text-xl font-semibold">Document not found</h2>
      <Button asChild><Link href="/dashboard">Return to dashboard</Link></Button>
    </div>
  );
}
