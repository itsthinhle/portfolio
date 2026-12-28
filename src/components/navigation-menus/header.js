'use client'
import clsx from 'clsx'
import Link from "next/link";
import {HugeiconsIcon} from "@hugeicons/react";
import {navigationItems} from "@/constants/navigation-items";
import {usePathname} from "next/navigation";
import {isActiveNavigationItem} from "@/utilities/navigation-items";
import {Menu01Icon, Cancel01Icon} from "@hugeicons-pro/core-solid-sharp";
import {useEffect, useState} from "react";
import LogoIcon from "@/components/logo-icon";

/*
  Note: Breakpoint for hiding the vertical navigation menu is lg (1024px)
*/
export default function HeaderNavigationMenu() {
  const pathname = usePathname()
  const [isVerticalNavigationMenuOpen, setIsVerticalNavigationMenuOpen] = useState(false)

  useEffect(() => {
    // 640: sm
    const media = window.matchMedia("(min-width: 1024px)");

    function onBreakpointChange() {
      if (media.matches) setIsVerticalNavigationMenuOpen(false);
    }

    media.addEventListener("change", onBreakpointChange);

    return () => media.removeEventListener("change", onBreakpointChange);
  }, []);

  return <>
    <div
      className={clsx([
        'page-px py-6 bg-primary',
        "flex items-center justify-between"
      ])}>
      <LogoIcon />
      <nav
        aria-label="Header navigation menu"
        // https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements#labeling_section_content
        aria-labelledby="primary-navigation"
        className="hidden lg:flex gap-x-12">
        {
          navigationItems.map((_navigationItem, _index) => {
              return <Link
                aria-label={_navigationItem.title}
                key={_index}
                href={_navigationItem.path}
                className={clsx([
                  'text-sm-base font-semibold',
                  isActiveNavigationItem(pathname, _navigationItem.path)
                    ? 'text-accent'
                    : 'hover:text-accent'
                ])}>
                {_navigationItem.title}
              </Link>
            })
        }
      </nav>
      <button
        type="button"
        aria-label={'Open vertical navigation menu button'}
        className={'lg:hidden'}
        onClick={() => setIsVerticalNavigationMenuOpen(true)}>
        <HugeiconsIcon icon={Menu01Icon} />
      </button>
    </div>

    {isVerticalNavigationMenuOpen
        /* Backdrop container */
      ? <div className="fixed inset-0 z-51 lg:hidden">
        {/* Backdrop button: click to close the vertical navigation menu */}
        <button
          type="button"
          aria-label="Close vertical navigation menu"
          className="absolute inset-0 bg-backdrop opacity-backdrop"
          onClick={() => setIsVerticalNavigationMenuOpen(false)}
        />
        {/* Vertical navigation menu: another absolute element on top of the backdrop button */}
        <div
          className={clsx([
            'fixed inset-y-0 right-0',
            'w-full sm:max-w-sm page-px py-6',
            'bg-primary sm:ring-1 sm:ring-primary-100/(--opacity-boundary)'
          ])}>
          <div className="flex items-center justify-between">
            <LogoIcon onClick={() => setIsVerticalNavigationMenuOpen(false)} />
            <button
              type="button"
              aria-label={'Close vertical navigation menu button'}
              onClick={() => setIsVerticalNavigationMenuOpen(false)}>
              <HugeiconsIcon icon={Cancel01Icon} />
            </button>
          </div>
          <nav
            aria-label="Vertical navigation menu"
            // https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements#labeling_section_content
            aria-labelledby="vertical-navigation"
            className={clsx([
              'mt-6 flex flex-col gap-y-2',

            ])}>
            {
              navigationItems.map((_navigationItem, _index) => {
                  return <Link
                    aria-label={_navigationItem.title}
                    key={_index}
                    href={_navigationItem.path}
                    className={clsx([
                      'text-base-lg font-semibold py-2',
                      isActiveNavigationItem(pathname, _navigationItem.path)
                        ? 'text-accent'
                        : 'hover:text-accent'
                    ])}>
                    {_navigationItem.title}
                  </Link>
                })
            }
          </nav>
        </div>
      </div>
      : null
    }
  </>
}