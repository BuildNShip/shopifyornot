"use client";

import React from "react";
import { motion } from "framer-motion";
import { Github, Star } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { navbarVariants } from "../utils/animations";
import { campaignForPath, linkTracking, withUtm } from "../lib/utm";

export default function Navbar() {
  const campaign = campaignForPath(usePathname());
  return (
    <motion.nav
      className="bg-transparent"
      // No slide-in on first load: the server-rendered nav would sit off-screen until
      // JavaScript runs, which delays the first full paint.
      initial={false}
      animate="visible"
      variants={navbarVariants}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-base font-medium text-[#1A1A1A] hover:text-[#008060] transition-colors"
          >
            <Image
              src="/logo.png"
              alt="ShopifyOrNot logo"
              width={28}
              height={28}
              className="h-7 w-7"
              priority
            />
            <span className="hidden sm:inline">ShopifyOrNot</span>
          </Link>

          <div className="flex items-center gap-6">
            {/* Nav Links */}
            <div className="flex items-center gap-4">
              <Link
                href="/the-story"
                className="text-sm font-medium text-[#424242] hover:text-[#008060] transition-colors"
              >
                The Story
              </Link>
              <Link
                href="/blogs"
                className="text-sm font-medium text-[#424242] hover:text-[#008060] transition-colors"
              >
                Blogs
              </Link>
              <Link
                href="/api-docs"
                className="text-sm font-medium text-[#424242] hover:text-[#008060] transition-colors"
              >
                API Docs
              </Link>
            </div>

            {/* GitHub Star Button */}
            <motion.a
              href={withUtm("https://github.com/BuildNShip/shopifyornot", campaign, "navbar-github", "website")}
              {...linkTracking(campaign, "navbar-github")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#666666] hover:text-[#1A1A1A] transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Github className="h-4 w-4" />
              <Star className="h-3 w-3 fill-current" />
              <span className="text-xs font-medium">Star</span>
            </motion.a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
