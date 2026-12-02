// Spelarens poäng
let score = 0;

// Poäng som spelaren får per klick
let pointsPerClick = 1;

// Uppgraderingens kostnad
let upgradeCost = 10;

// Hur många gånger uppgraderingen har köpts
let upgradeLevel = 0;


// Hämtar poängtexten från HTML
let scoreElement = document.getElementById("score");

// Hämtar texten för poäng per klick
let pointsPerClickElement = document.getElementById("points-per-click");

// Hämtar klickknappen
let clickButton = document.getElementById("click-button");

// Hämtar köpknappen
let buyUpgradeButton = document.getElementById("buy-upgrade");

// Hämtar uppgraderingens kostnad
let upgradeCostElement = document.getElementById("upgrade-cost");

// Hämtar texten för uppgraderingens nivå
let upgradeLevelElement = document.getElementById("upgrade-level");

// Hämtar meddelandeområdet
let messageArea = document.getElementById("message-area");

// Funktion som körs när spelaren klickar
function clickBayern()
{
    score = score + pointsPerClick;

    updateDisplay();

}

// Uppdaterar informationen på hemsidan
function updateDisplay()
{
    scoreElement.textContent = score;
    pointsPerClickElement.textContent = "Points per click: " + pointsPerClick;
    upgradeCostElement.textContent = upgradeCost;
    upgradeLevelElement.textContent = upgradeLevel;

    if (score >= upgradeCost)
    {
        buyUpgradeButton.classList.remove("disabled");
    }
    else
    {
        buyUpgradeButton.classList.add("disabled");
    }
}

// Kopplar klickknappen till funktionen
clickButton.addEventListener("click", clickBayern);

// Uppdaterar spelet direkt när det startar
updateDisplay();

// Funktion som köper uppgraderingen
function buyUpgrade()
{
    if (score >= upgradeCost)
    {
        score = score - upgradeCost;
        upgradeLevel = upgradeLevel + 1;
        pointsPerClick = pointsPerClick + 1;

        upgradeCost = Math.floor(upgradeCost * 1.5);

        messageArea.textContent = "";

        updateDisplay();
    }
    else
    {
        messageArea.textContent = "You can't afford this upgrade!";

        setTimeout(function()
        {
            messageArea.textContent = "";
        }, 2000);
    }
}

// Kopplar köpknappen till uppgraderingsfunktionen
buyUpgradeButton.addEventListener("click", buyUpgrade);