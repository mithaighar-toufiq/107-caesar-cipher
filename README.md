# #107 Caesar Cipher — Beginner

Encode and decode Caesar-shifted text, then crack it with brute force to see why it is not real security.

## Features
- Encode / Decode toggle, shift slider 0–25 with live alphabet mapping (Plain → Cipher)
- Case is preserved; numbers, spaces and punctuation pass through unchanged
- Brute-force table: all 25 possible decodings of your input, each scored for English-ness (common-letter frequency + common words), best row highlighted
- Frequency hint: most common letter in your text vs English "E", with a suggested shift
- Copy result, use result as new input, clear

## How to run
Double-click `index.html`. Works fully offline via `file://`.

## Tech
Single self-contained HTML file, inline CSS + vanilla JavaScript. No libraries, no CDN.

## Honest limitations
- A Caesar cipher is a toy, not encryption — this page itself cracks it instantly. Never use it for real secrets.
- The English score is a heuristic; very short texts may highlight the wrong shift.
- Only A–Z letters are shifted; other scripts are left unchanged.

Built by MITHAIGHAR TOUFIQ
