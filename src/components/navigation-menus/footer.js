'use client'
import LogoIcon from "@/components/logo-icon";
import {socialMedia} from "@/constants/social-media";
import Link from "next/link";
import clsx from "clsx";
import {isActiveNavigationItem} from "@/utilities/navigation-items";
import {navigationItems} from "@/constants/navigation-items";
import {usePathname} from "next/navigation";

export default function FooterNavigationMenu() {
  const pathname = usePathname()
  return <>
    <div className={clsx([
      'page-px py-12 mt-24',
      'border-t border-secondary/(--opacity-boundary)'
    ])}>
      <div className={'mx-auto max-w-7xl text-secondary-400'}>
        <nav className={'flex flex-wrap justify-center gap-x-12 gap-y-3 text-sm-base -mb-6'}>
          {
            navigationItems.map((_navigationItem, _index) => {
              return <Link
                aria-label={_navigationItem.title}
                href={_navigationItem.path}
                key={_index}
                className={clsx([
                  isActiveNavigationItem(pathname, _navigationItem.path)
                    ? 'text-accent'
                    : 'hover:text-accent'
                ])}>
                {_navigationItem.title}
              </Link>
            })
          }
        </nav>

        <div className="flex justify-center gap-x-10 mt-16">
          {
            socialMedia.map((_socialMedia, _index) => {
              return <Link
                aria-label={_socialMedia.name}
                key={_index}
                href={_socialMedia.href}
                target="_blank"
                className={'size-6 hover:text-accent'}>
                {_socialMedia.icon}
              </Link>
            })
          }
        </div>
      </div>
    </div>
  </>
}