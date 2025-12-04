(() => {
  // Type definitions for Turnstile API
  interface TurnstileRenderOptions {
    sitekey: string;
    callback: (token: string) => void;
    'error-callback': () => void;
    theme: 'light' | 'dark';
    size: 'normal' | 'compact';
  }

  interface TurnstileApi {
    render: (container: HTMLElement, options: TurnstileRenderOptions) => string | undefined;
    reset: (widgetId: string) => void;
  }

  interface WindowWithTurnstile extends Window {
    turnstile?: TurnstileApi;
    __CV_CHATBOT_ORIGIN?: string;
    CV_CHATBOT_ORIGIN?: string;
    onCVChatbotTurnstileSuccess?: (token: string) => void;
  }

  interface ChatbotMessage {
    type: 'resize' | 'requestToken' | 'tokenRefresh' | 'turnstile-token';
    height?: string;
    token?: string;
    error?: string;
  }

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
  const win = window as WindowWithTurnstile;
  const hostOverride = win.__CV_CHATBOT_ORIGIN || win.CV_CHATBOT_ORIGIN;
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
  let turnstileWidgetId: string | undefined = undefined;

  const openBtn = document.getElementById('cv-chatbot-open-btn');
  const closeBtn = document.getElementById('cv-chatbot-close-btn');
  const wrapper = document.getElementById('cv-chatbot-wrapper');
  const challenge = document.getElementById('cv-chatbot-challenge');
  const frameWrapper = document.getElementById('cv-chatbot-frame-wrapper');

  console.log('Chatbot widget initialized:', { isLocalhost, siteKey, hostname: window.location.hostname });

  win.onCVChatbotTurnstileSuccess = function (token: string) {
    verified = true;
    turnstileToken = token;
    loadChatbot();
  };

  openBtn?.addEventListener('click', () => {
    if (!isOpen) {
      if (wrapper) {
        wrapper.style.display = 'block';
      }
      isOpen = true;
      if (!verified) {
        if (challenge) {
          challenge.style.display = 'block';
        }
        if (frameWrapper) {
          frameWrapper.style.display = 'none';
        }
        if (!turnstileWidgetId && win.turnstile) {
          const container = document.getElementById('cv-turnstile-widget');
          if (container) {
            try {
              turnstileWidgetId = win.turnstile.render(container, {
                sitekey: siteKey,
                callback: function (token: string) {
                  verified = true;
                  turnstileToken = token;
                  if (!iframe) {
                    loadChatbot();
                  } else {
                    iframe.contentWindow?.postMessage({ type: 'tokenRefresh', token }, CHATBOT_ORIGIN);
                  }
                },
                'error-callback': function () {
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
    if (wrapper) {
      wrapper.style.display = 'none';
    }
    isOpen = false;
  });

  function loadChatbot() {
    if (!frameWrapper) return;
    if (challenge) {
      challenge.style.display = 'none';
    }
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

      window.addEventListener('message', (e: MessageEvent<ChatbotMessage>) => {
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
        if (msg.type === 'resize' && msg.height) {
          const newHeight = parseInt(msg.height, 10);
          if (newHeight && newHeight > 0 && wrapper) {
            const maxHeight = window.innerHeight - 150;
            const finalHeight = Math.min(Math.max(newHeight + 64, 400), maxHeight);
            wrapper.style.height = finalHeight + 'px';
          }
        }
        if (msg.type === 'requestToken') {
          if (win.turnstile && turnstileWidgetId) {
            try {
              win.turnstile.reset(turnstileWidgetId);
            } catch {
              iframe?.contentWindow?.postMessage({ type: 'tokenRefresh', error: 'Failed to reset Turnstile' }, CHATBOT_ORIGIN);
            }
          } else {
            iframe?.contentWindow?.postMessage({ type: 'tokenRefresh', error: 'Turnstile not available' }, CHATBOT_ORIGIN);
          }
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
      if (container) {
        container.style.right = '12px';
        container.style.bottom = '12px';
      }
    }
  }

  window.addEventListener('resize', adjustForMobile);
  adjustForMobile();

})();
