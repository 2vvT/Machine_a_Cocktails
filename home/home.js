// Récupération des éléments
const openCree = document.getElementById("cree");
const back = document.getElementById("back");
const closeBtn = document.getElementById("close");

const openDtls1 = document.getElementById("Ananas_Coco_Fresh");
const openDtls2 = document.getElementById("Mango_Passion");
const openDtls3 = document.getElementById("Tropical_Light");
const openDtls4 = document.getElementById("Passion_Breeze");
const openDtls5 = document.getElementById("Golden_Island");
const openDtls6 = document.getElementById("Exotic_Harmony");

const backDtls1 = document.getElementById("backDetails1");
const backDtls2 = document.getElementById("backDetails2");
const backDtls3 = document.getElementById("backDetails3");
const backDtls4 = document.getElementById("backDetails4");
const backDtls5 = document.getElementById("backDetails5");
const backDtls6 = document.getElementById("backDetails6");

const closeDtls1 = document.getElementById("closeDetails1");
const closeDtls2 = document.getElementById("closeDetails2");
const closeDtls3 = document.getElementById("closeDetails3");
const closeDtls4 = document.getElementById("closeDetails4");
const closeDtls5 = document.getElementById("closeDetails5");
const closeDtls6 = document.getElementById("closeDetails6");

// Pop-up Créer
if (openCree && back && closeBtn) {
    openCree.addEventListener("click", () => {
        back.classList.add("active");
    });
    closeBtn.addEventListener("click", () => {
        back.classList.remove("active");
    });
    back.addEventListener("click", (e) => {
        if (e.target === back) {
            back.classList.remove("active");
        }
    });
}

// Pop-up Details 1 - Ananas Coco Fresh
if (openDtls1 && backDtls1 && closeDtls1) {
    openDtls1.addEventListener("click", () => {
        backDtls1.classList.add("active");
    });
    closeDtls1.addEventListener("click", () => {
        backDtls1.classList.remove("active");
    });
    backDtls1.addEventListener("click", (e) => {
        if (e.target === backDtls1) {
            backDtls1.classList.remove("active");
        }
    });
}

// Pop-up Details 2 - Mango Passion
if (openDtls2 && backDtls2 && closeDtls2) {
    openDtls2.addEventListener("click", () => {
        backDtls2.classList.add("active");
    });
    closeDtls2.addEventListener("click", () => {
        backDtls2.classList.remove("active");
    });
    backDtls2.addEventListener("click", (e) => {
        if (e.target === backDtls2) {
            backDtls2.classList.remove("active");
        }
    });
}

// Pop-up Details 3 - Tropical Light
if (openDtls3 && backDtls3 && closeDtls3) {
    openDtls3.addEventListener("click", () => {
        backDtls3.classList.add("active");
    });
    closeDtls3.addEventListener("click", () => {
        backDtls3.classList.remove("active");
    });
    backDtls3.addEventListener("click", (e) => {
        if (e.target === backDtls3) {
            backDtls3.classList.remove("active");
        }
    });
}

// Pop-up Details 4 - Passion Breeze
if (openDtls4 && backDtls4 && closeDtls4) {
    openDtls4.addEventListener("click", () => {
        backDtls4.classList.add("active");
    });
    closeDtls4.addEventListener("click", () => {
        backDtls4.classList.remove("active");
    });
    backDtls4.addEventListener("click", (e) => {
        if (e.target === backDtls4) {
            backDtls4.classList.remove("active");
        }
    });
}

// Pop-up Details 5 - Golden Island
if (openDtls5 && backDtls5 && closeDtls5) {
    openDtls5.addEventListener("click", () => {
        backDtls5.classList.add("active");
    });
    closeDtls5.addEventListener("click", () => {
        backDtls5.classList.remove("active");
    });
    backDtls5.addEventListener("click", (e) => {
        if (e.target === backDtls5) {
            backDtls5.classList.remove("active");
        }
    });
}

// Pop-up Details 6 - Exotic Harmony
if (openDtls6 && backDtls6 && closeDtls6) {
    openDtls6.addEventListener("click", () => {
        backDtls6.classList.add("active");
    });
    closeDtls6.addEventListener("click", () => {
        backDtls6.classList.remove("active");
    });
    backDtls6.addEventListener("click", (e) => {
        if (e.target === backDtls6) {
            backDtls6.classList.remove("active");
        }
    });
}

// Bouton Démarrer
const startBtn = document.getElementById("start");
if (startBtn) {
    startBtn.addEventListener("click", () => {
        alert("La machine n'est pas connectée...");
    });
}





// ============================================
// GESTION DES COMMANDES COCKTAILS - - - Claud
// ============================================
const NODE_RED_URL = "http://127.0.0.1:1880/commander";

function commanderCocktail(id) {
    if (!id) return;
    
    console.log(`Tentative d'envoi de l'ID: ${id}`);
    
    // Vérifier si c'est un cocktail personnalisé (préfixe "custom-")
    if (id.toString().startsWith('custom-')) {
        // Extraire l'ID numérique (custom-5 → 5)
        const customId = id.replace('custom-', '');
        console.log(`Cocktail personnalisé détecté - ID dans NewMenu: ${customId}`);
        
        // Envoyer avec un paramètre "type=custom" pour que Node-RED sache chercher dans NewMenu
        fetch(`${NODE_RED_URL}?id=${customId}&type=custom`)
            .then(response => {
                if (response.ok) {
                    console.log("✅ Commande cocktail personnalisé validée par Node-RED");
                    alert(`✅ Cocktail personnalisé #${customId} en préparation !`);
                } else {
                    console.error("⚠️ Erreur Node-RED");
                    alert("⚠️ Erreur lors de la commande");
                }
            })
            .catch(error => {
                console.error('❌ Erreur de connexion:', error);
                alert("❌ Erreur de connexion à Node-RED");
            });
    } else {
        // Cocktail de base (table Menu)
        console.log(`Cocktail de base - ID dans Menu: ${id}`);
        
        // Envoyer avec un paramètre "type=base" pour que Node-RED sache chercher dans Menu
        fetch(`${NODE_RED_URL}?id=${id}&type=base`)
            .then(response => {
                if (response.ok) {
                    console.log("✅ Commande cocktail de base validée par Node-RED");
                    alert(`✅ Cocktail #${id} en préparation !`);
                } else {
                    console.error("⚠️ Erreur Node-RED");
                    alert("⚠️ Erreur lors de la commande");
                }
            })
            .catch(error => {
                console.error('❌ Erreur de connexion:', error);
                alert("❌ Erreur de connexion à Node-RED");
            });
    }
}
document.addEventListener("click", (e) => {
    const target = e.target;

    if (target.classList.contains('btn-select') || target.classList.contains('btn-select-details')) {
        const id = target.getAttribute('data-id');
        commanderCocktail(id);
    }
});





// =====================
// FONCTION TOGGLE PANEL
// =====================
function togglepanel() {
    const panel = document.getElementById("panel");
    const overlay = document.getElementById("overlay");
    const btn = document.querySelector(".BtnSidePanel");
    
    if (panel && overlay && btn) {
        panel.classList.toggle("active");
        overlay.classList.toggle("active");
        btn.classList.toggle("shifted");
    }
}
const overlayEl = document.getElementById("overlay");
if (overlayEl) {
    overlayEl.addEventListener("click", (e) => {
        togglepanel();
    });
}
document.addEventListener("DOMContentLoaded", () => {
    const closeBtn = document.querySelector(".closeStock");
    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            togglepanel();
        });
    }
    loadCustomCocktails();
});





// =========================
// POP UP CRÉER - - - Claud
// =========================
const MAX_ML = 250;
let ingredients = {
    ananas: 0,
    mangue: 0,
    passion: 0,
    coco: 0
};

const ingredientColors = {
    ananas: 'rgba(255, 255, 0, 0.6)',
    mangue: 'rgba(255, 165, 0, 0.6)',
    passion: 'rgba(195, 0, 255, 0.6)',
    coco: 'rgba(139, 69, 19, 0.6)'
};

const ingredientEmojis = {
    ananas: '🍍',
    mangue: '🥭',
    passion: '🌺',
    coco: '🥥'
};

const ingredientNames = {
    ananas: "Jus d'Ananas",
    mangue: "Jus de Mangue",
    passion: "Jus de Passion",
    coco: "Eau de Coco"
};

function getMixedColor() {
    const totalMl = Object.values(ingredients).reduce((sum, val) => sum + val, 0);
    if (totalMl === 0) return 'transparent';

    let r = 0, g = 0, b = 0;
    let totalWeight = 0;

    Object.entries(ingredients).forEach(([ingredient, amount]) => {
        if (amount > 0) {
            const color = ingredientColors[ingredient];
            const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
            if (match) {
                r += parseInt(match[1]) * amount;
                g += parseInt(match[2]) * amount;
                b += parseInt(match[3]) * amount;
                totalWeight += amount;
            }
        }
    });

    if (totalWeight > 0) {
        r = Math.round(r / totalWeight);
        g = Math.round(g / totalWeight);
        b = Math.round(b / totalWeight);
    }

    return `rgba(${r}, ${g}, ${b}, 0.6)`;
}

function updateDisplay() {
    const totalMl = Object.values(ingredients).reduce((sum, val) => sum + val, 0);
    
    const currentMlEl = document.getElementById('currentMl');
    if (currentMlEl) {
        currentMlEl.textContent = totalMl;
    }
    
    const fillPercentage = (totalMl / MAX_ML) * 100;
    const glassFill = document.getElementById('glassFill');
    if (glassFill) {
        glassFill.style.height = fillPercentage + '%';
        glassFill.style.background = getMixedColor();
    }
    
    Object.keys(ingredients).forEach(ingredient => {
        const amount = ingredients[ingredient];
        const amountEl = document.getElementById(`${ingredient}-amount`);
        if (amountEl) {
            amountEl.textContent = amount + ' mL';
        }
        
        const item = document.querySelector(`[data-ingredient="${ingredient}"]`);
        if (item) {
            if (amount > 0) {
                item.classList.add('selected');
            } else {
                item.classList.remove('selected');
            }
        }
    });
    
    const warning = document.getElementById('fullWarning');
    if (warning) {
        if (totalMl >= MAX_ML) {
            warning.classList.add('show');
        } else {
            warning.classList.remove('show');
        }
    }
    
    const createBtn = document.getElementById('createBtn');
    if (createBtn) {
        if (totalMl === 0) {
            createBtn.disabled = true;
            createBtn.textContent = 'Ajoutez des ingrédients';
        } else {
            createBtn.disabled = false;
            createBtn.textContent = 'Créer mon cocktail';
        }
    }
    
    updateButtonStates();
}

function updateButtonStates() {
    const totalMl = Object.values(ingredients).reduce((sum, val) => sum + val, 0);
    
    Object.keys(ingredients).forEach(ingredient => {
        const item = document.querySelector(`[data-ingredient="${ingredient}"]`);
        if (item) {
            const buttons = item.querySelectorAll('.control-btn');
            const minusBtn = buttons[0];
            const plusBtn = buttons[1];
            
            if (minusBtn) {
                minusBtn.disabled = ingredients[ingredient] === 0;
            }
            if (plusBtn) {
                plusBtn.disabled = totalMl >= MAX_ML;
            }
        }
    });
}

function changeAmount(ingredient, delta) {
    const totalMl = Object.values(ingredients).reduce((sum, val) => sum + val, 0);
    const newAmount = ingredients[ingredient] + delta;
    
    if (newAmount < 0) return;
    if (newAmount > ingredients[ingredient] && totalMl >= MAX_ML) return;
    
    ingredients[ingredient] = newAmount;
    updateDisplay();
}

function resetAll() {
    Object.keys(ingredients).forEach(key => {
        ingredients[key] = 0;
    });
    const nameInput = document.getElementById('cocktailName');
    if (nameInput) {
        nameInput.value = '';
    }
    updateDisplay();
}





// ========================================================
// Fonction pour sauvegarder dans la base de données MySQL
// ========================================================
async function saveCocktailToDatabase(cocktail) {
    try {
        const response = await fetch('../php/save_cocktail.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                nom: cocktail.name,
                ananas: cocktail.ingredients.ananas || 0,
                mangue: cocktail.ingredients.mangue || 0,
                passion: cocktail.ingredients.passion || 0,
                coco: cocktail.ingredients.coco || 0
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.success) {
            console.log('✅ Cocktail sauvegardé avec succès dans NewMenu! ID:', data.id);
            cocktail.id = data.id;
            return true;
        } else {
            console.error('❌ Erreur:', data.message);
            alert('Erreur BDD: ' + data.message);
            return false;
        }
    } catch (error) {
        console.error('❌ Erreur lors de la sauvegarde:', error);
        alert('Erreur de connexion: ' + error.message + '\n\nVérifiez que save_cocktail.php existe et que le serveur PHP fonctionne.');
        return false;
    }
}





// ==============================================
// Fonction pour créer et sauvegarder le cocktail
// ==============================================
async function createCocktail() {
    const nameInput = document.getElementById('cocktailName');
    const name = nameInput ? nameInput.value.trim() : '';
    const totalMl = Object.values(ingredients).reduce((sum, val) => sum + val, 0);
    
    if (totalMl === 0) {
        alert('Veuillez ajouter au moins un ingrédient !');
        return;
    }
    
    const cocktailName = name || 'Cocktail Personnalisé';
    
    const cocktail = {
        name: cocktailName,
        emoji: '🍹',
        description: 'Cocktail personnalisé créé par vous',
        ingredients: {
            ananas: ingredients.ananas,
            mangue: ingredients.mangue,
            passion: ingredients.passion,
            coco: ingredients.coco
        },
        totalMl: totalMl,
        createdAt: new Date().toISOString()
    };
    
    const createBtn = document.getElementById('createBtn');
    const originalText = createBtn ? createBtn.textContent : 'Créer mon cocktail';
    if (createBtn) {
        createBtn.disabled = true;
        createBtn.textContent = 'Sauvegarde...';
    }
    
    const saved = await saveCocktailToDatabase(cocktail);
    
    if (saved) {
        const ingredientsList = Object.entries(ingredients)
            .filter(([_, amount]) => amount > 0)
            .map(([ing, amount]) => `${ingredientNames[ing]}: ${amount} mL`)
            .join('\n');
        
        alert(`🍹 Cocktail créé et sauvegardé dans MySQL !\n\nNom: ${cocktailName}\nVolume total: ${totalMl} mL\n\nIngrédients:\n${ingredientsList}`);
        
        addCocktailToGrid(cocktail);
        
        resetAll();
        const backEl = document.getElementById('back');
        if (backEl) {
            backEl.classList.remove('active');
        }
    } else {
        alert('❌ Erreur lors de la sauvegarde dans la base de données. Veuillez vérifier la connexion.');
    }
    
    if (createBtn) {
        createBtn.disabled = false;
        createBtn.textContent = originalText;
    }
}
// ==========================================
// Ajouter visuellement un cocktail à la grille
// ==========================================
function addCocktailToGrid(cocktail) {
    const grid = document.querySelector('.cocktails-grid');
    if (!grid) return;
    
    const ingredientsList = Object.entries(cocktail.ingredients)
        .filter(([_, amount]) => amount > 0)
        .map(([ing, amount]) => `<li>${ingredientNames[ing]} - ${amount} mL</li>`)
        .join('');
    
    const card = document.createElement('div');
    card.className = 'cocktail-card';
    // IMPORTANT : Utiliser "custom-" comme préfixe pour différencier des cocktails de base
    card.innerHTML = `
        <button class="details custom-details" data-id="custom-${cocktail.id}">Plus de détails</button>
        <h3><span class="cocktail-emoji">${cocktail.emoji}</span> ${cocktail.name}</h3>
        <p class="cocktail-description">${cocktail.description}</p>
        <p class="ingre">Ingrédients :</p>
        <ul class="ingredients">
            ${ingredientsList}
        </ul>
        <button class="btn-select" data-id="custom-${cocktail.id}">Sélectionner</button>
    `;
    
    grid.appendChild(card);
    
    const detailsBtn = card.querySelector('.custom-details');
    if (detailsBtn) {
        detailsBtn.addEventListener('click', () => {
            showCustomCocktailDetails(cocktail);
        });
    }
}
// Fonction pour afficher les détails d'un cocktail personnalisé
function showCustomCocktailDetails(cocktail) {
    const ingredientsList = Object.entries(cocktail.ingredients)
        .filter(([_, amount]) => amount > 0)
        .map(([ing, amount]) => `
            <button class="btningredetails">
                <span class="EmoDetails-ingre">${ingredientEmojis[ing]}</span>
                ${ingredientNames[ing]} - ${amount} mL
            </button>
        `)
        .join('');
    
    const detailsPopup = document.createElement('div');
    detailsPopup.className = 'back active';
    detailsPopup.innerHTML = `
        <div class="Popup-details">
            <span class="close custom-close">&times;</span>
            <div class="details-top">
                <h1 class="emojis-details">${cocktail.emoji}</h1>
                <h3 class="ACFdetails">${cocktail.name}</h3>
                <p>${cocktail.description}</p>
            </div>
            <h3 class="ingre-details">🧃 Ingrédients :</h3>
            <div class="container-ingre">
                ${ingredientsList}
            </div>
            <div class="details-section">
                <h3>📊 Informations</h3>
                <p>Volume total: ${cocktail.totalMl} mL<br>
                Créé le: ${new Date(cocktail.createdAt).toLocaleDateString('fr-FR')}</p>
            </div>
            <button class="btn-select-details" data-id="custom-${cocktail.id}">Sélectionner ce Cocktail</button>
        </div>
    `;
    
    document.body.appendChild(detailsPopup);
    
    const closeBtn = detailsPopup.querySelector('.custom-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            detailsPopup.remove();
        });
    }
    
    detailsPopup.addEventListener('click', (e) => {
        if (e.target === detailsPopup) {
            detailsPopup.remove();
        }
    });
}
// ==============================================================
// Fonction pour charger les cocktails personnalisés depuis MySQL
// ==============================================================
async function loadCustomCocktails() {
    try {
        const response = await fetch('../php/get_cocktails.php');
        
        if (!response.ok) {
            console.log('ℹFichier get_cocktails.php non trouvé ou erreur serveur');
            return;
        }
        
        const data = await response.json();
        
        if (data.success && data.cocktails && data.cocktails.length > 0) {
            console.log(`📋 ${data.cocktails.length} cocktail(s) personnalisé(s) chargé(s)`);
            
            data.cocktails.forEach(dbCocktail => {
                const cocktail = {
                    id: dbCocktail.id,
                    name: dbCocktail.Nom,
                    emoji: '🍹',
                    description: 'Cocktail personnalisé créé par vous',
                    ingredients: {
                        ananas: parseInt(dbCocktail.Pompe1) || 0,
                        mangue: parseInt(dbCocktail.Pompe2) || 0,
                        passion: parseInt(dbCocktail.Pompe3) || 0,
                        coco: parseInt(dbCocktail.Pompe4) || 0
                    },
                    totalMl: (parseInt(dbCocktail.Pompe1) || 0) + (parseInt(dbCocktail.Pompe2) || 0) + 
                             (parseInt(dbCocktail.Pompe3) || 0) + (parseInt(dbCocktail.Pompe4) || 0),
                    createdAt: dbCocktail.created_at
                };
                
                addCocktailToGrid(cocktail);
            });
        } else {
            console.log('Aucun cocktail personnalisé dans la base de données');
        }
    } catch (error) {
        console.log('Impossible de charger les cocktails:', error.message);
    }
}

// Initialize
updateDisplay();