export class Ui {
   constructor() {
      this.gameDataContainer = document.getElementById("gameData");
      this.detailsContainer = document.getElementById("detailsContent");
   }

   /**
    * Display games data in a responsive grid layout
    * @param {Array} data - Array of game objects
    */
   displayDataGame(data) {
      try {
         if (!Array.isArray(data) || data.length === 0) {
            this.showEmptyState();
            return;
         }

         const gamesHTML = data.map(game => this.createGameCard(game)).join('');
         this.updateContainer(this.gameDataContainer, gamesHTML);
      } catch (error) {
         console.error('Error displaying games:', error);
         this.showErrorMessage('Failed to load games. Please try again.');
      }
   }

   /**
    * Display detailed game information
    * @param {Object} data - Game object with detailed information
    */
   displayDetails(data) {
      try {
         if (!data || typeof data !== 'object') {
            this.showErrorMessage('Invalid game data provided.');
            return;
         }

         const detailsHTML = this.createDetailsView(data);
         this.updateContainer(this.detailsContainer, detailsHTML);
      } catch (error) {
         console.error('Error displaying details:', error);
         this.showErrorMessage('Failed to load game details. Please try again.');
      }
   }

   /**
    * Create a game card element
    * @param {Object} game - Game object
    * @returns {string} HTML string for the game card
    */
   createGameCard(game) {
      const { id, thumbnail, title, short_description, genre, platform } = game;
      
      return `
         <div class="col-lg-4 col-md-6 col-sm-12 mb-4">
            <div class="card h-100 game-card shadow-sm border-0" 
                 data-id="${id}" 
                 role="button" 
                 tabindex="0"
                 aria-label="Game: ${title}">
               
               <div class="card-body p-0">
                  <figure class="position-relative mb-0">
                     <img class="card-img-top object-fit-cover" 
                          src="${thumbnail}" 
                          alt="${title} thumbnail"
                          loading="lazy"
                          onerror="this.src='assets/images/placeholder.png'">
                  </figure>
                  
                  <div class="p-3">
                     <div class="d-flex justify-content-between align-items-start mb-2">
                        <h3 class="h6 mb-0 text-truncate flex-grow-1 me-2">${title}</h3>
                        <span class="badge bg-success text-white px-2 py-1 small">Free</span>
                     </div>
                     
                     <p class="card-text small  mb-3 line-clamp-2">
                        ${this.truncateDescription(short_description, 12)}
                     </p>
                  </div>
               </div>
               
               <div class="card-footer bg-transparent border-top-0 pt-0">
                  <div class="d-flex justify-content-between align-items-center">
                     <span class="badge bg-primary me-1">${genre}</span>
                     <span class="badge bg-secondary">${platform}</span>
                  </div>
               </div>
            </div>
         </div>
      `;
   }

   /**
    * Create detailed game view
    * @param {Object} game - Game object with detailed information
    * @returns {string} HTML string for the detailed view
    */
   createDetailsView(game) {
      const { thumbnail, title, genre, platform, status, description, game_url } = game;
      
      return `
         <div class="row g-4">
            <div class="col-lg-4 col-md-5">
               <div class="position-relative">
                  <img src="${thumbnail}" 
                       class="img-fluid rounded shadow" 
                       alt="${title} screenshot"
                       loading="lazy"
                       onerror="this.src='assets/images/placeholder.png'">
               </div>
            </div>
            
            <div class="col-lg-8 col-md-7">
               <div class="details-content">
                  <h2 class="h3 mb-3 fw-bold">${title}</h2>
                  
                  <div class="game-meta mb-4">
                     <div class="row g-3">
                        <div class="col-sm-6">
                           <div class="meta-item">
                              <span class=" small">Category:</span>
                              <span class="badge bg-info ms-2">${genre}</span>
                           </div>
                        </div>
                        <div class="col-sm-6">
                           <div class="meta-item">
                              <span class=" small">Platform:</span>
                              <span class="badge bg-info ms-2">${platform}</span>
                           </div>
                        </div>
                        <div class="col-sm-6">
                           <div class="meta-item">
                              <span class=" small">Status:</span>
                              <span class="badge bg-info ms-2">${status}</span>
                           </div>
                        </div>
                     </div>
                  </div>
                  
                  <div class="game-description mb-4">
                     <h4 class="h6  mb-2">Description</h4>
                     <p class=" lh-base">${description}</p>
                  </div>
                  
                  <div class="game-actions">
                     <a class="btn btn-warning btn-lg px-4" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        href="${game_url}"
                        aria-label="Play ${title}">
                        <i class="bi bi-play-fill me-2"></i>Play Game
                     </a>
                  </div>
               </div>
            </div>
         </div>
      `;
   }

   /**
    * Truncate description to specified word count
    * @param {string} description - Description text
    * @param {number} wordCount - Maximum number of words
    * @returns {string} Truncated description
    */
   truncateDescription(description, wordCount) {
      if (!description) return '';
      const words = description.split(' ');
      return words.length > wordCount 
         ? words.slice(0, wordCount).join(' ') + '...'
         : description;
   }

   /**
    * Update container content safely
    * @param {HTMLElement} container - Target container element
    * @param {string} content - HTML content to insert
    */
   updateContainer(container, content) {
      if (container && content) {
         container.innerHTML = content;
      }
   }

   /**
    * Show empty state when no games are available
    */
   showEmptyState() {
      const emptyStateHTML = `
         <div class="col-12 text-center py-5">
            <div class="empty-state">
               <i class="bi bi-controller display-1  mb-3"></i>
               <h3 class="h5 ">No games found</h3>
               <p class="">Try adjusting your search criteria or check back later.</p>
            </div>
         </div>
      `;
      this.updateContainer(this.gameDataContainer, emptyStateHTML);
   }

   /**
    * Show error message to user
    * @param {string} message - Error message to display
    */
   showErrorMessage(message) {
      const errorHTML = `
         <div class="col-12">
            <div class="alert alert-danger" role="alert">
               <i class="bi bi-exclamation-triangle me-2"></i>
               ${message}
            </div>
         </div>
      `;
      
      if (this.gameDataContainer) {
         this.updateContainer(this.gameDataContainer, errorHTML);
      }
      if (this.detailsContainer) {
         this.updateContainer(this.detailsContainer, errorHTML);
      }
   }

   /**
    * Add event listeners to game cards
    * @param {Function} callback - Function to call when card is clicked
    */
   addGameCardListeners(callback) {
      if (this.gameDataContainer) {
         this.gameDataContainer.addEventListener('click', (event) => {
            const card = event.target.closest('.game-card');
            if (card && callback) {
               const gameId = card.dataset.id;
               callback(gameId);
            }
         });

         // Add keyboard navigation support
         this.gameDataContainer.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
               const card = event.target.closest('.game-card');
               if (card && callback) {
                  const gameId = card.dataset.id;
                  callback(gameId);
               }
            }
         });
      }
   }
}
