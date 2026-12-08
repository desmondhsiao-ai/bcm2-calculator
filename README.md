# BCM2 Scientifictional Calculator

A free scientific calculator that works offline, made for students who find maths hard.

Try it: https://desmondhsiao-ai.github.io/bcm2-calculator/

## What it does

- A scientific calculator with a classic key layout: powers, roots, fractions, log, ln, sin / cos / tan and inverses, hyperbolic functions, %, factorial, memory (M+, M−, MR) and variables A–F.
- Every sum is shown at the top as plain text, ready to send by SMS or share — for example `(2*sqrt(3))/3 + 6/(3*sqrt(3))`. No picture, no attachment, just text.
- **EXAM FORMULAS**: 12 school formulas (algebra, geometry, trigonometry, statistics). Each one explains what the letters mean, shows the exact keys to press, and gives a worked example. Press TRY IT to load the example into the calculator, then press = to see the answer.
- - Explore now has 10 tiles: Monty Hall, Halving, Random Race, Mandelbrot Set, Prime Explorer, Riemann Hypothesis, Golden Ratio, Gauss Sum, Pick's Theorem and Shoelace Formula.
- Works offline once opened: it is a small web app (PWA) you can add to your phone's Home Screen. On iPhone: open the link in Safari, tap Share, then Add to Home Screen.
- The same file also lives inside BCM2 Xtra, where the button says "TEXT IT VIA SMS". In this standalone app it says "SHARE" instead, so you can share the text to WhatsApp or any other app.

## Licence

MIT License — Copyright (c) 2026 Desmond Hsiao. See LICENSE. Anyone may use, change and share it, as long as they keep the copyright line.

## How to add a formula

Formulas live in one list, `FORMULAS`, near line 385 of `index.html`. To add one:

1. Copy an existing entry in that list and change the `id`, `group`, `title`, `meaning`, `example` and `steps`.
2. Each step needs the keys to press, the expression, the answer, and the plain-text (SMS) version of the answer.
3. Keep the words simple — this calculator is for people who do not find maths easy.
4. Test it: the checks live in `workspace/xtra-calculator/tests/` — run them and make sure they all pass before sharing your change.

## How to help

Found a wrong answer, a confusing step, or a formula that should be here? Open an issue or send a change with the fix and a test. Small, clear changes are the most welcome.
