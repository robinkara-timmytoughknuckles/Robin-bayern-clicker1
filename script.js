// Spelarens poäng
let score = 0;

// Poäng som spelaren får per klick
let pointsPerClick = 1;

// Uppgraderingens kostnad
let upgradeCost = 10;

// Hur många gånger uppgraderingen har köpts
let upgradeLevel = 0;

// Bayern Powers kostnad
let upgradeCost2 = 100;

// Hur många gånger Bayern Power har köpts
let upgradeLevel2 = 0;

// Goal Machines kostnad
let upgradeCost3 = 500;

// Hur många gånger Goal Machine har köpts
let upgradeLevel3 = 0;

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

// Hämtar Bayern Powers köpknapp
let buyUpgradeButton2 = document.getElementById("buy-upgrade-2");

// Hämtar Bayern Powers kostnad
let upgradeCostElement2 = document.getElementById("upgrade-cost-2");
// Hämtar texten för uppgraderingens nivå
let upgradeLevelElement2 = document.getElementById("upgrade-level-2");

// Hämtar Goal Machines köpknapp
let buyUpgradeButton3 = document.getElementById("buy-upgrade-3");

// Hämtar Goal Machines kostnad
let upgradeCostElement3 = document.getElementById("upgrade-cost-3");

// Hämtar Goal Machines nivå
let upgradeLevelElement3 = document.getElementById("upgrade-level-3");

// Hämtar meddelandeområdet
let messageArea = document.getElementById("message-area");

// Uppdaterar informationen på hemsidan
function updateDisplay()
{
    scoreElement.textContent = score;
    pointsPerClickElement.textContent = "Points per click: " + pointsPerClick;
    upgradeCostElement.textContent = upgradeCost;
    upgradeCostElement2.textContent = upgradeCost2;
    upgradeCostElement3.textContent = upgradeCost3;
    upgradeLevelElement.textContent = upgradeLevel;
    upgradeLevelElement2.textContent = upgradeLevel2;
    upgradeLevelElement3.textContent = upgradeLevel3;

    if (score >= upgradeCost)
    {
        buyUpgradeButton.classList.remove("disabled");
    }
    else
    {
        buyUpgradeButton.classList.add("disabled");
    }

    if (score >= upgradeCost2)
    {
            buyUpgradeButton2.classList.remove("disabled");
    }

    else
    {
            buyUpgradeButton2.classList.add("disabled");
    }
    if (score >= upgradeCost3)
    {
        buyUpgradeButton3.classList.remove("disabled");
    }

    else
    {
        buyUpgradeButton3.classList.add("disabled");
    }
}
// Funktion som körs när spelaren klickar(ai)
function clickBayern()
{
    // Ökar poängen med poäng per klick (ai)
    score = score + pointsPerClick;

    // Uppdaterar informationen på hemsidan (ai)
    clickButton.classList.remove("click-effect");

    // Tvingar webbläsaren att räkna ut layouten igen för att säkerställa att animationen spelas upp varje gång knappen klickas (ai)
    void clickButton.offsetWidth;

    // Lägger till klassen "click-effect" igen för att starta animationen (ai)
    clickButton.classList.add("click-effect");

    // Uppdaterar informationen på hemsidan (ai)
    updateDisplay();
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


// Funktion som köper Bayern Power
function buyUpgrade2()
{
    if (score >= upgradeCost2)
    {
        score = score - upgradeCost2;
        upgradeLevel2 = upgradeLevel2 + 1;
        pointsPerClick = pointsPerClick + 5;

        upgradeCost2 = Math.floor(upgradeCost2 * 1.5);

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

// Funktion som köper Goal Machine
function buyUpgrade3()
{
    if (score >= upgradeCost3)
    {
        score = score - upgradeCost3;
        upgradeLevel3 = upgradeLevel3 + 1;
        pointsPerClick = pointsPerClick + 10;

        upgradeCost3 = Math.floor(upgradeCost3 * 1.5);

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

buyUpgradeButton2.addEventListener("click", buyUpgrade2);

buyUpgradeButton3.addEventListener("click", buyUpgrade3);
