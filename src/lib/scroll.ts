/** Scroll to a page section, accounting for sticky header + top bar height. */
export function scrollToSection(sectionId: string, onDone?: () => void) {
  const element = document.getElementById(sectionId);
  if (!element) {
    onDone?.();
    return;
  }

  const topBar = document.getElementById('site-topbar');
  const nav = document.getElementById('site-nav');
  const offset =
    (topBar?.offsetHeight ?? 0) + (nav?.offsetHeight ?? 72) + 8;

  const top = element.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  onDone?.();
}

export function getWhatsAppUrl(number: string, text = 'Hello') {
  const digits = number.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
