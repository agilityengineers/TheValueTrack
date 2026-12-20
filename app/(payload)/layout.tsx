/* THIS FILE WAS GENERATED AUTOMATICALLY BY PAYLOAD. */
/* Modified minimally to keep Payload's CSS layer order in layer-order.css so
   Replit's preview proxy <script> inside <head> does not break React 19 hydration. */
import './layer-order.css'
import config from '@payload-config'
import '@payloadcms/next/css'
import type { ServerFunctionClient } from 'payload'
import { handleServerFunctions, RootLayout } from '@payloadcms/next/layouts'
import React from 'react'

import { importMap } from './admin/importMap.js'
import './custom.scss'

type Args = {
  children: React.ReactNode
}

const serverFunction: ServerFunctionClient = async function (args) {
  'use server'
  return handleServerFunctions({
    ...args,
    config,
    importMap,
  })
}

const Layout = async ({ children }: Args) => {
  const rootEl = RootLayout({ config, importMap, serverFunction, children })
  const htmlEl =
    React.isValidElement(rootEl) && typeof rootEl.type === 'function'
      ? await (rootEl.type as (props: Record<string, unknown>) => Promise<React.ReactElement>)(
          rootEl.props as Record<string, unknown>,
        )
      : rootEl

  if (React.isValidElement<{ children?: React.ReactNode }>(htmlEl) && htmlEl.type === 'html') {
    const bodyChildren = React.Children.toArray(htmlEl.props.children)
      .filter((child) => !(React.isValidElement(child) && child.type === 'head'))
      .map((child) =>
        React.isValidElement(child) && child.type === 'body'
          ? React.cloneElement(
              child as React.ReactElement<{ suppressHydrationWarning?: boolean }>,
              { suppressHydrationWarning: true },
            )
          : child,
      )
    return React.cloneElement(htmlEl, undefined, ...bodyChildren)
  }

  return htmlEl
}

export default Layout
