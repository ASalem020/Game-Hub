import { Ui } from "./ui.module.js";

export class Details {
   constructor(id) {
      this.ui = new Ui();
      this.gameId = id;
      this.loadingElement = document.querySelector(".loading");
      this.gamesSection = document.querySelector(".games");
      this.detailsSection = document.querySelector(".details");
      
      this.initializeEventListeners();
      this.getDetails(id);
   }

   /**
    * Initialize event listeners for the details view
    */
   initializeEventListeners() {
      const closeButton = document.getElementById("btnClose");
      if (closeButton) {
         closeButton.addEventListener("click", () => this.closeDetails());
         
         // Add keyboard support for accessibility
         closeButton.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
               this.closeDetails();
            }
         });
      }
   }

   /**
    * Close the details view and return to games list
    */
   closeDetails() {
      if (this.gamesSection) {
         this.gamesSection.classList.remove("d-none");
      }
      if (this.detailsSection) {
         this.detailsSection.classList.add("d-none");
      }
      
      // Focus management for accessibility
      const activeMenuLink = document.querySelector(".menu .active");
      if (activeMenuLink) {
         activeMenuLink.focus();
      }
   }

   /**
    * Fetch and display game details
    * @param {string} gameId - The ID of the game to fetch details for
    */
   async getDetails(gameId) {
      try {
         if (!gameId) {
            throw new Error("No game ID provided");
         }

         this.showLoading();
         
         const gameData = await this.fetchGameDetails(gameId);
         
         if (!gameData || !gameData.id) {
            throw new Error("Invalid game data received");
         }

         this.ui.displayDetails(gameData);
         
      } catch (error) {
         console.error("Error fetching game details:", error);
         this.handleError("Failed to load game details. Please try again.");
      } finally {
         this.hideLoading();
      }
   }

   /**
    * Fetch game details from the API
    * @param {string} gameId - The ID of the game
    * @returns {Promise<Object>} Game details object
    */
   async fetchGameDetails(gameId) {
      const apiUrl = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${gameId}`;
      
      const options = {
         method: "GET",
         headers: {
            "X-RapidAPI-Key": "761b8a3226msh868f0d927cb6ea4p117ef0jsn46d63d281712",
            "X-RapidAPI-Host": "free-to-play-games-database.p.rapidapi.com",
            "Accept": "application/json",
            "Content-Type": "application/json"
         }
      };

      const response = await fetch(apiUrl, options);
      
      if (!response.ok) {
         throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
   }

   /**
    * Show loading indicator
    */
   showLoading() {
      if (this.loadingElement) {
         this.loadingElement.classList.remove("d-none");
      }
   }

   /**
    * Hide loading indicator
    */
   hideLoading() {
      if (this.loadingElement) {
         this.loadingElement.classList.add("d-none");
      }
   }

   /**
    * Handle errors by displaying them to the user
    * @param {string} message - Error message to display
    */
   handleError(message) {
      if (this.detailsSection) {
         const errorHTML = `
            <div class="col-12">
               <div class="alert alert-danger" role="alert">
                  <i class="bi bi-exclamation-triangle me-2"></i>
                  ${message}
                  <button type="button" class="btn btn-outline-danger btn-sm ms-3" onclick="location.reload()">
                     Retry
                  </button>
               </div>
            </div>
         `;
         
         const detailsContent = document.getElementById("detailsContent");
         if (detailsContent) {
            detailsContent.innerHTML = errorHTML;
         }
      }
   }
}
