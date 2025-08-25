import { Games } from "./games.module.js";

/**
 * Main application entry point
 * Initializes the Games application with error handling
 */
function initializeApp() {
   try {
      // Check if required DOM elements exist
      const requiredElements = [
         "gameData",
         "detailsContent", 
         "btnClose",
         ".games",
         ".details",
         ".loading"
      ];
      
      const missingElements = requiredElements.filter(selector => {
         if (selector.startsWith('.')) {
            return !document.querySelector(selector);
         }
         return !document.getElementById(selector);
      });
      
      if (missingElements.length > 0) {
         throw new Error(`Missing required DOM elements: ${missingElements.join(', ')}`);
      }
      
      // Initialize the Games application
      new Games();
      
      console.log('Game Hub application initialized successfully');
      
   } catch (error) {
      console.error('Failed to initialize application:', error);
      
      // Show user-friendly error message
      document.body.innerHTML = `
         <div class="container mt-5">
            <div class="alert alert-danger" role="alert">
               <h4 class="alert-heading">Application Error</h4>
               <p>Sorry, the application failed to load. Please refresh the page or try again later.</p>
               <hr>
               <p class="mb-0">
                  <button class="btn btn-outline-danger" onclick="location.reload()">
                     Refresh Page
                  </button>
               </p>
            </div>
         </div>
      `;
   }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
   document.addEventListener('DOMContentLoaded', initializeApp);
} else {
   initializeApp();
}
