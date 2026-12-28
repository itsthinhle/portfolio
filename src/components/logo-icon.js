import {homePage} from "@/constants/page-metadata";
import {HugeiconsIcon} from "@hugeicons/react";
import {QuillWrite02Icon} from "@hugeicons-pro/core-stroke-sharp";
import Link from "next/link";

export default function LogoIcon({
  onClick
}) {
  return (
    <Link
      aria-label={'Website logo'}
      href={homePage.path}
      onClick={onClick}>
      <HugeiconsIcon icon={QuillWrite02Icon} size={32} />
    </Link>
  );
}