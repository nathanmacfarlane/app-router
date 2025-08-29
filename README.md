# `app-router`

This package is an abstract shell that allows our deeply nested components (in `ui-components`) or other packages (`hooks` `useDeepLinkNavigation()` hook for example) to be able to assume there is a router but not to need to know the implementation details or import a framework specific router.

During the migration from React -> Nextjs this was necessary because we need to support both `react-router` and Nextjs's file based router in parallel by the same components/hooks/utils. Today, we don't necessarily care about this because we have fully migrated to Nextjs. However, it's possible we introduce another React app in the future so the isolation doesn't hurt. Additionally, there are other reasons we need an abstraction here. Read on ->

## Router Context + Provider

This file/component are the entry point to the router. Each app needs to have one root level instance of the `<RouterProvider>` that wraps the whole app. It accepts whatever router the app chooses to implement and makes those apis available to the whole app (including ui-components, hooks, etc). It also creates a uniform interface to handle the minor differences between routers (ex `push` in nextjs vs `navigate` in react-router).

The most complex part of this component is the custom implementation of navigation events. When we migrated from the react-router to the Nextjs file based router, we found that the granularity of navigation events we required for app (for example - for focus restoration) are not available. To accommodate this, there is a zustand location store that pushes and pops keys so that we have unique ids for each route (see more on this below).

The Router Provider here is responsible for listening to changes to the location store and responding with the correct invocation on the router api (ex `event == 'back'` -> pop a key from location store and navigate back)

## useAppRouter

This is mostly just a wrapper that providers easier access to the state in the Router Context. But it also manages some meaningful logic like generating ids for the location store.

> **⚠️ WARNING:** This hooks is used upwards of 60x across our monorepo and this will likely only increase. At any one time, we could have 100s of this hook on actively mounted components. For this reason, it's **extremely** important to consider performance here. Memoization is critical.

## useAppRouterEvents

Exposes hooks to app navigation events - `onNavigateEnd` and `onNavigateStart`. These are exposed listeners that provide critical hooks for things like page focus restoration and adding focus entries to manage the menu's state.

## useCombinedEffect

Just a utility hook that only fires when both provided dependencies change. This is important because we need to listen to both `pathname` and `historyKey` changes to know when a route has fully transitioned.

## useHistoryKey

For internal use only - it returns the top of the stack of history keys in the location store.

> **💡 Note:** If an external package/app needs the current historyKey, it should do this via the `getHistoryKey()` method available via the `useAppRouter()` hook.

## useLocationStore

Zustand store that maintains stack of history keys, current navigation actions, and other router related state like params and searchParams.

For internal use only. All necessary information is exposed via the `useAppRouter()` hook.

## useParams and useSearchParams

For consistency with mainstream routing libraries, this data is available via bespoke hooks instead of being included with the `useAppRouter()` hook. But there's not really a specific reason other than consistency.
