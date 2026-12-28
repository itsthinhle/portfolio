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
    <div className={'page-px max-w-7xl pb-6 pt-16-32 mx-auto'}>
      <div className={'xl:grid xl:grid-cols-3 xl:gap-8'}>
        <div>
          <LogoIcon/>
          <div className="flex gap-x-6 mt-8 text-secondary-400">
            {
              socialMedia.map((_socialMedia, _index) => {
                return <Link
                  aria-label={_socialMedia.name}
                  key={_index}
                  href={_socialMedia.href}
                  className={'size-6 hover:text-accent'}>
                  {_socialMedia.icon}
                </Link>
              })
            }
          </div>
        </div>

        <nav className={clsx([
          'mt-16 xl:mt-0 xl:col-span-2',
          'grid grid-cols-5 gap-8'
        ])}>
          {
            navigationItems.map((_navigationItem, _index) => {
              return <div key={_index}>
                <h3>
                  <Link
                    aria-label={_navigationItem.title}
                    href={_navigationItem.path}
                    className={clsx([
                      'text-sm-base font-semibold',
                      isActiveNavigationItem(pathname, _navigationItem.path)
                        ? 'text-accent'
                        : 'hover:text-accent'
                    ])}>
                    {_navigationItem.title}
                  </Link>
                </h3>
              </div>
            })
          }
        </nav>
      </div>
    </div>
  </>
}