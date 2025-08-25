import { Details } from "./details.module.js";
import { Ui } from "./ui.module.js";

export class Games {
   constructor() {
      this.ui = new Ui();
      this.currentCategory = "mmorpg";
      this.loadingElement = document.querySelector(".loading");
      this.gamesSection = document.querySelector(".games");
      this.detailsSection = document.querySelector(".details");
      
      this.initializeEventListeners();
      this.loadGames(this.currentCategory);
   }

   /**
    * Initialize event listeners for navigation and game interactions
    */
   initializeEventListeners() {
      this.initializeMenuNavigation();
      this.ui.addGameCardListeners((gameId) => this.showDetails(gameId));
   }

   /**
    * Initialize menu navigation with category switching
    */
   initializeMenuNavigation() {
      const menuLinks = document.querySelectorAll(".menu a");
      
      menuLinks.forEach((link) => {
         link.addEventListener("click", (event) => {
            event.preventDefault();
            this.switchCategory(event.target);
         });
         
         // Add keyboard support for accessibility
         link.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
               event.preventDefault();
               this.switchCategory(event.target);
            }
         });
      });
   }

   /**
    * Switch to a different game category
    * @param {HTMLElement} targetLink - The clicked menu link
    */
   switchCategory(targetLink) {
      // Remove active class from current active link
      const currentActive = document.querySelector(".menu .active");
      if (currentActive) {
         currentActive.classList.remove("active");
      }
      
      // Add active class to new link
      targetLink.classList.add("active");
      
      // Load games for the new category
      const newCategory = targetLink.dataset.category;
      if (newCategory && newCategory !== this.currentCategory) {
         this.currentCategory = newCategory;
         this.loadGames(newCategory);
      }
   }

   /**
    * Load games for a specific category
    * @param {string} category - The game category to load
    */
   async loadGames(category) {
      try {
         if (!category) {
            throw new Error("No category specified");
         }

         this.showLoading();
         
         const gamesData = await this.fetchGames(category);
         
         if (!Array.isArray(gamesData)) {
            throw new Error("Invalid games data received");
         }

         this.ui.displayDataGame(gamesData);
         
      } catch (error) {
         console.error("Error loading games:", error);
         this.handleError("Failed to load games. Please try again.");
      } finally {
         this.hideLoading();
      }
   }

   /**
    * Fetch games from the API for a specific category
    * @param {string} category - The game category
    * @returns {Promise<Array>} Array of game objects
    */
   async fetchGames(category) {
      const apiUrl = `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`;
      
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
    * Show game details view
    * @param {string} gameId - The ID of the game to show details for
    */
   showDetails(gameId) {
      if (!gameId) {
         console.error("No game ID provided");
         return;
      }

      try {
         // Hide games section and show details section
         if (this.gamesSection) {
            this.gamesSection.classList.add("d-none");
         }
         if (this.detailsSection) {
            this.detailsSection.classList.remove("d-none");
         }

         // Initialize details view
         new Details(gameId);
         
         // Focus management for accessibility
         const closeButton = document.getElementById("btnClose");
         if (closeButton) {
            closeButton.focus();
         }
         
      } catch (error) {
         console.error("Error showing game details:", error);
         this.handleError("Failed to show game details. Please try again.");
      }
   }

   /**
    * Handle errors by displaying them to the user
    * @param {string} message - Error message to display
    */
   handleError(message) {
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
      
      const gameDataContainer = document.getElementById("gameData");
      if (gameDataContainer) {
         gameDataContainer.innerHTML = errorHTML;
      }
   }
}
