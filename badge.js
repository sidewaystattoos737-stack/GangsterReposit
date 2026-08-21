(() => {
  // src/badge/assets/logo_v3.png
  var logo_v3_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAABigAAAYnCAMAAADBEwXzAAAApVBMVEUAAAD/cCD/YCD/aCD/YCD/ZSD/YCD/YBv/ZCD/ZBz/YCD/YBz/ZCD/ZB3/YyD/Yx3/YB3/YyD/Yx7/ZSD/YiD/Yh3/YB3/Yy[...]

  // src/badge/assets/base44_text.png
  var base44_text_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARAAAABECAMAAAB+vJpyAAAACXBIWXMAACxLAAAsSwGlPZapAAAAAXNSR0IArs4c6QAAAEVQTFRFAAAA//////////////////////////////////////////[...]

  // src/badge/assets/badge-cover.png
  var badge_cover_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAfQAAADICAIAAACRe4S/AAAAAXNSR0IArs4c6QACT/pJREFUeNoEwV2OJFmXntfn3fucY2buEZFZ9XUDhECQ1EAk6IaEIN1oRjUADZRgN7srMyLc3ez87M21tP[...]

  // src/badge/badge.ts
  (function() {
    "use strict";
    const XIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="rou[...]';
    const LoaderIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin[...]';
    function sanitizePlatformUrl(url) {
      if (!url) return null;
      try {
        const parsed = new URL(url);
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
          console.warn("Base44 badge: Invalid protocol in platform URL. Only http and https are allowed.");
          return null;
        }
        return parsed.origin;
      } catch (e) {
        console.warn("Base44 badge: Invalid platform URL provided");
        return null;
      }
    }
    function sanitizeAppId(appId) {
      if (!appId) return null;
      const sanitized = appId.replace(/[^a-zA-Z0-9]/g, "");
      if (sanitized !== appId) {
        console.warn("Base44 badge: App ID contained invalid characters and was sanitized");
      }
      return sanitized || null;
    }
    function trackBadgeEvent(platformUrl, appId, event, properties) {
      fetch(`${platformUrl}/api/apps/public/badge/${appId}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(properties ? { event, properties } : { event })
      }).catch(() => {
      });
    }
    function escapeHtml(text) {
      const div = document.createElement("div");
      div.textContent = text;
      return div.innerHTML;
    }
    function createModal(appId, platformUrl, allowClone) {
      const modalOverlay = document.createElement("div");
      modalOverlay.id = "base44-modal-overlay";
      modalOverlay.dir = "ltr";
      Object.assign(modalOverlay.style, {
        position: "fixed",
        inset: "0",
        zIndex: "1000000",
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        backdropFilter: "blur(4px)",
        animation: "base44-fade-in 0.2s ease-out"
      });
      const modalContent = document.createElement("div");
      Object.assign(modalContent.style, {
        backgroundColor: "#ffffff",
        borderRadius: "12px",
        maxWidth: "500px",
        width: "100%",
        position: "relative",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        animation: "base44-scale-in 0.2s ease-out",
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
      });
      modalContent.innerHTML = `
      <button
        id="modal-close-btn"
        aria-label="Close modal"
        style="
          position: absolute;
          top: 10px;
          right: 10px;
          padding: 8px;
          border-radius: 6px;
          background: transparent;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s;
          color: #000000;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
        "
      >
        ${XIcon}
      </button>

      <div style="text-align: center;">
        <div style="position: relative; width: 100%; display: flex; justify-content: center; align-items: center; padding: 1px;">
          <img
            src="${badge_cover_default}"
            alt="Base44"
            style="width: 100%; height: auto; display: block; border-radius: 12px 12px 0 0;"
          />
          <div style="
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 40px;
            font-weight: 400;
            color: #ffffff;
            white-space: nowrap;
          ">
            Built with Base44
          </div>
        </div>

        <div style="padding: 0 24px 24px 24px;">
          <div style="
            font-size: 18px;
            font-weight: 400;
            color: #000000;
            margin: 24px 0 24px 0;
            line-height: 1.5;
          ">
            <div>Turn ideas into working apps with Base44</div>
            <div>Ready to build your own app?</div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 8px;">
            <button
              id="modal-go-to-base44"
              style="
                height: 36px;
                font-size: 14px;
                font-weight: 500;
                color: #ffffff;
                background-color: #000000;
                border: 1px solid #000000;
                border-radius: 6px;
                cursor: pointer;
                transition: all 0.2s;
                font-family: inherit;
                box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.08);
              "
            >
              Go to Base44
            </button>

            ${allowClone ? `<button
              id="modal-clone-app"
              style="
                height: 36px;
                font-size: 14px;
                font-weight: 500;
                color: #09090b;
                background-color: #ffffff;
                border: 1px solid #e4e4e7;
                border-radius: 6px;
                cursor: pointer;
                transition: all 0.2s;
                font-family: inherit;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.08);
              "
            >
              <span id="clone-btn-content">Clone This App</span>
            </button>` : ""}
          </div>
        </div>

        <div id="admin-footer" style="display: none;"></div>
      </div>
    `;
      modalContent.addEventListener("click", function(e) {
        e.stopPropagation();
      });
      modalOverlay.appendChild(modalContent);
      const closeBtn = modalContent.querySelector("#modal-close-btn");
      let buttonActionTaken = false;
      closeBtn.addEventListener("mouseenter", function() {
        this.style.backgroundColor = "#f4f4f5";
      });
      closeBtn.addEventListener("mouseleave", function() {
        this.style.backgroundColor = "transparent";
      });
      closeBtn.addEventListener("click", function() {
        if (buttonActionTaken) return;
        trackBadgeEvent(platformUrl, appId, "modal_closed");
        modalOverlay.remove();
      });
      const goToBtn = modalContent.querySelector("#modal-go-to-base44");
      goToBtn.addEventListener("click", function() {
        if (buttonActionTaken) return;
        buttonActionTaken = true;
        trackBadgeEvent(platformUrl, appId, "modal_go_to_base44");
        window.open(platformUrl, "_blank");
        modalOverlay.remove();
      });
      const cloneBtn = modalContent.querySelector("#modal-clone-app");
      if (cloneBtn) {
        cloneBtn.addEventListener("click", function() {
          if (buttonActionTaken) return;
          buttonActionTaken = true;
          trackBadgeEvent(platformUrl, appId, "modal_clone_app");
          const contentSpan = cloneBtn.querySelector("#clone-btn-content");
          contentSpan.innerHTML = `${LoaderIcon}<span style="margin-left: 4px;">Cloning...</span>`;
          window.open(platformUrl + "/remix-app/" + appId, "_blank");
          setTimeout(function() {
            modalOverlay.remove();
          }, 1e3);
        });
      }
      modalOverlay.addEventListener("click", function() {
        if (buttonActionTaken) return;
        trackBadgeEvent(platformUrl, appId, "modal_closed");
        modalOverlay.remove();
      });
      checkAdminAndShowFooter(appId, platformUrl, modalContent);
      return modalOverlay;
    }
    function checkAdminAndShowFooter(appId, platformUrl, modalContent) {
      const token = localStorage.getItem("token");
      if (!token) {
        return;
      }
      fetch(`${platformUrl}/api/apps/${appId}/entities/User/me`, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      }).then((response) => {
        if (!response.ok) {
          return null;
        }
        return response.json();
      }).then((data) => {
        if (data && data.role === "admin") {
          const footer = modalContent.querySelector("#admin-footer");
          if (footer) {
            footer.style.display = "block";
            Object.assign(footer.style, {
              padding: "16px 24px",
              borderTop: "1px solid #e4e4e7",
              backgroundColor: "#f9fafb",
              fontSize: "13px",
              color: "#000000",
              lineHeight: "1.5",
              textAlign: "center",
              borderRadius: "0 0 12px 12px"
            });
            const escapedPlatformUrl = escapeHtml(platformUrl);
            const escapedAppId = escapeHtml(appId);
            footer.innerHTML = `This badge is part of the app experience. Hiding the badge is available on paid plans in the <a href="${escapedPlatformUrl}/apps/${escapedAppId}/editor/workspace/a[...]`;
          }
        }
      }).catch(() => {
      });
    }
    function createBadgeElement(appId, platformUrl, allowClone) {
      const badge = document.createElement("div");
      badge.id = "base44-edit-badge";
      badge.dir = "ltr";
      Object.assign(badge.style, {
        position: "fixed",
        zIndex: "999999",
        bottom: "16px",
        right: "16px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        backgroundColor: "#000000",
        color: "#ffffff",
        padding: "8px 12px",
        borderRadius: "6px",
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
        cursor: "pointer",
        transition: "box-shadow 0.2s",
        border: "1px solid #262626",
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        fontSize: "14px"
      });
      badge.innerHTML = `
      <img
        src="${logo_v3_default}"
        alt="base44"
        style="width: 20px; height: 20px;"
      />
      <span style="white-space: nowrap; font-size: 12px;">
        <span id="badge-content">
          <div style="display: flex; align-items: center; gap: 6px; justify-content: center; font-size: 14px;">
            <span>${allowClone ? "Edit with " : "Made with "}</span>
            <span style="margin-bottom: 2px;"><img src="${base44_text_default}" alt="Base44" height="18" width="56" /></span>
          </div>
        </span>
      </span>
      <button
        id="badge-close"
        aria-label="Close badge"
        style="
          padding: 2px;
          margin-left: 2px;
          border-radius: 9999px;
          background: transparent;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
        "
      >
        ${XIcon}
      </button>
    `;
      badge.addEventListener("mouseenter", function() {
        badge.style.boxShadow = "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)";
      });
      badge.addEventListener("mouseleave", function() {
        badge.style.boxShadow = "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)";
      });
      const closeButton = badge.querySelector("#badge-close");
      closeButton.addEventListener("mouseenter", function(e) {
        e.target.style.backgroundColor = "#404040";
      });
      closeButton.addEventListener("mouseleave", function(e) {
        e.target.style.backgroundColor = "transparent";
      });
      closeButton.addEventListener("click", function(e) {
        e.stopPropagation();
        trackBadgeEvent(platformUrl, appId, "badge_dismissed");
        badge.remove();
      });
      badge.addEventListener("click", function() {
        trackBadgeEvent(platformUrl, appId, "badge_clicked");
        const modal = createModal(appId, platformUrl, allowClone);
        document.body.appendChild(modal);
      });
      return badge;
    }
    const scriptTag = document.currentScript;
    function renderBadge() {
      if (!scriptTag) {
        console.warn("Base44 badge: Could not find script tag with data-app-id");
        return;
      }
      const rawAppId = scriptTag.getAttribute("data-app-id");
      const rawPlatformUrl = scriptTag.getAttribute("data-platform-url") || "https://app.base44.com";
      const allowClone = scriptTag.getAttribute("data-allow-clone") !== "false";
      const appId = sanitizeAppId(rawAppId || "");
      const platformUrl = sanitizePlatformUrl(rawPlatformUrl);
      if (!appId) {
        console.warn("Base44 badge: data-app-id attribute is required and must be valid");
        return;
      }
      if (!platformUrl) {
        console.warn("Base44 badge: data-platform-url must be a valid http or https URL");
        return;
      }
      const badge = createBadgeElement(appId, platformUrl, allowClone);
      document.body.appendChild(badge);
      trackBadgeEvent(platformUrl, appId, "badge_shown");
      const style = document.createElement("style");
      style.textContent = `
      @keyframes badge-spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      .badge-spinner {
        animation: badge-spin 1s linear infinite;
      }
      @keyframes base44-fade-in {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes base44-scale-in {
        from {
          opacity: 0;
          transform: scale(0.95);
        }
        to {
          opacity: 1;
          transform: scale(1);
        }
      }
    `;
      document.head.appendChild(style);
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", renderBadge);
    } else {
      renderBadge();
    }
  })();
})();
//# sourceMappingURL=badge.js.map
