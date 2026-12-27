/**
 * Smooth-scrolls to a section and updates the address bar without a navigation.
 *
 * The nav, footer and hero all link to `#section` anchors on this one page, and
 * they all want the same behaviour: no jump, and a shareable URL afterwards.
 */
export function scrollToSection(id: string): void {
  const element = document.getElementById(id);
  if (!element) return;

  element.scrollIntoView({ behavior: 'smooth' });
  window.history.pushState(null, '', `#${id}`);
}

/**
 * Wires every `<a href="#some-id">` inside `root` to scroll instead of jumping.
 * `onNavigate` lets a caller close its menu or dropdown at the same time.
 *
 * The links are bare fragments rather than `/#some-id` so they keep working
 * under a sub-path deploy like GitHub Pages, where "/" is not this site.
 *
 * A link to a home page section stays on this page when it has that section too,
 * so "Pricing" on an exam page shows that exam's plans. A link to a whole page can
 * ask for the same with `data-section`: "Blog" shows the exam's own guides.
 *
 * `selector` narrows which anchors are claimed, so a caller that already
 * handles some of them itself can leave those alone.
 */
export function bindSectionLinks(
  root: ParentNode,
  onNavigate?: () => void,
  selector = 'a[href^="#"]',
): void {
  root.querySelectorAll<HTMLAnchorElement>('a[href*="#"], a[data-section]').forEach(link => {
    const id = link.dataset.section ?? link.hash.slice(1);
    if (link.host === location.host && document.getElementById(id)) link.setAttribute('href', `#${id}`);
  });
  root.querySelectorAll<HTMLAnchorElement>(selector).forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      onNavigate?.();
      scrollToSection(link.getAttribute('href')!.slice(1));
    });
  });
}
