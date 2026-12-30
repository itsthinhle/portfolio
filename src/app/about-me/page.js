import {aboutMePage} from "@/constants/page-metadata";
import Text from "@/components/text";
import clsx from "clsx";
import Link from "next/link";
import {HugeiconsIcon} from "@hugeicons/react";
import {QuoteUpIcon} from "@hugeicons-pro/core-stroke-standard";
import Image from 'next/image'

export const metadata = {
  title: aboutMePage.title,
  description: aboutMePage.description
}

// https://tailwindcss.com/plus/ui-blocks/marketing/sections/cta-sections#component-5f235b346d3762796ec90ba3246446fd
export default function AboutMePage() {
  return (
    <div className={clsx([
      'page-px py-24-32'
    ])}>
      <div className={clsx([
        'mx-auto max-w-7xl',
        'flex flex-col lg:flex-row items-center gap-x-8 gap-y-10 sm:gap-y-8 lg:items-stretch',
        // ' flex flex-col md:flex-row gap-x-12 gap-y-16 lg:gap-y-10 items-center pt-24 pb-16 sm:pt-32 sm:pb-24 xl:pb-32'
      ])}>
        <Image
          src="/avatar.jpg"
          width={360}
          height={360}
          className="profile-image-border-radius mx-auto"
          alt="Profile image"
        />
        <div className={'w-full max-w-2xl lg:max-w-none lg:flex-auto lg:px-16'}>
          <figure className="relative isolate pt-6 sm:pt-12">
            <blockquote className="text-xl/8 sm:text-2xl/9 lg:text-3xl/10 font-semibold text-900-white">
              <p>3 years of experience in software development, with a strong focus on
                quality, meeting deadlines, and ensuring client satisfaction.</p>
            </blockquote>
            <figcaption className="mt-8 text-base sm:text-lg">
              <div className="font-semibold text-900-white">Tat Thinh Le</div>
              <div className="mt-1 text-600-400">Author</div>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}