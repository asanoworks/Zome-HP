(() => {
  'use strict';
  const ga = 'G-GMWNPSD3GP', clarityId = '10177m3fdpj';
  if (location.origin !== 'https://atelier-rhombus.com' || window.rhombusMetrics) return;
  window.rhombusMetrics = true;
  const load = src => {
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = src;
    document.head.appendChild(tag);
  };
  if (clarityId && !document.querySelector('form') && !location.search && !location.hash) {
    document.body.setAttribute('data-clarity-mask','true');
    window.clarity = window.clarity || function(){ (window.clarity.q ||= []).push(arguments); };
    load('https://www.clarity.ms/tag/' + clarityId);
  }
  if (!ga) return;
  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', ga, {
    page_location: location.origin + location.pathname,
    page_referrer: document.referrer ? new URL(document.referrer).origin : '',
    allow_google_signals: false, allow_ad_personalization_signals: false
  });
  load('https://www.googletagmanager.com/gtag/js?id=' + ga);
  const track = (name, params={}) => gtag('event', name, {send_to:ga, ...params});
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const url = new URL(link.href);
    if (url.origin === location.origin && url.pathname === '/contact.html') track('contact_click');
    if (url.hostname === 'www.instagram.com' || url.hostname === 'instagram.com') track('instagram_click');
  }, true);
  document.querySelector('form[action^="https://formspree.io/"]')?.addEventListener('submit', e => {
    if (!e.defaultPrevented) track('contact_submit_attempt');
  });
  const video = document.querySelector('video.zome-player');
  if (!video || !window.IntersectionObserver) return;
  let visible = false, previous = null, elapsed = 0;
  const milestones = [2, 10, 30, 60];
  const reset = () => { previous = null; };
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .5;
    reset();
  }, {threshold:.5}).observe(video);
  document.addEventListener('visibilitychange', reset);
  for (const name of ['pause','waiting','seeking','playing']) video.addEventListener(name, reset);
  video.addEventListener('timeupdate', () => {
    if (!visible || document.hidden || video.paused || video.seeking || video.readyState < 2) return reset();
    const now = video.currentTime;
    const delta = previous === null ? 0 : now - previous;
    previous = now;
    if (delta <= 0 || delta > 1) return;
    elapsed += delta;
    while (milestones.length && elapsed >= milestones[0]) {
      const seconds = milestones.shift();
      track('zome_view_' + seconds + 's', {visible_seconds:seconds});
    }
  });
})();

