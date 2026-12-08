/** Height of the landing nav once it is fixed over the page. */
function stickyHeaderOffset(targetTop: number): number {
  const header = document.querySelector<HTMLElement>("[data-site-header]");
  if (!header) return 0;

  const headerHeight = header.getBoundingClientRect().height;
  // The nav only covers the page after one viewport of scroll.
  if (targetTop - headerHeight < window.innerHeight) return 0;
  return headerHeight;
}

/** Scroll to an in-page anchor. Next.js Link often skips scroll on same-route hash clicks. */
export function scrollToHash(
  hash: string,
  options?: { behavior?: ScrollBehavior },
): boolean {
  const id = hash.replace(/^#/, "");
  if (!id) return false;

  const el = document.getElementById(id);
  if (!el) return false;

  const targetTop = el.getBoundingClientRect().top + window.scrollY;
  const top = Math.max(0, targetTop - stickyHeaderOffset(targetTop));

  window.scrollTo({
    top,
    behavior: options?.behavior ?? "smooth",
  });
  window.history.pushState(null, "", `#${id}`);
  return true;
}
