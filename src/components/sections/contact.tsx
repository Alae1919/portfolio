"use client";
import { Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import Link from "next/link";

const ContactSection = () => (
  <SectionWrapper id="contact" className="min-h-[75vh] max-w-7xl mx-auto flex flex-col justify-center">
    {/* top-0: SectionHeader is sticky with top-[70px]; once made relative here, that
        offset would push the title 70px down onto the card below. */}
    <SectionHeader id="contact" className="relative top-0 mb-12" title={<>ÉCHANGEONS<br />ENSEMBLE</>} />
    <div className="mx-4 grid gap-5 rounded-2xl border border-border bg-card/70 p-7 backdrop-blur md:grid-cols-2 md:p-10">
      <div className="space-y-4">
        <p className="text-2xl font-semibold">Un projet, une opportunité ?</p>
        <p className="max-w-xl leading-relaxed text-muted-foreground">
          Je suis ouvert aux opportunités en ingénierie logicielle, développement full-stack, IA appliquée et cloud/DevOps.
        </p>
        <a href={`mailto:${config.email}`} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-medium text-primary-foreground">
          <Mail className="h-4 w-4" /> {config.email} <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
      <div className="flex flex-col justify-center gap-3">
        <Link href={config.social.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl border border-border p-4 transition-colors hover:bg-secondary/60">
          <span className="flex items-center gap-3"><Github className="h-5 w-5" /> GitHub</span><ArrowUpRight className="h-4 w-4" />
        </Link>
        <Link href={config.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl border border-border p-4 transition-colors hover:bg-secondary/60">
          <span className="flex items-center gap-3"><Linkedin className="h-5 w-5" /> LinkedIn</span><ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  </SectionWrapper>
);
export default ContactSection;
