import type { ComponentType } from 'react'
import { lazy } from 'react'

export type Prototype = {
  slug: string
  title: string
  summary: string
  component: ComponentType
}

export const prototypes: Prototype[] = [
  {
    slug: 'example',
    title: 'Example',
    summary: 'Starter page. Copy this folder to begin a new prototype.',
    component: lazy(() => import('./example/Page')),
  },
  {
    slug: 'hk-catalog',
    title: 'HK Catalog',
    summary: 'Leyard HK structure with the product catalog as the backbone: category tabs, mega-menu, then cases, solutions and news.',
    component: lazy(() => import('./hk-catalog/Page')),
  },
]
