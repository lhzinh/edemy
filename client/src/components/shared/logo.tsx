import Link from "next/link";
import { GraduationCap } from "lucide-react";


export default function Logo() {
  return (
    <Link
      href="/"
      className={"flex w-fit items-center gap-2.5 font-semibold tracking-tight"}
    >
      <span className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-lg">
        <GraduationCap className="size-4" />
      </span>
      <span className="font-heading text-xl tracking-wide">Edemy</span>
    </Link>
  );
}