import {homePage, projectsPage} from "@/constants/page-metadata";
import Text from "@/components/text";
import Link from "next/link";
import clsx from "clsx";
import {ArrowRight04Icon} from '@hugeicons-pro/core-solid-sharp'
import {HugeiconsIcon} from '@hugeicons/react'

export const metadata = {
  title: homePage.title,
  description: homePage.description
}

export default function HomePage() {
  return (
    <div className={'page-px py-32-56'}>
      <section className={'mx-auto max-w-2xl text-center'}>
        <Text as={'h1'} className={'text-5xl-8xl text-balance'}>
          From curiosity to reality
        </Text>
        <Text as={'p'} className={clsx([
          'mt-8 text-500-400',
          'text-lg-2xl font-medium text-pretty leading-8'
        ])}>
          &ldquo;A creative mind builds not just for answers,<br/>but to
          explore and to share what it discovers.&rdquo;
        </Text>
        <Link
          className={clsx([
            'mt-10 flex items-center justify-center gap-x-1',
            'text-sm-base leading-6 font-semibold'
          ])}
          aria-label={'View my projects link'}
          href={projectsPage.path}>
          View my projects
          <HugeiconsIcon aria-hidden={true} icon={ArrowRight04Icon}/>
        </Link>
      </section>
    </div>
  );
}
