import React from "react";
import Link from "next/link";
import LogoWithSound from "@/components/LogoWithSound";

export default function Footer() {
  return (
    <footer className="border-t-2 border-subtle-border bg-light-surface-container-lowest px-4 py-6 dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest lg:px-6">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
        <LogoWithSound variant="footer" />

        <div className="flex flex-wrap items-center gap-4 font-medium">
          <Link
            href="/datesheet"
            className="hover:text-light-primary dark:hover:text-dark-primary"
          >
            Datesheet
          </Link>
          <Link
            href="/subjects/software-engineering"
            className="hover:text-light-primary dark:hover:text-dark-primary"
          >
            SE Vault
          </Link>
          <Link
            href="/guide/api-key"
            className="hover:text-light-primary dark:hover:text-dark-primary"
          >
            API Key Guide
          </Link>
          <Link
            href="/contribute"
            className="hover:text-light-primary dark:hover:text-dark-primary"
          >
            Contribute / Takedown
          </Link>
          <span className="font-mono">G-Scheme • Dec 2026</span>
        </div>
      </div>
    </footer>
  );
}
