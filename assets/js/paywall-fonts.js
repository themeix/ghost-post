// paywall-fonts.js - Direct approach for Ghost CMS paywall banner
document.addEventListener('DOMContentLoaded', function() {
  console.log('Paywall fonts script loaded and running');
  
  // The sans-serif typeface used for headings in the theme
  var headingFont = '"Barlow Condensed", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif';
  
  // Create a style element with CSS rules to target the paywall elements
  // This is the most reliable approach as it will apply to elements added dynamically
  var styleEl = document.createElement('style');
  styleEl.textContent = 
    // Target the Ghost Portal paywall elements
    // These selectors are based on the actual rendered HTML from the screenshot
    'h1:not(.c-post-headline):not(.c-section-heading__title) {' +
    '  font-family: ' + headingFont + ' !important;' +
    '}' +
    // Target the Sign up now button - using a very specific selector
    'button[type="button"]:not([data-ghost-search]):not(.js-mode-toggle):not(.c-share-popup__close) {' +
    '  font-family: ' + headingFont + ' !important;' +
    '}';
  
  document.head.appendChild(styleEl);
  console.log('Added CSS style rules for Ghost paywall elements');
  
  // Function to apply font changes directly to elements
  function applyFontChangesToElements() {
    // Find all h1 elements that might be the paywall heading
    var headings = document.querySelectorAll('h1');
    headings.forEach(function(heading) {
      // Skip headings that are part of the theme
      if (heading.classList.contains('c-post-headline') || 
          heading.classList.contains('c-section-heading__title')) {
        return;
      }
      
      // Apply the font to any other h1 elements
      console.log('Applying font to heading:', heading.textContent);
      heading.style.setProperty('font-family', headingFont, 'important');
    });
    
    // Find all buttons that might be the paywall button
    var buttons = document.querySelectorAll('button[type="button"]');
    buttons.forEach(function(button) {
      // Skip buttons that are part of the theme
      if (button.hasAttribute('data-ghost-search') || 
          button.classList.contains('js-mode-toggle') ||
          button.classList.contains('c-share-popup__close')) {
        return;
      }
      
      // Apply the font to any other buttons
      console.log('Applying font to button:', button.textContent);
      button.style.setProperty('font-family', headingFont, 'important');
    });
  }
  
  // Apply font changes immediately
  applyFontChangesToElements();
  
  // Set up a MutationObserver to watch for changes to the DOM
  var observer = new MutationObserver(function(mutations) {
    // Check if any nodes were added
    var nodesAdded = false;
    mutations.forEach(function(mutation) {
      if (mutation.addedNodes.length > 0) {
        nodesAdded = true;
      }
    });
    
    if (nodesAdded) {
      console.log('DOM mutation detected, applying fonts to new elements');
      applyFontChangesToElements();
    }
  });
  
  // Start observing the document body for changes
  observer.observe(document.body, { childList: true, subtree: true });
  console.log('MutationObserver started');
  
  // Also apply changes periodically to catch elements that load later
  var checkInterval = setInterval(applyFontChangesToElements, 2000);
  
  // Stop the interval after 30 seconds to avoid unnecessary processing
  setTimeout(function() {
    clearInterval(checkInterval);
    console.log('Stopped periodic checks after 30 seconds');
  }, 30000);
});
