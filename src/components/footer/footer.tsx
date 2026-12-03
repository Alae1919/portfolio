import React, { Suspense } from "react";
import Link from "next/link";
import { footer } from "./config";
import { buttonVariants } from "../ui/button";
import { cn } from "@/lib/utils";
import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";

function CopyrightYear() {
  const year = new Date().getFullYear();
  return <>{year}</>;
}

function Footer() {
  return (
    <footer className="flex w-full shrink-0 flex-col items-center gap-2 border-t border-border px-4 py-6 sm:flex-row md:px-6 sm:justify-between">
      <p className="text-xs text-gray-500 dark:text-gray-400">
        ©{" "}
        <Suspense fallback={null}>
          <CopyrightYear />
        </Suspense>{" "}
        {config.author}. Tous droits réservés.
      </p>
      <SocialMediaButtons />
      {footer.length > 0 && (
        <nav className="z-10 flex gap-4 sm:gap-6">
          {footer.map((link, index) => (
            <Link className={cn(buttonVariants({ variant: "link" }), "text-xs underline-offset-4 hover:underline")} href={link.href} key={`l_${index}`}>
              {link.title}
            </Link>
          ))}
        </nav>
      )}
    </footer>
  );
}

export default Footer;
