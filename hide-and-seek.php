<!DOCTYPE html>
<html lang="zh-TW">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>注音拼音躲貓貓 - 進階版</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="game-hud">
    <h1>🦋 注音拼音大挑戰 🦋</h1>
    <div class="score-board">
        <div>目標字：<span id="word-display" style="font-size: 2.5rem; color: #2e7d32; font-weight: bold; vertical-align: middle;">？</span></div>
        <div>找尋符號：<span id="target-display">?</span></div>
        <div>進度：<span id="progress-display">0/3</span></div>
    </div>
    <div id="game-controls">
        <button id="start-btn" onclick="startGame()">開始挑戰</button>
        <div id="play-sound" class="speaker-btn" onclick="speakTarget()" style="display:none;">
            📢 再聽一次題目
        </div>
    </div>
    <div id="feedback" class="feedback"></div>
</div>

<div id="game-board" class="game-board"></div>

<div id="reward-modal" class="reward-modal">
    <div class="reward-content">
        <h2 class="reward-title">🎉 太棒了！拼音成功 🎉</h2>
        <div class="reward-spells">
            <span id="spell-1" class="spell-bubble">ㄏ</span>
            <span id="spell-2" class="spell-bubble">ㄨ</span>
            <span id="spell-3" class="spell-bubble">ㄤ</span>
        </div>
        <div id="final-word" class="final-word-card">黃</div>
        <div id="vocab-list" class="vocab-list">
            </div>
        <button class="next-word-btn" onclick="closeRewardAndNext()">挑戰下一個字 ➔</button>
    </div>
</div>

<script src="script.js"></script>
</body>
</html>