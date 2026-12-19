import Script from "next/script";

const setup = `
(() => {
  if (window.location.hostname !== 'finikz.cn') return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'G-WWPWFYB8TE');

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=G-WWPWFYB8TE';
  document.head.appendChild(tag);
})();
`;

export default function GoogleAnalytics() {
  return <Script id="google-analytics" strategy="afterInteractive">{setup}</Script>;
}
