---
slug: game-balatro
date: 2026.11
tag: games
title: "Balatro: Turning Poker Math into a Compound-Interest Machine"
title_zh: "小丑牌（Balatro）：把扑克算分拆成复利引擎的最近心头好"
---

What has been eating my late-night hours lately is [**Balatro**](https://www.playbalatro.com/)—a deckbuilder that looks like solitaire poker on the surface and feels like debugging an out-of-control multiplier pipeline underneath.

## Why the Loop Hooks Immediately

Classic card roguelikes ask you to survive with a tight deck. Balatro keeps handing you ways to break the math of its own scoring formula (`Chips x Mult`), then asks whether you know where to place your `+Mult` versus `xMult` triggers before the boss blind shuts your favorite trick down.

- **Order is architecture**: Putting flat `+Mult` Jokers to the left of exponential `xMult` Jokers turns an ordinary pair into e-notation numbers; reversing two cards in the tray cuts output by an order of magnitude.
- **Deck sculpting beats greed**: Deleting unwanted ranks with Hanged Man or copying one enchanted steel card often matters more than chasing a rare Joker in the shop.
- **Boss Blinds force redundancy**: A crisp Flush build feels invincible until the suit-debuff blind shows up and asks what your Plan B is.

Whether squeezed in for twenty minutes between builds or pushed through higher stakes, it scratches the exact same itch as tuning a tight inner loop: small rules, absurd emergent ceiling.

---zh---

最近晚上开局频率最高的游戏就是 [**小丑牌（Balatro）**](https://www.playbalatro.com/)——表面看着像单机接龙打扑克，底下其实是在亲手搭一条随时可能数值爆炸的乘法流水线。

## 为什么会让人停不下来

传统卡牌肉鸽重在苟住资源、算清费用；小丑牌干脆把最基础的计分公式「筹码 × 倍率（Chips x Mult）」摆在台面上，允许你用各种小丑卡、塔罗牌和星球卡把规则拧到极致：

- **位置顺序就是架构**：加法倍率放左边、乘法倍率放右边，一对小牌也能滚出天文数字；摆反两张卡的位置，输出直接跌掉一个量级。
- **删牌比贪买更关键**：与其商店里盲目赌稀有小丑，不如稳稳用倒吊人删杂牌、把牌库缩纯，或者死磕一张带钢印红蜡封的核心牌。
- **Boss 盲注专治侥幸**：顺手胡出天胡同花顺时爽感拉满，但一旦撞上禁花色或禁首张复触发的 Boss，就会立刻考验你平时有没有留后手。

二十分钟一局，既有德州算概率的脆爽，又像在重构一段内循环性能——规则极简，上限却高得离谱。
