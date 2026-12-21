// ======================================
// 1. OYUN DEĞİŞKENLERİ
// ======================================

const QUESTIONS_PER_MATCH = 10;

let playerCount = 0;
let players = [];
let allPlayers = [];

let currentQuestionIndex = 0;
let currentMatchQuestions = [];
let questionAnswered = false;

let tournamentMatches = [];
let currentMatchIndex = 0;
let matchWinners = [];
let waitingPlayer = null;
let tournamentStage = "";

let isTieBreaker = false;
let lastTieBreakerIndex = -1;


// ======================================
// 2. SORU HAVUZU
// Yeni kelimeleri bu listeye ekleyebilirsin.
// ======================================

const questions = [
    { text: "BAY ÇARDAĞI", answer: "Çay bardağı" },
    { text: "KULAKSIZ KABLOLUK", answer: "Kablosuz kulaklık" },
    { text: "RUHLİYET EHSATI", answer: "Ehliyet ruhsatı" },
    { text: "GÜR GÖKÜLTÜSÜ", answer: "Gök gürültüsü" },
    { text: "KALÇA SAVANOZU", answer: "Salça kavanozu" },
    { text: "KAY ÇAŞIĞI", answer: "Çay kaşığı" },
    { text: "ÖNDER ET", answer: "Et döner" },
    { text: "ÇABAK KEKİRDEĞİ", answer: "Çekirdek kabağı" },
    { text: "BOZ TEZİ", answer: "Toz bezi" },
    { text: "BAKAN OYÜLGEN", answer: "Okan Bayülgen" },
    { text: "BİR KAŞLA İKİ TUŞ", answer: "Bir taşla iki kuş" },
    { text: "PUMANDA KİLİ", answer: "Kumanda pili" },
    { text: "KULAK CANIYLA DİNLEMEK", answer: "Can kulağıyla dinlemek" },
    { text: "MÖZLÜK GENDİLİ", answer: "Gözlük mendili" },
    { text: "LAF UZUNUN KISASI", answer: "Uzun lafın kısası" },
    { text: "BU TERSLİKTE BİR İŞ VAR", answer: "Bu işte bir terslik var" },
    { text: "YOĞLU YAĞIRT", answer: "Yağlı yoğurt" },
    { text: "KATAL ÇAŞIK", answer: "Çatal kaşık" },
    { text: "TEBELİ CARIK BOĞAZI", answer: "Cebelitarık Boğazı" },
    { text: "KİPLİ ÇİMLİK KARTI", answer: "Çipli kimlik" },
    { text: "GÜLSÜM MÜRSES", answer: "Müslüm Gürses" },
    { text: "BAYDIRIM YILDEZİT", answer: "Yıldırım Beyazıt" },
    { text: "TUTFAK MEZGAHI", answer: "Mutfak tezgahı" },
    { text: "DANIŞ SATILMANI", answer: "Satış danışmanı" },
    { text: "KAPANOZ KAVAĞI", answer: "Kavanoz kapağı" },
    { text: "TARÇAF ÇAKIMI", answer: "Çarşaf takımı" },
    { text: "LIŞ KASTİĞİ", answer: "Kış lastiği" },
    { text: "KORBA ÇAŞIĞI", answer: "Çorba kaşığı" },
    { text: "İKİ DEREDE BİR ARADA", answer: "İki arada bir derede" },
    { text: "PUZU KİRZOLA", answer: "Kuzu pirzola" },
    { text: "PAY ÇARDAĞI", answer: "Çay bardağı" },
    { text: "KABAJ BAPAĞI", answer: "Bagaj kapağı" },
    { text: "NE BİÇERSEN ONU EKERSİN", answer: "Ne ekersen onu biçersin" },
    { text: "TABAK KATLISI", answer: "Kabak tatlısı" },
    { text: "KAL BAYMAK", answer: "Bal kaymak" },
    { text: "KENCERE POLU", answer: "Pencere kolu" },
    { text: "KANKA BARTI", answer: "Banka kartı" },
    { text: "FASA KİŞİ", answer: "Kasa fişi" },
    { text: "BAM TUĞDAY", answer: "Tam buğday" },
    { text: "KÖĞ ÇİFTE", answer: "Çiğ köfte" },
    { text: "DERGİ VAİRESİ", answer: "Vergi dairesi" },
    { text: "ORTANYAL", answer: "Oryantal" },
    { text: "BASTİK LASINCI", answer: "Lastik basıncı" },
    { text: "YARNIKARIK", answer: "Karnıyarık" },
    { text: "FİKÇİ TÜRBET", answer: "Tüpçü Fikret" },
    { text: "DANBIL", answer: "Dambıl" },
    { text: "FAİK SAİT ANASIYANIK", answer: "Sait Faik Abasıyanık" },
    { text: "LÜTFÜ ZİVANELİ", answer: "Zülfü Livaneli" },
    { text: "IRAFİK TIŞIĞI", answer: "Trafik Işığı" },
    { text: "KAPLAMA SAKI", answer: "Saklama Kabı" },
    { text: "TÜPNÜK PİKİ", answer: "Piknik Tüpü" },
    { text: "SAÇMA TAK", answer: "Takma Saç" },
    { text: "BİL DAĞI", answer: "Dil Bağı" },
    { text: "BOĞURTMA SORUSU", answer: "Soğutma Borusu" },
];


// ======================================
// 3. EKRANLARI YÖNET
// ======================================

function hideAllScreens() {

    document.getElementById("menu").style.display = "none";
    document.getElementById("nameScreen").style.display = "none";
    document.getElementById("gameScreen").style.display = "none";
    document.getElementById("drawScreen").style.display = "none";

    document.getElementById("finishOverlay").classList.add("hidden");
    document.getElementById("introText").style.display = "none";
}


// ======================================
// 4. OYUNCU SEÇİMİ
// ======================================

function selectPlayers(count) {

    playerCount = count;

    hideAllScreens();

    document.getElementById("nameScreen").style.display = "block";

    const nameInputs = document.getElementById("nameInputs");

    nameInputs.innerHTML = "";

    for (let i = 1; i <= count; i++) {

        nameInputs.innerHTML += `
            <input
                type="text"
                id="player${i}"
                placeholder="Oyuncu ${i} adı"
                maxlength="20"
            >
        `;
    }
}


// ======================================
// 5. OYUNU BAŞLAT
// ======================================

function startGame() {

    players = [];

    for (let i = 1; i <= playerCount; i++) {

        let name = document.getElementById(`player${i}`).value.trim();

        if (!name) {
            name = `Oyuncu ${i}`;
        }

        players.push({
            name: name,
            score: 0
        });
    }

    hideAllScreens();

    prepareTournament();
}


// ======================================
// 6. LİSTEYİ KARIŞTIR
// ======================================

function shufflePlayers(list) {

    const shuffled = [...list];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
        [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


// ======================================
// 7. TURNUVAYI HAZIRLA
// ======================================

function prepareTournament() {

    allPlayers = [...players];

    allPlayers.forEach(player => {
        player.score = 0;
    });

    tournamentMatches = [];
    matchWinners = [];

    currentMatchIndex = 0;
    waitingPlayer = null;

    isTieBreaker = false;
    lastTieBreakerIndex = -1;

    const shuffled = shufflePlayers(allPlayers);

    if (playerCount === 2) {

        tournamentStage = "final";

        tournamentMatches.push({
            type: "final",
            players: shuffled
        });

        startNextMatch();

        return;
    }

    if (playerCount === 3) {

        tournamentStage = "semifinal";

        waitingPlayer = shuffled[2];

        tournamentMatches.push({
            type: "semifinal",
            players: shuffled.slice(0, 2)
        });
    }

    else if (playerCount === 4) {

        tournamentStage = "semifinal";

        tournamentMatches.push({
            type: "semifinal",
            players: shuffled.slice(0, 2)
        });

        tournamentMatches.push({
            type: "semifinal",
            players: shuffled.slice(2, 4)
        });
    }

    showDrawResults();
}


// ======================================
// 8. KURA EKRANI
// ======================================

function showDrawResults() {

    const drawResults = document.getElementById("drawResults");

    drawResults.innerHTML = "";

    tournamentMatches.forEach((match, index) => {

        const box = document.createElement("div");

        box.className = "draw-card";

        const heading = document.createElement("h3");
        heading.textContent = `${index + 1}. YARI FİNAL`;

        const matchArea = document.createElement("div");
        matchArea.className = "draw-match";

        const playerOne = document.createElement("span");
        playerOne.className = "draw-player";
        playerOne.textContent = match.players[0].name;

        const vs = document.createElement("span");
        vs.className = "draw-vs";
        vs.textContent = "VS";

        const playerTwo = document.createElement("span");
        playerTwo.className = "draw-player";
        playerTwo.textContent = match.players[1].name;

        const description = document.createElement("p");
        description.className = "draw-description";
        description.textContent = "Bu iki oyuncu yarı finalde karşılaşıyor.";

        matchArea.appendChild(playerOne);
        matchArea.appendChild(vs);
        matchArea.appendChild(playerTwo);

        box.appendChild(heading);
        box.appendChild(matchArea);
        box.appendChild(description);

        drawResults.appendChild(box);
    });

    if (waitingPlayer) {

        const box = document.createElement("div");

        box.className = "draw-card draw-bye";

        const heading = document.createElement("h3");
        heading.textContent = "FİNALE DOĞRUDAN GEÇEN";

        const name = document.createElement("div");
        name.className = "draw-player";
        name.textContent = waitingPlayer.name;

        const description = document.createElement("p");
        description.className = "draw-description";
        description.textContent = "Bu oyuncu yarı final oynamadan finale yükseldi!";

        box.appendChild(heading);
        box.appendChild(name);
        box.appendChild(description);

        drawResults.appendChild(box);
    }

    document.getElementById("finishOverlay").classList.add("hidden");
    document.getElementById("gameScreen").style.display = "none";
    document.getElementById("drawScreen").style.display = "block";
}


// ======================================
// 9. KURADAN SONRA TURNUVAYI BAŞLAT
// ======================================

function startDrawnTournament() {

    document.getElementById("drawScreen").style.display = "none";

    startNextMatch();
}


// ======================================
// 10. SIRADAKİ MAÇI BAŞLAT
// ======================================

function startNextMatch() {

    const match = tournamentMatches[currentMatchIndex];

    if (!match) return;

    players = match.players;

    players.forEach(player => {
        player.score = 0;
    });

    currentQuestionIndex = 0;
    questionAnswered = false;

    isTieBreaker = false;
    lastTieBreakerIndex = -1;

    // Her maç için 10 farklı soru seç.
    const shuffledQuestions = shufflePlayers(questions);

    currentMatchQuestions = shuffledQuestions.slice(
        0,
        Math.min(QUESTIONS_PER_MATCH, questions.length)
    );

    document.getElementById("drawScreen").style.display = "none";
    document.getElementById("finishOverlay").classList.add("hidden");
    document.getElementById("gameScreen").style.display = "block";

    showQuestion();
}


// ======================================
// 11. SORUYU GÖSTER
// ======================================

function showQuestion() {

    questionAnswered = false;

    const question = currentMatchQuestions[currentQuestionIndex];

    if (!question) return;

    if (isTieBreaker) {

        document.getElementById("questionNumber").textContent =
            "EK SORU - EŞİTLİK BOZMA";

    } else {

        document.getElementById("questionNumber").textContent =
            `SORU ${currentQuestionIndex + 1} / ${currentMatchQuestions.length}`;
    }

    document.getElementById("questionText").textContent =
        question.text;

    document.getElementById("correctAnswer").textContent =
        `Doğru cevap: ${question.answer}`;

    showScores();
}


// ======================================
// 12. PUAN TABLOSU
// ======================================

function showScores() {

    const scoreBoard = document.getElementById("scoreBoard");

    scoreBoard.innerHTML = "";

    players.forEach((player, index) => {

        const card = document.createElement("div");
        card.className = "player-card";

        const name = document.createElement("h3");
        name.textContent = player.name;

        const score = document.createElement("p");
        score.textContent = `${player.score} Puan`;

        const button = document.createElement("button");

        button.textContent = "BİNGOO!";
        button.disabled = questionAnswered;

        button.onclick = () => awardPoint(index);

        card.appendChild(name);
        card.appendChild(score);
        card.appendChild(button);

        scoreBoard.appendChild(card);
    });
}


// ======================================
// 13. PUAN VER
// ======================================

function awardPoint(playerIndex) {

    if (questionAnswered) return;

    questionAnswered = true;

    players[playerIndex].score += 10;

    showScores();

    if (isTieBreaker) {

        finishGame();
        return;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex >= currentMatchQuestions.length) {

        finishGame();

        return;
    }

    setTimeout(showQuestion, 900);
}


// ======================================
// 14. EK SORU - EŞİTLİK BOZMA
// ======================================

function startTieBreaker() {

    isTieBreaker = true;

    let randomIndex;

    do {

        randomIndex = Math.floor(
            Math.random() * currentMatchQuestions.length
        );

    } while (
        currentMatchQuestions.length > 1 &&
        randomIndex === lastTieBreakerIndex
    );

    lastTieBreakerIndex = randomIndex;

    currentQuestionIndex = randomIndex;

    document.getElementById("finishOverlay").classList.add("hidden");

    showQuestion();
}


// ======================================
// 15. MAÇI BİTİR
// ======================================

function finishGame() {

    const highestScore = Math.max(...players.map(p => p.score));

    const winners = players.filter(p => p.score === highestScore);

    if (winners.length > 1) {

        startTieBreaker();

        return;
    }

    const winner = winners[0];

    const currentMatch = tournamentMatches[currentMatchIndex];

    if (!currentMatch) return;

    matchWinners.push(winner);

    if (currentMatch.type === "final") {

        tournamentStage = "champion";

    } else if (currentMatchIndex + 1 < tournamentMatches.length) {

        tournamentStage = "semifinal";

    } else {

        const finalists = [...matchWinners];

        if (waitingPlayer) {
            finalists.push(waitingPlayer);
        }

        tournamentMatches.push({
            type: "final",
            players: finalists
        });

        tournamentStage = "final";
    }

    if (tournamentStage === "champion") {

        document.getElementById("winnerText").textContent =
            `🏆 ${winner.name} TURNUVANIN ŞAMPİYONU!`;

    } else {

        document.getElementById("winnerText").textContent =
            `🏆 ${winner.name} BU MAÇI KAZANDI!`;
    }

    showMatchResults();

    const mainButton = document.querySelector(".finish-buttons button");

    if (tournamentStage === "champion") {

        mainButton.textContent = "Yeni Turnuva";
        mainButton.onclick = startTournamentAgain;

    } else {

        mainButton.textContent = "Sonraki Maça Geç";
        mainButton.onclick = continueTournament;
    }
}


// ======================================
// 16. MAÇ SONUÇLARI
// ======================================

function showMatchResults() {

    const finalScores = document.getElementById("finalScores");

    finalScores.innerHTML = "";

    players.forEach(player => {

        const card = document.createElement("div");
        card.className = "final-score-card";

        const name = document.createElement("h4");
        name.textContent = player.name;

        const score = document.createElement("p");
        score.textContent = `${player.score} Puan`;

        card.appendChild(name);
        card.appendChild(score);

        finalScores.appendChild(card);
    });

    document.getElementById("finishPanel").classList.remove("hidden");
    document.getElementById("settingsPanel").classList.add("hidden");
    document.getElementById("finishOverlay").classList.remove("hidden");
}


// ======================================
// 17. SONRAKİ MAÇ
// ======================================

function continueTournament() {

    currentMatchIndex++;

    startNextMatch();
}


// ======================================
// 18. YENİ TURNUVA
// ======================================

function startTournamentAgain() {

    players = allPlayers.map(player => ({
        name: player.name,
        score: 0
    }));

    hideAllScreens();

    prepareTournament();
}


// ======================================
// 19. ESKİ ROUND BUTONU
// ======================================

function startNewRound() {

    startTournamentAgain();
}


// ======================================
// 20. ANA MENÜ
// ======================================

function backToMenu() {

    hideAllScreens();

    document.getElementById("menu").style.display = "block";
    document.getElementById("introText").style.display = "block";

    players = [];
    allPlayers = [];

    tournamentMatches = [];
    matchWinners = [];

    waitingPlayer = null;

    playerCount = 0;
    currentMatchIndex = 0;
    currentQuestionIndex = 0;
    currentMatchQuestions = [];

    questionAnswered = false;
    isTieBreaker = false;
    lastTieBreakerIndex = -1;

    tournamentStage = "";
}


// ======================================
// 21. AYARLARI AÇ
// ======================================

function openSettings() {

    document.getElementById("finishPanel").classList.add("hidden");
    document.getElementById("settingsPanel").classList.remove("hidden");

    const settingsInputs = document.getElementById("settingsInputs");

    settingsInputs.innerHTML = "";

    players.forEach((player, index) => {

        const input = document.createElement("input");

        input.type = "text";
        input.id = `settingPlayer${index}`;
        input.value = player.name;
        input.maxLength = 20;

        input.placeholder = `Oyuncu ${index + 1} adı`;

        settingsInputs.appendChild(input);
    });
}


// ======================================
// 22. AYARLARI KAYDET
// ======================================

function saveSettings() {

    const newNames = [];

    for (let i = 0; i < players.length; i++) {

        const input = document.getElementById(`settingPlayer${i}`);

        const name = input.value.trim();

        if (!name) {

            alert(`Oyuncu ${i + 1} adını boş bırakamazsın!`);

            return;
        }

        newNames.push(name);
    }

    players.forEach((player, index) => {
        player.name = newNames[index];
    });

    showScores();

    backToFinish();
}


// ======================================
// 23. BİTİŞ EKRANINA GERİ DÖN
// ======================================

function backToFinish() {

    document.getElementById("settingsPanel").classList.add("hidden");
    document.getElementById("finishPanel").classList.remove("hidden");
}
