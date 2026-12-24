/** Restores the saved mode before first paint. Goes in the <head> of both root layouts. */
export function ModeScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: "try{if(localStorage.getItem('og-site-mode')==='dark')document.documentElement.dataset.ogMode='dark'}catch{}",
      }}
    />
  );
}
