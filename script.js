// 37個完整的注音符號，用來產生無關的干擾選項
const zhuyinList = [
    'ㄅ', 'ㄆ', 'ㄇ', 'ㄈ', 'ㄉ', 'ㄊ', 'ㄋ', 'ㄌ', 'ㄍ', 'ㄎ', 'ㄏ',
    'ㄐ', 'ㄑ', 'ㄒ', 'ㄓ', 'ㄔ', 'ㄕ', 'ㄖ', 'ㄗ', 'ㄘ', 'ㄙ',
    'ㄚ', 'ㄛ', 'ㄜ', 'ㄝ', 'ㄞ', 'ㄟ', 'ㄠ', 'ㄡ', 'ㄢ', 'ㄣ', 'ㄤ', 'ㄥ', 'ㄦ',
    'ㄧ', 'ㄨ', 'ㄩ'
];

// 【進階設計】中文字拼音與單詞資料庫
const wordDatabase = [
    {
        word: "黃",
        spells: ["ㄏ", "ㄨ", "ㄤ"],
        vocabs: ["黃色的黃", "黃金的黃", "黃花的黃"]
    },
    {
        word: "花",
        spells: ["ㄏ", "ㄨ", "ㄚ"],
        vocabs: ["紅花的花", "花朵的花", "花園的花"]
    },
    {
        word: "小",
        spells: ["ㄒ", "ㄧ", "ㄠ"],
        vocabs: ["小鳥的小", "小手的小", "小狗的小"]
    },
    {
        word: "鳥",
        spells: ["ㄋ", "ㄧ", "ㄠ"],
        vocabs: ["小鳥的鳥", "飛鳥的鳥", "鴕鳥的鳥"]
    },
	
	// 您指定的進階字
    { word: "翊", spells: ["ㄧ", "ˋ", "ㄧ"], vocabs: ["翊翊如生的翊", "幫忙的翊", "展翅的翊"] },
    { word: "晅", spells: ["ㄒ", "ㄨㄢˇ", "ˇ"], vocabs: ["日光溫和的晅", "晅麗的晅", "溫暖的晅"] },
    { word: "世", spells: ["ㄕ", "ˋ", "ˋ"], vocabs: ["世界的世界", "世代的世", "世紀的世"] },
    { word: "昌", spells: ["ㄔ", "ㄤ", "ˉ"], vocabs: ["昌盛的昌", "昌明的昌", "興昌的昌"] },
    { word: "汪", spells: ["ㄨ", "ㄤ", "ˉ"], vocabs: ["汪汪叫的汪", "水汪汪的汪", "大汪的汪"] },
    { word: "蘭", spells: ["ㄌ", "ㄢ", "ˊ"], vocabs: ["蘭花的花", "蘭草的蘭", "美麗的蘭"] },
    { word: "君", spells: ["ㄐ", "ㄨㄣ", "ˉ"], vocabs: ["君子的君", "國君的君", "好君的君"] },
    { word: "大", spells: ["ㄉ", "ㄚ", "ˋ"], vocabs: ["大小的大", "大象的大", "大樹的大"] },
    { word: "中", spells: ["ㄓ", "ㄨㄥ", "ˉ"], vocabs: ["中間的中", "中文的中", "中國的中"] },
    { word: "雲", spells: ["ㄩ", "ㄣ", "ˊ"], vocabs: ["白雲的雲", "雲朵的雲", "烏雲的雲"] },
    { word: "林", spells: ["ㄌ", "ㄧㄣ", "ˊ"], vocabs: ["森林的林", "樹林的林", "林木的林"] },
    { word: "澎", spells: ["ㄆ", "ㄥ", "ˊ"], vocabs: ["澎湖的澎", "澎湃的澎", "澎澎的澎"] },
    { word: "湖", spells: ["ㄏ", "ㄨ", "ˊ"], vocabs: ["湖泊的湖", "澎湖的湖", "湖水跟的湖"] }
	
	
	
	
	
	
];

let currentWordObj = null; // 目前挑戰的字物件
let currentSpellIndex = 0; // 目前在找第幾個注音 (0=聲母, 1=介母, 2=韻母)
let targetChar = '';       // 當下關卡要找的注音符號

let score = 0;
let appearanceInterval;
let speechInterval; 
let isPlaying = false;

// 語音播報功能
function speak(text, callback) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); 
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'zh-TW';
        utterance.rate = 0.7; // 稍微放慢，讓小朋友聽得清楚拼音
        if (callback) {
            utterance.onend = callback;
        }
        window.speechSynthesis.speak(utterance);
    }
}

// 隨機換台詞唸題目
function speakRandomPrompt(char) {
    const prompts = [
        `${char} 躲在哪呢`,
        `幫我找 ${char}`,
        `${char} 到底在哪阿`,
        `${char} 呢`,
        `${char} 快點出來`
    ];
    const randomSentence = prompts[Math.floor(Math.random() * prompts.length)];
    speak(randomSentence);
}

function speakTarget() {
    if (targetChar && isPlaying) {
        speak(`請找出，${targetChar}`);
    }
}

// 開始挑戰遊戲
function startGame() {
    isPlaying = true;
    document.getElementById('start-btn').style.display = 'none';
    document.getElementById('play-sound').style.display = 'inline-block';
    document.getElementById('feedback').innerText = '';
    
    // 隨機挑選一個中文字題型
    currentWordObj = wordDatabase[Math.floor(Math.random() * wordDatabase.length)];
    currentSpellIndex = 0;
    
    document.getElementById('word-display').innerText = currentWordObj.word;
    
    nextSpellRound();
}

// 進入下一個注音關卡 (總共三關)
function nextSpellRound() {
    if (!isPlaying) return;
    
    // 清除舊的定時器與畫面
    clearInterval(appearanceInterval);
    clearInterval(speechInterval);
    const board = document.getElementById('game-board');
    board.innerHTML = '';

    // 更新進度與目標注音
    document.getElementById('progress-display').innerText = `${currentSpellIndex + 1}/3`;
    targetChar = currentWordObj.spells[currentSpellIndex];
    document.getElementById('target-display').innerText = targetChar;
    
    // 引導唸題
    speak(`請找出，${targetChar}`);

    // 每 5.5 秒重複隨機台詞
    speechInterval = setInterval(() => {
        if (isPlaying) {
            speakRandomPrompt(targetChar);
        }
    }, 5550);

    spawnAllCharacters();
}

// 檢查位置是否重疊
function isOverlapping(newX, newY, existingPositions, minDist) {
    for (let pos of existingPositions) {
        const dist = Math.hypot(newX - pos.x, newY - pos.y);
        if (dist < minDist) return true; 
    }
    return false;
}

// 產生這回合的所有昆蟲（1個正確答案 + 4個隨機干擾答案）
function spawnAllCharacters() {
    const board = document.getElementById('game-board');
    board.innerHTML = '';
    if (!isPlaying) return;

    // 挑選 4 個干擾符號
    const distractors = [];
    while (distractors.length < 4) {
        const randomChar = zhuyinList[Math.floor(Math.random() * zhuyinList.length)];
        if (randomChar !== targetChar && !distractors.includes(randomChar)) {
            distractors.push(randomChar);
        }
    }

    const currentRoundChars = [targetChar, ...distractors];
    const placedPositions = [];
    const cardSize = 95;
    const topOffset = 260; // 避開頂部看板的高度

    currentRoundChars.forEach((char) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('data-text', char); // 傳遞給 CSS ::after 畫出黃底紅字圓圈

        const maxX = board.clientWidth - cardSize;
        const maxY = board.clientHeight - cardSize - topOffset;
        const safeMaxX = maxX > 0 ? maxX : 50;
        const safeMaxY = maxY > 0 ? maxY : 50;

        let randomX = 0, randomY = 0, attempts = 0;
        while (attempts < 100) {
            randomX = Math.floor(Math.random() * safeMaxX);
            randomY = Math.floor(Math.random() * safeMaxY) + topOffset;
            if (!isOverlapping(randomX, randomY, placedPositions, 120)) break; 
            attempts++;
        }
        placedPositions.push({ x: randomX, y: randomY });

        card.style.left = `${randomX}px`;
        card.style.top = `${randomY}px`;

        // 點擊判定
        card.onclick = function() {
            if (card.classList.contains('show') && isPlaying) {
                clearInterval(speechInterval);
                clearInterval(appearanceInterval);

                speak(char, () => {
                    if (char === targetChar) {
                        // 答對了！
                        document.getElementById('feedback').innerText = '🎉 找到了！';
                        document.getElementById('feedback').className = 'feedback correct';
                        
                        speak('答對了！', () => {
                            if (currentSpellIndex < 2) {
                                // 還有下一個注音字母，繼續挑戰
                                currentSpellIndex++;
                                nextSpellRound();
                            } else {
                                // 三個注音都找到了！啟動拼音結算大畫面
                                isPlaying = false;
                                showRewardScreen();
                            }
                        });
                    } else {
                        // 答錯了
                        document.getElementById('feedback').innerText = '❌ 不是這個喔！';
                        document.getElementById('feedback').className = 'feedback';
                        
                        speak('答錯囉！', () => {
                            speechInterval = setInterval(() => {
                                if (isPlaying) speakRandomPrompt(targetChar);
                            }, 5550);
                            spawnAllCharacters();
                        });
                    }
                });
            }
        };
        board.appendChild(card);
    });

    // 2.6秒 慢速淡入淡出循環
    let showState = false;
    let blinkCount = 0;
    appearanceInterval = setInterval(() => {
        showState = !showState;
        const cards = document.querySelectorAll('.card');
        cards.forEach(c => showState ? c.classList.add('show') : c.classList.remove('show'));
        
        blinkCount++;
        if (blinkCount >= 6) {
            clearInterval(appearanceInterval);
            spawnAllCharacters(); 
        }
    }, 2600); 
}

// 【新增功能】展現終極拼音與三個單詞畫面
function showRewardScreen() {
    clearInterval(appearanceInterval);
    clearInterval(speechInterval);
    
    // 清空舞台
    document.getElementById('game-board').innerHTML = '';
    
    // 把資料填入彈出視窗
    document.getElementById('spell-1').innerText = currentWordObj.spells[0];
    document.getElementById('spell-2').innerText = currentWordObj.spells[1];
    document.getElementById('spell-3').innerText = currentWordObj.spells[2];
    document.getElementById('final-word').innerText = currentWordObj.word;
    
    const vocabDiv = document.getElementById('vocab-list');
    vocabDiv.innerHTML = currentWordObj.vocabs.map(v => `<div>✨ ${v}</div>`).join('');
    
    // 顯示大視窗
    document.getElementById('reward-modal').style.display = 'flex';
    
    // 播放豪華連鎖語音： ㄏ -> ㄨ -> ㄤ -> 黃！
    const s1 = currentWordObj.spells[0];
    const s2 = currentWordObj.spells[1];
    const s3 = currentWordObj.spells[2];
    const w = currentWordObj.word;
    
    speak(s1, () => {
        speak(s2, () => {
            speak(s3, () => {
                speak(`拼成，${w}！`, () => {
                    // 接著唸三個造詞，中間留點逗號空隙讓小朋友跟著唸
                    const allVocabsText = currentWordObj.vocabs.join('，');
                    speak(allVocabsText);
                });
            });
        });
    });
}

// 關閉結算彈窗，自動換下一個中文字挑戰
function closeRewardAndNext() {
    document.getElementById('reward-modal').style.display = 'none';
    isPlaying = true;
    
    // 從資料庫隨機再挑一個不同的字
    let nextWord = currentWordObj;
    while(nextWord === currentWordObj && wordDatabase.length > 1) {
        nextWord = wordDatabase[Math.floor(Math.random() * wordDatabase.length)];
    }
    currentWordObj = nextWord;
    currentSpellIndex = 0;
    
    document.getElementById('word-display').innerText = currentWordObj.word;
    nextSpellRound();
}