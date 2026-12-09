"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Link>;

/**
 * Link that keeps in-page anchors working from any route.
 * On the home page `#about` scrolls in place; on `/terms` it becomes `/#about`.
 */
export default function HashLink({ href, ...rest }: Props) {
  const pathname = usePathname();
  const isHash = typeof href === "string" && href.startsWith("#");
  const resolved = isHash && pathname !== "/" ? `/${href}` : href;

  return <Link href={resolved} {...rest} />;
}
