// A page left open across a deploy (SPEC 1.24, 7.7, ADR 0056). The files loaded on demand (search,
// map, English, legal pages) carry a hash in their name and the old ones are gone after a deploy, so
// such a page cannot open them any more. When one fails to load, ask for the page again: if its main
// file changed there was a deploy, and the page reloads, once. If it is the same (offline, a file
// really broken) nothing happens, so the page can never reload in a loop. Nothing is stored.

const ENTRY = /<script\b[^>]*\bsrc="(\/assets\/[^"]+\.js)"/;

/** The main script of a page's HTML, or null. */
export function entryOf(html: string): string | null {
  return ENTRY.exec(html)?.[1] ?? null;
}

/** True when the page served now has another main script than the one running. */
export function isNewBuild(running: string | null, html: string): boolean {
  const served = entryOf(html);
  return running !== null && served !== null && served !== running;
}

let checking = false;

export function reloadAfterDeploy(): void {
  addEventListener("vite:preloadError", () => {
    if (checking) return;
    checking = true;
    const running =
      document
        .querySelector<HTMLScriptElement>('script[type="module"][src^="/assets/"]')
        ?.getAttribute("src") ?? null;
    // `?fresh`: the service worker answers `/` from its cache (7.7), this goes to the network.
    fetch("/?fresh", { cache: "no-store" })
      .then((response) => (response.ok ? response.text() : ""))
      .then((html) => {
        if (isNewBuild(running, html)) location.reload();
        else checking = false;
      })
      .catch(() => {
        checking = false;
      });
  });
}
