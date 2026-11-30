# Make the recorded voices (答案之书)

The page plays `answers/audio/zh/001.mp3 … 300.mp3` (晓晓 Xiaoxiao) and `answers/audio/en/001.mp3 … 300.mp3` (Aria Dragon HD).
If a file is missing it falls back to the phone's own voice, so the page always works.

1. Azure portal → create a **Speech** resource. Region **East US**, pricing tier **Standard S0**
   (Aria Dragon HD may not work on Free F0; all 300 answers cost only a few cents).
2. Speech resource → **Keys and Endpoint** → copy **KEY 1** and the **Location/Region** (e.g. `eastus`).
3. Download this folder, right-click the ZIP → Properties → Unblock, then extract.
4. Double-click `make_voices.bat`, paste the key and region. It makes an `audio` folder with 200 mp3 files.
   The key is not saved anywhere.
5. Put the `audio` folder into `answers/` of this repo (or tell Claude where it is and Claude commits it).

If you change `answers/answers.js`, delete the changed numbers' mp3 files and run the script again
(it only makes files that don't exist yet). Regenerate this script from answers.js if you add answers.
