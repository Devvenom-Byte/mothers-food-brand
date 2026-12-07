// Lets a page transition wait until the page it navigated to has rendered. Next.js's
// router.push() doesn't return a promise, so RouteChangeSignal (in the root layout) calls
// notifyRouteChange() with each new path.
type Waiter = { pathname: string; done: (changed: boolean) => void };
let waiters: Waiter[] = [];

// Resolves true once `pathname` renders, or false after `timeoutMs`. The screen is frozen
// while a view transition waits, so the timeout is kept short.
export function waitForRouteChange(pathname: string, timeoutMs = 1500): Promise<boolean> {
  return new Promise((resolve) => {
    const waiter: Waiter = {
      pathname,
      done: (changed) => {
        clearTimeout(timer);
        waiters = waiters.filter((other) => other !== waiter);
        resolve(changed);
      }
    };
    const timer = setTimeout(() => waiter.done(false), timeoutMs);
    waiters.push(waiter);
  });
}

export function notifyRouteChange(pathname: string) {
  waiters.filter((waiter) => waiter.pathname === pathname).forEach((waiter) => waiter.done(true));
}
