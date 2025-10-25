(() => {
  // Compact TypeScript-style widget (will be compiled to JS when built)
  // Exposes no globals; intended to be bundled or compiled to a single JS file.
  const TURNSTILE_SITE_KEY_PROD = '0x4AAAAAAB6vJSywYKJKEfgj';
  const TURNSTILE_SITE_KEY_DEV = '1x00000000000000000000AA';

  // Chatbot iframe origin(s) - explicit allowlist for safety
  const PROD_CHATBOT_ORIGIN = 'https://chatbot.ui.{YOUR_DOMAIN}';
  // Accept both the previous default (4201) and the requested 4001 for local testing
  const DEV_CHATBOT_ORIGINS = ['http://localhost:4201', 'http://127.0.0.1:4201', 'http://localhost:4001', 'http://127.0.0.1:4001'];
  const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  const allowedChatbotOrigins = isLocalhost ? DEV_CHATBOT_ORIGINS : [PROD_CHATBOT_ORIGIN];
  // primary origin used for iframe src and postMessage target
  const CHATBOT_ORIGIN = allowedChatbotOrigins[0];
  const siteKey = isLocalhost ? TURNSTILE_SITE_KEY_DEV : TURNSTILE_SITE_KEY_PROD;
  // Allow a host-provided override for the chatbot origin (useful in dev/test)
  const hostOverride = (window as any).__CV_CHATBOT_ORIGIN || (window as any).CV_CHATBOT_ORIGIN;
  if (typeof hostOverride === 'string' && hostOverride.length > 0) {
    // Ensure the override is discoverable in the allowlist
    if (!allowedChatbotOrigins.includes(hostOverride)) {
      allowedChatbotOrigins.unshift(hostOverride);
    }
  }

  let iframe: HTMLIFrameElement | null = null;
  let verified = false;
  let isOpen = false;
  let turnstileToken: string | null = null;
  let turnstileWidgetId: any = null;

  const openBtn = document.getElementById('cv-chatbot-open-btn');
  const closeBtn = document.getElementById('cv-chatbot-close-btn');
  const wrapper = document.getElementById('cv-chatbot-wrapper');
  const challenge = document.getElementById('cv-chatbot-challenge');
  const frameWrapper = document.getElementById('cv-chatbot-frame-wrapper');

  console.log('Chatbot widget initialized:', { isLocalhost, siteKey, hostname: window.location.hostname });

  (window as any).onCVChatbotTurnstileSuccess = function(token: string) {
    verified = true;
    turnstileToken = token;
    loadChatbot();
  };

  openBtn?.addEventListener('click', () => {
    if (!isOpen) {
      wrapper && (wrapper.style.display = 'block');
      isOpen = true;
      if (!verified) {
        challenge && (challenge.style.display = 'block');
        frameWrapper && (frameWrapper.style.display = 'none');
        if (!turnstileWidgetId && (window as any).turnstile) {
          const container = document.getElementById('cv-turnstile-widget');
          if (container) {
            try {
              turnstileWidgetId = (window as any).turnstile.render(container, {
                sitekey: siteKey,
                callback: function(token: string) {
                  verified = true;
                  turnstileToken = token;
                  if (!iframe) {
                    loadChatbot();
                  } else {
                    iframe.contentWindow?.postMessage({ type: 'tokenRefresh', token }, CHATBOT_ORIGIN);
                  }
                },
                'error-callback': function() {
                  alert('Turnstile verification failed.');
                  if (iframe && iframe.contentWindow) {
                    iframe.contentWindow.postMessage({ type: 'tokenRefresh', error: 'Turnstile verification failed' }, CHATBOT_ORIGIN);
                  }
                },
                theme: 'light',
                size: 'normal'
              });
            } catch (e) { console.error('Failed to render Turnstile widget:', e); }
          }
        }
      } else {
        loadChatbot();
      }
    }
  });

  closeBtn?.addEventListener('click', () => {
    wrapper && (wrapper.style.display = 'none');
    isOpen = false;
  });

  function loadChatbot() {
    if (!frameWrapper) return;
    challenge && (challenge.style.display = 'none');
    frameWrapper.style.display = 'block';
    if (!iframe) {
      iframe = document.createElement('iframe');
      // Security: Load iframe without token in URL (prevents history/log leakage)
      iframe.src = CHATBOT_ORIGIN;
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = 'none';
      iframe.title = 'CV Chatbot Assistant';
      iframe.allow = 'clipboard-read; clipboard-write';
      iframe.onload = () => {
        console.log('Iframe loaded successfully');
        // Security: Pass token via postMessage after load (secure cross-origin transport)
        if (iframe && iframe.contentWindow && turnstileToken) {
          iframe.contentWindow.postMessage(
            { type: 'turnstile-token', token: turnstileToken },
            CHATBOT_ORIGIN
          );
          console.log('Turnstile token sent via postMessage');
        }
      };
      iframe.onerror = (e) => console.error('Iframe load error:', e);
      frameWrapper.appendChild(iframe);

      window.addEventListener('message', (e) => {
        // Basic structural validation
        if (!e.data || typeof e.data !== 'object') return;
        const msgType = typeof e.data.type === 'string' ? e.data.type : null;
        if (!msgType || (msgType !== 'resize' && msgType !== 'requestToken')) return;
        // Only accept messages from known chatbot origins
        if (!allowedChatbotOrigins.includes(e.origin)) {
          console.warn('Ignoring message from unexpected origin:', e.origin);
          return;
        }
        const msg = e.data;
        if (msg.type === 'resize') {
          const newHeight = parseInt(msg.height, 10);
          if (newHeight && newHeight > 0 && wrapper) {
            const maxHeight = window.innerHeight - 150;
            const finalHeight = Math.min(Math.max(newHeight + 64, 400), maxHeight);
            wrapper.style.height = finalHeight + 'px';
          }
        }
        if (msg.type === 'requestToken') {
          if ((window as any).turnstile && turnstileWidgetId) {
            try { (window as any).turnstile.reset(turnstileWidgetId); }
            catch (error) { iframe?.contentWindow?.postMessage({ type: 'tokenRefresh', error: 'Failed to reset Turnstile' }, CHATBOT_ORIGIN); }
          } else { iframe?.contentWindow?.postMessage({ type: 'tokenRefresh', error: 'Turnstile not available' }, CHATBOT_ORIGIN); }
        }
      });
    }
  }

  function adjustForMobile() {
    if (window.innerWidth <= 600 && wrapper) {
      wrapper.style.width = 'calc(100vw - 24px)';
      wrapper.style.height = 'calc(100vh - 100px)';
      wrapper.style.right = '12px';
      wrapper.style.bottom = '80px';
      const container = document.getElementById('cv-chatbot-container');
      if (container) { container.style.right = '12px'; container.style.bottom = '12px'; }
    }
  }

  window.addEventListener('resize', adjustForMobile);
  adjustForMobile();

})();
