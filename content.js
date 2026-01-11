

(function() {
  'use strict';

  // Function to check if an element contains "adblocker" in style, class, id, or text
  function containsAdblocker(element) {
    if (!element) return false;

    // Check for specific class name "adb-overlay"
    if (element.classList && element.classList.contains('adb-overlay')) {
      return true;
    }

    // Check inline style attribute
    const styleAttr = element.getAttribute('style');
    if (styleAttr && styleAttr.toLowerCase().includes('adblocker')) {
      return true;
    }

    // Check class name
    const className = element.className?.toString().toLowerCase() || '';
    if (className.includes('adblocker') || className.includes('adblock') || className.includes('chp_ad_block')) {
      return true;
    }

    // Check id
    const id = element.id?.toLowerCase() || '';
    if (id.includes('adblocker') || id.includes('adblock') || id.includes('chp_ads_blocker')) {
      return true;
    }

    return false;
  }

  function removeAdblockerStyles() {
    const styleTags = document.querySelectorAll('style');
    let removedStyles = 0;

    styleTags.forEach(styleTag => {
      const styleContent = styleTag.textContent || styleTag.innerHTML || '';
      if (styleContent.toLowerCase().includes('adblocker') || 
          styleContent.toLowerCase().includes('adblock') ||
          styleContent.toLowerCase().includes('chp_ad_block') ||
          styleContent.toLowerCase().includes('chp_ads_blocker')) {
        try {
          styleTag.remove();
          removedStyles++;
        } catch (e) {
          console.log('Could not remove style tag:', e);
        }
      }
    });

    return removedStyles;
  }

  // Function to remove detection elements
  function removeDetectionElements() {
    let removedCount = 0;

    // Remove style tags first
    removedCount += removeAdblockerStyles();

    // Get all elements on the page
    const allElements = document.querySelectorAll('*');

    allElements.forEach(element => {
      // Skip if already removed or if it's the body/html
      if (!element.parentNode || element === document.body || element === document.documentElement) {
        return;
      }

      if (containsAdblocker(element)) {
        // Try to remove the element
        try {
          element.remove();
          removedCount++;
        } catch (e) {
          // If removal fails, try hiding it
          try {
            element.style.display = 'none';
            element.style.visibility = 'hidden';
            element.style.opacity = '0';
            element.style.height = '0';
            element.style.width = '0';
            element.style.overflow = 'hidden';
            element.style.position = 'absolute';
            element.style.left = '-9999px';
            removedCount++;
          } catch (e2) {
            console.log('Could not remove/hide element:', e2);
          }
        }
      }
    });

    if (removedCount > 0) {
      console.log(`[Adblocker Detection Blocker] Removed ${removedCount} detection element(s)`);
    }
  }

  // Function to handle dynamically added elements
  function setupMutationObserver() {
    const observer = new MutationObserver((mutations) => {
      let shouldCheck = false;

      mutations.forEach((mutation) => {
        if (mutation.addedNodes.length > 0) {
          shouldCheck = true;
        }
        // Also check if style tags were added
        mutation.addedNodes.forEach(node => {
          if (node.nodeName === 'STYLE' || (node.nodeName === 'LINK' && node.rel === 'stylesheet')) {
            shouldCheck = true;
          }
        });
      });

      if (shouldCheck) {
        // Debounce the check
        setTimeout(removeDetectionElements, 100);
      }
    });

    // Start observing
    observer.observe(document.head || document.documentElement, {
      childList: true,
      subtree: true,
      attributes: false
    });

    // Also observe body for dynamically added elements
    if (document.body) {
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: false
      });
    }
  }

  // Run immediately to catch styles in head
  if (document.head) {
    removeDetectionElements();
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      removeDetectionElements();
      setupMutationObserver();
    });
  } else {
    removeDetectionElements();
    setupMutationObserver();
  }

  // Also run after short delays to catch late-loading elements
  setTimeout(removeDetectionElements, 100);
  setTimeout(removeDetectionElements, 500);
  setTimeout(removeDetectionElements, 1000);
  setTimeout(removeDetectionElements, 3000);

  // Run periodically to catch any missed elements
  setInterval(removeDetectionElements, 5000);
})();

