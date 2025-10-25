// Widget runtime (IIFE) - improved clarity and explicit origin allowlist
(function () {
  'use strict';

  var TURNSTILE_SITE_KEY_PROD = '0x4AAAAAAB6vJSywYKJKEfgj';
  var TURNSTILE_SITE_KEY_DEV = '1x00000000000000000000AA';

  var PROD_CHATBOT_ORIGIN = 'https://chatbot.ui.{YOUR_DOMAIN}';
  var DEV_CHATBOT_ORIGINS = ['http://localhost:4201', 'http://127.0.0.1:4201', 'http://localhost:4001', 'http://127.0.0.1:4001'];
  var isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  var allowedChatbotOrigins = isLocalhost ? DEV_CHATBOT_ORIGINS : [PROD_CHATBOT_ORIGIN];
  var CHATBOT_ORIGIN = allowedChatbotOrigins[0];
  var siteKey = isLocalhost ? TURNSTILE_SITE_KEY_DEV : TURNSTILE_SITE_KEY_PROD;
  var DEBUG = isLocalhost; // Only log in dev
  // Allow a host-provided override for the chatbot origin (useful in dev/test)
  var hostOverride = window.__CV_CHATBOT_ORIGIN || window.CV_CHATBOT_ORIGIN;
  if (typeof hostOverride === 'string' && hostOverride.length > 0) {
    if (allowedChatbotOrigins.indexOf(hostOverride) === -1) {
      allowedChatbotOrigins.unshift(hostOverride);
    }
  }

  var iframe = null;
  var verified = false;
  var isOpen = false;
  var turnstileToken = null;
  var turnstileWidgetId = null;

  var openBtn = document.getElementById('cv-chatbot-open-btn');
  var closeBtn = document.getElementById('cv-chatbot-close-btn');
  var wrapper = document.getElementById('cv-chatbot-wrapper');
  var challenge = document.getElementById('cv-chatbot-challenge');
  var frameWrapper = document.getElementById('cv-chatbot-frame-wrapper');

  if (DEBUG) {
    console.log('Chatbot widget initialized:', { isLocalhost: isLocalhost, siteKey: siteKey, hostname: window.location.hostname });
  }

  // Expose callback used by Turnstile when rendered programmatically
  window.onCVChatbotTurnstileSuccess = function (token) {
    verified = true;
    turnstileToken = token;
    loadChatbot();
  };

  openBtn === null || openBtn === void 0 ? void 0 : openBtn.addEventListener('click', function () {
    if (!isOpen) {
      wrapper && (wrapper.style.display = 'block');
      isOpen = true;

      if (!verified) {
        challenge && (challenge.style.display = 'block');
        frameWrapper && (frameWrapper.style.display = 'none');

        if (!turnstileWidgetId && window.turnstile) {
          var container = document.getElementById('cv-turnstile-widget');
          if (container) {
            try {
              turnstileWidgetId = window.turnstile.render(container, {
                sitekey: siteKey,
                callback: function (token) {
                  verified = true;
                  turnstileToken = token;
                  if (!iframe) {
                    loadChatbot();
                  } else {
                    iframe.contentWindow && iframe.contentWindow.postMessage({ type: 'tokenRefresh', token: token }, CHATBOT_ORIGIN);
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
            } catch (e) {
              console.error('Failed to render Turnstile widget:', e);
            }
          }
        }
      } else {
        loadChatbot();
      }
    }
  });

  closeBtn === null || closeBtn === void 0 ? void 0 : closeBtn.addEventListener('click', function () {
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
      iframe.onload = function () {
        if (DEBUG) console.log('Iframe loaded successfully');
        // Security: Pass token via postMessage after load (secure cross-origin transport)
        if (iframe && iframe.contentWindow && turnstileToken) {
          iframe.contentWindow.postMessage(
            { type: 'turnstile-token', token: turnstileToken },
            CHATBOT_ORIGIN
          );
          if (DEBUG) console.log('Turnstile token sent via postMessage');
        }
      };
      iframe.onerror = function (e) { return console.error('Iframe load error:', e); };
      frameWrapper.appendChild(iframe);

      // PostMessage handler - only accept messages from allowed origins
      window.addEventListener('message', function (e) {
        if (!e.data || typeof e.data !== 'object') return;
        var msgType = typeof e.data.type === 'string' ? e.data.type : null;
        if (!msgType || (msgType !== 'resize' && msgType !== 'requestToken')) return;
        if (!allowedChatbotOrigins.includes(e.origin)) {
          console.warn('Ignoring message from unexpected origin:', e.origin);
          return;
        }

        var msg = e.data;
        if (msg.type === 'resize') {
          var newHeight = parseInt(msg.height, 10);
          if (newHeight && newHeight > 0 && wrapper) {
            var maxHeight = window.innerHeight - 150;
            var finalHeight = Math.min(Math.max(newHeight + 64, 400), maxHeight);
            wrapper.style.height = finalHeight + 'px';
          }
        }

        if (msg.type === 'requestToken') {
          if (window.turnstile && turnstileWidgetId) {
            try { window.turnstile.reset(turnstileWidgetId); }
            catch (error) { iframe === null || iframe === void 0 ? void 0 : iframe.contentWindow.postMessage({ type: 'tokenRefresh', error: 'Failed to reset Turnstile' }, CHATBOT_ORIGIN); }
          } else { iframe === null || iframe === void 0 ? void 0 : iframe.contentWindow.postMessage({ type: 'tokenRefresh', error: 'Turnstile not available' }, CHATBOT_ORIGIN); }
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
      var container = document.getElementById('cv-chatbot-container');
      if (container) { container.style.right = '12px'; container.style.bottom = '12px'; }
    }
  }

  window.addEventListener('resize', adjustForMobile);
  adjustForMobile();

})();
