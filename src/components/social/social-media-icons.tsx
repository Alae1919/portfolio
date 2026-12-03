"use client";

import { useInView } from "motion/react";
import React, { useRef } from "react";
import { buttonVariants } from "../ui/button";
import { SiGithub, SiInstagram, SiLinkedin, SiX } from "react-icons/si";
import { config } from "@/data/config";
import Link from "next/link";

const BUTTONS = [
  {
    name: "GitHub",
    href: config.social.github,
    icon: <SiGithub size={"24"} color={"#fff"} />,
  },
  {
    name: "LinkedIn",
    href: config.social.linkedin,
    icon: <SiLinkedin size={"24"} color={"#fff"} />,
  },
  {
    name: "Twitter",
    href: config.social.twitter,
    icon: <SiX size={"24"} color={"#fff"} />,
  },
  {
    name: "Instagram",
    href: config.social.instagram,
    icon: <SiInstagram size={"24"} color={"#fff"} />,
  },
];

const SocialMediaButtons = () => {
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true });
  return (
    <div ref={ref} className="z-10">
      {show &&
        BUTTONS.filter((button) => Boolean(button.href)).map((button) => (
          // one interactive element with a name: the link itself, styled as a button
          <Link href={button.href} key={button.name} target="_blank" rel="noopener noreferrer" aria-label={button.name}
            className={buttonVariants({ variant: "ghost" })}>
            <span aria-hidden="true">{button.icon}</span>
          </Link>
        ))}
    </div>
  );
};

export default SocialMediaButtons;
