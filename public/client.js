
      "use strict";
      const $ = s => document.querySelector(s);

      /* ============================================================
         HOW TO PLAY CONTENT
         The rules live in this one data block so the exact house
         rules can be dropped in later without touching the game.
         ============================================================ */
      const RULES = [
        { h: "Players and setup", body: [
          "2–6 players, 54 cards (a full deck plus 2 Jokers). Each player gets 4 cards face down in a square, and may peek at their 2 nearest cards once, at the start — then must remember them.",
          "Lowest total score wins. Play is clockwise: the strip at the top of the table lists 1, 2, 3, 4…, every player's name badge shows their position (1st, 2nd, 3rd…), and the players across the top sit left to right in clockwise order from you — the player who plays straight after you is on the far left, and the player who plays just before you is on the far right. The draw pile sits face down in the middle; the discard pile starts EMPTY — the first discarded card starts it.",
          "Memory aid: on, the game labels cards you've seen; off, you remember them yourself. In practice games you choose it; online, the host chooses it for the whole table."
        ]},
        { h: "Who goes first — the wheel", body: [
          "Every game — practice and online — decides the full turn order with a coloured wheel, never a card draw. Every player's name is on the wheel; it spins at random for 1st, that player comes off the wheel, then it spins again for 2nd, and so on until everyone's place is decided. Once you've entered your name and started, you press nothing — just watch the spins (roughly 10–20 seconds in total), then the game begins and play follows that order clockwise."
        ]},
        { h: "Card values", table: [
          ["Red King", "−1 — the best card in the game"], ["Joker", "0"], ["Ace", "1"], ["Number cards", "Their number"],
          ["Jack", "10"], ["Queen", "10"], ["Black King", "10"]
        ]},
        { h: "Turns", body: [
          "On your turn, pick up one card: draw face down from the draw pile, or take the top card of the discard pile. (First turn of a round: no discard yet, so draw.)",
          "Swap it into your hand and your replaced card goes face up on the discard pile — or, for a card drawn from the draw pile only, throw it straight onto the discard pile instead. A card taken FROM the discard pile must be swapped in.",
          "When a picked-up card is swapped into a hand it is highlighted for about a second and a half in the exact slot it landed in, so everyone can track where it went.",
          "If the draw pile runs out, the cards underneath the top discard are shuffled into a new draw pile and play carries on as normal — the top discard stays exactly where it is.",
          "Warning: a discard-pile pick-up is public — everyone sees which card you now hold, and can snap it off you if its rank lands face up later."
        ]},
        { h: "Snapping", body: [
          "At any point in the game — even while another player is waiting to draw a card or use a power — any player can snap a card, their own or an opponent's, onto the face-up middle card if the rank matches. Snapping takes TWO taps: the first tap lifts the card up off the table, still face down and marked as selected; tap the same card again to snap it. Tapping a different card moves the selection. This stops accidental snaps.",
          "Snap your own: you're down to 3 cards. Snap an opponent's: you give that opponent one of your cards as a penalty. A successful snap leaves a comic SNAP! burst on the space the card came from.",
          "Wrong snap: the card is shown to the whole table, goes back to its owner (everyone now knows it), and the snapper takes a penalty card from the draw pile — face down, never to be looked at, but it counts at scoring. A failed snap doesn't lock you out: you can try another snap straight away if you want to.",
          "Once a player has called Cambio they can't snap at all — not their own cards and not anyone else's — they just sit and wait for the round to end.",
          "Six-card limit: if a penalty card takes a player to SEVEN cards, that 7th card lands on top of their six and they're OUT of the round — an OUT! stamp lands across their deck, their name and cards grey out, they take no more turns, can't snap or be snapped, swapped or looked at, and can't win the round. They spectate the rest of the round (or leave the table), then rejoin the next round with four fresh cards. If only one player is left in, the round ends and that player wins it."
        ]},
        { h: "Card powers", body: [
          "Discarding a Jack, Queen or King face up triggers its power. With three or more players, using it is MANDATORY, never optional. In a one-versus-one game (two players), powers are NOT mandatory — you choose. First there's a ~4-second snap window on the card that just landed. The 'Use power' button to the right of the player's cards is live straight away, though (it sits greyed out the rest of the time): the player who discarded the card can press it immediately, which ends the snap window early, and they must press it before they can tap any card to use the power, so taps during the snap window can never be mistaken for the power. If they still haven't pressed it when the snap window ends, the button wobbles and lights up, then presses itself automatically — and the 10-second countdown starts from there. With three or more players that is the only button. In one-versus-one a second button, 'Do not use power', appears with it in the same slot — press it to skip the power entirely and play moves on. A pop-up names them while they use it, e.g. 'Will is using a Queen', so everyone knows who they are waiting for. The 'Call Cambio' button on the left of your cards works the same way: greyed out on everyone else's turn, gold only when it's your turn and you can call it.",
          "Pressing Use power starts a 10-second countdown, shown over the button. Finish using the power within those 10 seconds — if the time runs out, the power goes unused and play moves on. A King gets a fresh 10 seconds for its swap after the look, so there's time for both halves.",
          "The table shows what's happening: a card looked at with a Queen or King gets a gold circle round it and a 'Looked at' tag (only the power's user sees its face), and both cards in a swap are highlighted as they change places."
        ], list: [
          "King (black or red): look at any one card first, THEN swap any two cards — the two cards you swap do not have to include the card you looked at. With three or more players a bot that plays a King always follows its look with a swap; in one-versus-one it may skip the swap, just as its power is optional there.",
          "Queen: look at any one card.",
          "Jack: swap any two cards.",
          "A swap NEVER has to involve your own cards. You can swap any two cards on the table (apart from the Cambio caller's immune cards) — including two other players' cards with each other. For example, at a three-player table you could swap the other two players' cards. Computer players can do the same: a bot that plays a Jack or King may swap your card with another bot's card instead of swapping one of its own."
        ]},
        { h: "Calling Cambio", body: [
          "On your turn, instead of picking up, call Cambio when you think your score is low enough. Your cards become immune — they can't be swapped, looked at or snapped — and a CAMBIO! stamp lands on them.",
          "Every other player gets one more turn, then all cards are revealed and the lowest total wins the round."
        ]},
        { h: "Computer players — difficulty", body: [
          "No computer player ever snaps blind — at every level it only snaps a card it believes it knows matches. The only way a snap fails is a memory slip about position: it knows a matching card is there but taps the card next to it (for example, mixing up which slot a card taken from the discard pile was placed in).",
          "Easy: a gentle game, tuned so a decent player beats it most of the time. Its memory leaks — it forgets cards it has seen, so it rarely knows its whole hand — it snaps slowly, passes up decent discards, and mixes up a card's exact position on about 1 in 5 of its snap attempts.",
          "Moderate: a sterner test, beating a decent player about one round in four. It remembers almost everything with the odd slip, snaps quicker, mixes up a position on only about 1 in 10 snap attempts, takes good discards, and uses powers shrewdly — finishing its own knowledge and stealing low cards it remembers.",
          "Hard: the strongest test, beating a decent player roughly two rounds in five. It NEVER forgets a seen card, never mixes up a card's position, tracks cards as they swap hands, snaps almost instantly, and calls Cambio at 4 or under. It also targets the player with the fewest cards (best placed to win): Queen/King looks learn their cards, Jack/King swaps steal their low cards or dump a worse card on them.",
          "At every level, a computer player holding at least two fewer cards than everyone else may stretch its Cambio call by a point — the same judgement a strong human makes when calling at 4 or 5 with a short hand.",
          "All computer players: never discard a red King (−1, the best card). One exception — if the table already knows a computer holds a red King and a black King lands in the middle, it snaps its own red King on first, before someone else can snap it off and hand it a penalty card."
        ]},
        { h: "Playing with friends online", body: [
          "Host Game gives you a 5-letter code; friends tap Join Game, enter it, and wait in your lobby. You start when ready — empty seats are filled by computer players at your chosen skill level.",
          "The host's device runs the table and sends each player only their own view. Keep the host's game open: if the host leaves, the table closes. If a guest leaves mid-game, a computer player takes their seat."
        ]},
        { h: "Tie-breaker", body: [
          "Tied on lowest score: the player with the MOST cards remaining wins. Still tied: the player who did NOT call Cambio wins. (Both score 2, caller has 2 cards, the other has 3 — the other player wins.)"
        ]}
      
      ];

      function renderRules() {
        const host = $("#rules-content");
        host.innerHTML = "";
        for (const sec of RULES) {
          const div = document.createElement("div");
          div.className = "rules-section";
          const h = document.createElement("h3"); h.textContent = sec.h; div.appendChild(h);
          for (const p of sec.body || []) { const el = document.createElement("p"); el.textContent = p; div.appendChild(el); }
          if (sec.list) {
            const ul = document.createElement("ul");
            for (const item of sec.list) { const li = document.createElement("li"); li.textContent = item; ul.appendChild(li); }
            div.appendChild(ul);
          }
          if (sec.table) {
            const t = document.createElement("table"); t.className = "value-table";
            for (const [a, b] of sec.table) {
              const tr = document.createElement("tr");
              const t1 = document.createElement("td"); t1.textContent = a;
              const t2 = document.createElement("td"); t2.textContent = b;
              tr.appendChild(t1); tr.appendChild(t2); t.appendChild(tr);
            }
            div.appendChild(t);
          }
          host.appendChild(div);
        }
      }

      /* ============================================================
         SETTINGS (kept for this session)
         ============================================================ */
      const settings = { name: "Player", bots: 3, difficulty: "easy", speed: 1, sound: true, memoryAid: false, pack: "classic", felt: "green" };
      /* Hidden pool of 40 bot names — never shown as a list in the
         UI. Every new match / table picks its bots fresh from this
         pool, shuffled, so the same names don't turn up every time. */
      const BOT_NAME_POOL = ["Ada", "Marco", "Priya", "Felix", "Nia", "Tomás", "Sofia", "Liam", "Zara", "Noah", "Ivy", "Omar", "Lena", "Hugo", "Maya", "Ellis", "Rosa", "Kofi", "Ines", "Bram", "Tilly", "Jonas", "Amara", "Dexter", "Freya", "Milo", "Sana", "Otto", "Lila", "Rafael", "Clara", "Yusuf", "Bea", "Casper", "Dina", "Ezra", "Greta", "Hamish", "Juno", "John Pork"];
      function pickBotNames(count, takenNames) {
        const taken = new Set((takenNames || []).map(n => String(n || "").trim().toLowerCase()).filter(Boolean));
        const pool = BOT_NAME_POOL.filter(n => !taken.has(n.toLowerCase()));
        // Fisher–Yates shuffle of a copy, so every table gets a
        // different random set and order, with no repeats at a table.
        for (let i = pool.length - 1; i > 0; i--) {
          let j;
          if (window.crypto && crypto.getRandomValues) {
            const a = new Uint32Array(1);
            const limit = Math.floor(4294967296 / (i + 1)) * (i + 1);
            do { crypto.getRandomValues(a); } while (a[0] >= limit);
            j = a[0] % (i + 1);
          } else {
            j = Math.floor(Math.random() * (i + 1));
          }
          const t = pool[i]; pool[i] = pool[j]; pool[j] = t;
        }
        return pool.slice(0, Math.max(0, count));
      }

      /* ---------- tiny sounds ---------- */
      let audioCtx = null;
      function blip(freq) {
        if (!settings.sound) return;
        try {
          audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
          if (audioCtx.state === "suspended") audioCtx.resume();
          const o = audioCtx.createOscillator(), g = audioCtx.createGain();
          o.frequency.value = freq; o.type = "triangle";
          g.gain.setValueAtTime(0.08, audioCtx.currentTime);
          g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
          o.connect(g); g.connect(audioCtx.destination);
          o.start(); o.stop(audioCtx.currentTime + 0.13);
        } catch (e) { /* sound is optional */ }
      }

      /* ============================================================
         NAVIGATION
         ============================================================ */
      let rulesReturn = "home";
      function show(view) {
        document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
        $("#view-" + view).classList.add("active");
        window.scrollTo(0, 0);
      }
      document.querySelectorAll("[data-back]").forEach(b =>
        b.addEventListener("click", () => show(b.getAttribute("data-back"))));
      $("#btn-rules").addEventListener("click", () => { rulesReturn = "home"; show("rules"); });
      $("#footer-about").addEventListener("click", () => show("about"));
      $("#footer-privacy").addEventListener("click", () => show("privacy"));
      $("#cookie-privacy-link").addEventListener("click", e => { e.preventDefault(); show("privacy"); });
      $("#about-rules").addEventListener("click", () => { rulesReturn = "about"; show("rules"); });
      $("#btn-settings").addEventListener("click", () => show("settings"));
      $("#btn-achievements").addEventListener("click", () => { clearNewAchievements(); show("achievements"); });
      $("#rules-back").addEventListener("click", () => show(rulesReturn));
      $("#game-rules").addEventListener("click", () => { rulesReturn = "game"; show("rules"); });

      /* ---------- name pop-up ----------
         There is no name field in Settings any more. Whenever a
         player starts a practice game, hosts a table (joins their
         own lobby) or joins a game, this pop-up asks for the name
         the table will know them by. Resolves to the trimmed name,
         or null if they cancel. */
      let nameResolve = null;
      function askPlayerName(title, hint) {
        return new Promise(res => {
          nameResolve = res;
          $("#name-title").textContent = title;
          $("#name-hint").textContent = hint || "";
          const inp = $("#name-input");
          inp.value = settings.name || "";
          $("#name-overlay").classList.add("open");
          setTimeout(() => { try { inp.focus(); inp.select(); } catch (e) {} }, 60);
        });
      }
      function closeNamePopup(val) {
        $("#name-overlay").classList.remove("open");
        if (nameResolve) { const r = nameResolve; nameResolve = null; r(val); }
      }
      $("#name-ok").addEventListener("click", () => closeNamePopup($("#name-input").value.trim() || "Player"));
      $("#name-cancel").addEventListener("click", () => closeNamePopup(null));
      $("#name-input").addEventListener("keydown", e => {
        if (e.key === "Enter") { e.preventDefault(); $("#name-ok").click(); }
        if (e.key === "Escape") closeNamePopup(null);
      });

      /* settings form wiring */
      function applyAppearance() {
        document.body.dataset.pack = settings.pack || "classic";
        document.body.dataset.felt = settings.felt || "green";
        document.querySelectorAll("#set-pack, #play-pack, #host-pack").forEach(el => { el.value = settings.pack; });
        document.querySelectorAll("#set-felt, #play-felt, #host-felt").forEach(el => { el.value = settings.felt; });
        syncOptionPreviews();
      }
      /* Live previews for every pack / felt choice: each pack shows a
         sample face card and card back in that design, each felt shows a
         swatch of that colour. There are no drop-downs anywhere — the
         pictures are the chooser, and tapping one sets the hidden
         value holder for that screen; the larger combined preview
         (cards on felt) follows the current choice automatically via
         the body pack/felt variables. */
      const PACK_OPTIONS = [
        { id: "classic", label: "Classic" }, { id: "midnight", label: "Midnight" },
        { id: "vintage", label: "Vintage" }, { id: "berry", label: "Berry" },
        { id: "forest", label: "Forest" }, { id: "sunset", label: "Sunset" },
        { id: "ocean", label: "Ocean" }, { id: "slate", label: "Slate" },
        { id: "imperial", label: "Imperial" }, { id: "citrus", label: "Citrus" }
      ];
      const FELT_OPTIONS = [
        { id: "green", label: "Green" }, { id: "blue", label: "Blue" },
        { id: "burgundy", label: "Burgundy" }, { id: "charcoal", label: "Charcoal" },
        { id: "teal", label: "Teal" }, { id: "plum", label: "Plum" },
        { id: "walnut", label: "Walnut" }, { id: "olive", label: "Olive" },
        { id: "navy", label: "Navy" }, { id: "ochre", label: "Ochre" }
      ];
      function buildOptionPreviews() {
        document.querySelectorAll(".pack-previews").forEach(host => {
          const sel = document.getElementById(host.getAttribute("data-for"));
          if (!sel) return;
          host.innerHTML = "";
          for (const pk of PACK_OPTIONS) {
            const b = document.createElement("button");
            b.type = "button"; b.className = "opt-preview pv-pack"; b.dataset.pack = pk.id;
            b.setAttribute("aria-label", "Preview of the " + pk.label + " card pack — tap to choose it");
            const row = document.createElement("span"); row.className = "mini-row";
            const face = document.createElement("span"); face.className = "mini-card red";
            const corner = document.createElement("span"); corner.className = "mini-corner"; corner.textContent = "A";
            const big = document.createElement("span"); big.className = "mini-big"; big.textContent = "♥";
            face.appendChild(corner); face.appendChild(big);
            const back = document.createElement("span"); back.className = "mini-card mini-back";
            row.appendChild(face); row.appendChild(back);
            const lab = document.createElement("span"); lab.textContent = pk.label;
            b.appendChild(row); b.appendChild(lab);
            b.addEventListener("click", () => { sel.value = pk.id; sel.dispatchEvent(new Event("change")); });
            host.appendChild(b);
          }
        });
        document.querySelectorAll(".felt-previews").forEach(host => {
          const sel = document.getElementById(host.getAttribute("data-for"));
          if (!sel) return;
          host.innerHTML = "";
          for (const fl of FELT_OPTIONS) {
            const b = document.createElement("button");
            b.type = "button"; b.className = "opt-preview pv-felt"; b.dataset.felt = fl.id;
            b.setAttribute("aria-label", "Preview of the " + fl.label + " felt — tap to choose it");
            const sw = document.createElement("span"); sw.className = "felt-swatch";
            const lab = document.createElement("span"); lab.textContent = fl.label;
            b.appendChild(sw); b.appendChild(lab);
            b.addEventListener("click", () => { sel.value = fl.id; sel.dispatchEvent(new Event("change")); });
            host.appendChild(b);
          }
        });
      }
      function syncOptionPreviews() {
        document.querySelectorAll(".pack-previews").forEach(host => {
          const sel = document.getElementById(host.getAttribute("data-for"));
          if (!sel) return;
          host.querySelectorAll(".opt-preview").forEach(b => b.classList.toggle("selected", b.dataset.pack === sel.value));
        });
        document.querySelectorAll(".felt-previews").forEach(host => {
          const sel = document.getElementById(host.getAttribute("data-for"));
          if (!sel) return;
          host.querySelectorAll(".opt-preview").forEach(b => b.classList.toggle("selected", b.dataset.felt === sel.value));
        });
        const pk = PACK_OPTIONS.find(o => o.id === settings.pack);
        const fl = FELT_OPTIONS.find(o => o.id === settings.felt);
        const label = (pk ? pk.label : settings.pack) + " cards on " + (fl ? fl.label.toLowerCase() : settings.felt) + " felt";
        document.querySelectorAll(".ap-current").forEach(el => { el.textContent = label; });
      }
      function syncSettingsForm() {
        $("#set-bots").value = String(settings.bots);
        $("#set-diff").value = settings.difficulty;
        $("#set-speed").value = String(settings.speed);
        $("#play-speed").value = String(settings.speed);
        setToggleValue($("#set-sound"), settings.sound);
        /* The card memory aid is off by default (settings.memoryAid
           starts false) and every entry point — Settings, Practice,
           Host and the host lobby — is initialised from that same
           setting, so they all start Off together. */
        setToggleValue($("#set-memory"), settings.memoryAid);
        setToggleValue($("#play-memory"), settings.memoryAid);
        setToggleValue($("#host-memory"), settings.memoryAid);
        setToggleValue($("#lobby-memory"), settings.memoryAid);
        $("#set-pack").value = settings.pack;
        $("#set-felt").value = settings.felt;
      }
      $("#set-bots").addEventListener("change", e => settings.bots = parseInt(e.target.value, 10));
      $("#set-diff").addEventListener("change", e => settings.difficulty = e.target.value);
      $("#set-speed").addEventListener("change", e => { settings.speed = parseFloat(e.target.value); $("#play-speed").value = String(settings.speed); });
      $("#play-speed").addEventListener("change", e => { settings.speed = parseFloat(e.target.value); $("#set-speed").value = String(settings.speed); });
      $("#set-sound").addEventListener("change", e => settings.sound = e.target.value === "on");
      $("#set-memory").addEventListener("change", e => settings.memoryAid = e.target.value === "on");
      $("#set-pack").addEventListener("change", e => { settings.pack = e.target.value; applyAppearance(); });
      $("#set-felt").addEventListener("change", e => { settings.felt = e.target.value; applyAppearance(); });
      document.querySelectorAll("#play-pack, #host-pack").forEach(el => el.addEventListener("change", e => { settings.pack = e.target.value; applyAppearance(); }));
      document.querySelectorAll("#play-felt, #host-felt").forEach(el => el.addEventListener("change", e => { settings.felt = e.target.value; applyAppearance(); }));
      syncSettingsForm();
      buildOptionPreviews();
      applyAppearance();
      /* Toggle switches for the on/off settings (Sounds, Card
         memory aid): each switch button carries value "on"/"off"
         — the same contract the old drop-downs had — so the
         change listeners above and syncSettingsForm keep working
         unchanged. Tapping flips the value, repaints the switch
         (thumb side, track colour, On/Off word, aria-checked)
         and fires "change" so the setting itself updates. */
      function paintToggle(btn) {
        const on = btn.value === "on";
        btn.setAttribute("aria-checked", on ? "true" : "false");
        const t = btn.querySelector(".ts-text");
        if (t) t.textContent = on ? "On" : "Off";
      }
      /* Set a toggle switch from code (opening a screen, syncing
         Settings): a drop-down showed its new value on its own,
         but a switch button's thumb, colour and On/Off word only
         change when it is repainted, so every programmatic set
         goes through here. Plain drop-downs / hidden inputs just
         get the value, exactly as before. */
      function setToggleValue(el, on) {
        if (!el) return;
        el.value = on ? "on" : "off";
        if (el.classList && el.classList.contains("toggle-switch")) paintToggle(el);
      }
      document.querySelectorAll(".toggle-switch").forEach(btn => {
        btn.addEventListener("click", () => {
          btn.value = btn.value === "on" ? "off" : "on";
          paintToggle(btn);
          btn.dispatchEvent(new Event("change"));
        });
        paintToggle(btn);
      });

      /* ============================================================
         DAILY CAMBIO
         One solo game a day against 3 Moderate computer players.
         Everything about the day is derived deterministically from
         the UK date (Europe/London — the Daily resets at
         midnight UK time, British Summer Time included), so
         every player gets the same deal,
         the same draw-pile order, the same three named bots
         (picked from the 40-name pool by the date, so each day
         is against different named bots), the same bot hands
         and bot decisions, and the same card pack / felt
         colours that day:
           - the game RNG (gameRandom, below) is seeded from the
             date and used for every shuffle and every
             computer-player random choice in the daily game,
             split into separate streams (deck, and one per bot
             for its decisions and one per bot for its snaps) so
             timer order and tap speed can never shift a roll;
             bot snaps in particular are decided the moment a
             card lands (planDailyBotSnaps) and always play out
             before the snap window closes, so pressing Use
             power quickly cannot dodge one;
           - there is NO wheel spin in the Daily: the turn order
             is predefined for the day, derived deterministically
             from the date seed (dailyTurnOrder below), stated on
             the intro screen, and play goes straight from Play
             into dealing and the peek;
           - the card pack and felt are picked from the existing
             ten packs / ten felts by hashing the date;
           - a fun fact is picked for the day from the 500
             facts below — five different facts for every
             ordered two-digit combination 00–99, cycled
             through in a fixed permutation so no fact repeats
             until all 500 have been used (500 days). Each fact
             is either a global fact with a TWO-digit number,
             or a fact from a YEAR
             whose last two digits do the same job (e.g. cards
             worth 8 and 7 for a fact from 1987) — and only the
             player's two KNOWN cards carry it: the BOTTOM two
             cards of their 2x2 hand — the ones they peek at the
             start — are worth the two digits in order
             (bottom-left the first digit, bottom-right the
             second; e.g. 42 deals a card worth 4 bottom-left
             and a card worth 2 bottom-right; 0 is a Joker,
             1 is an Ace, 2–9 that number card, and face cards
             are ignored — they never serve as a known bottom
             card). The
             top two cards are dealt as normal from the same
             seeded 54-card deck, stay unknown, and are never
             described or revealed before or during play, so no
             card is ever duplicated and nothing beyond the two
             known cards is given away.
         Daily #1 is 29 December 2026 (the launch date);
         the number counts up one per UK day from there.
         Once played, the gold Daily button (and the result
         screen) show a live countdown to the next Daily at
         midnight UK time, and the new day rolls over without
         a reload.
         One scored attempt per day: once finished, the Daily
         screen shows the result instead of a fresh game (a clearly
         labelled practice replay is offered and never counts).
         Streak, best score and history are kept on this device
         only (localStorage on the live site) — no account, and
         nothing is sent to a server.
         ============================================================ */
      const DAILY_EPOCH_UTC = Date.UTC(2026, 11, 29); // 29 Dec 2026 = Daily #1
      /* Fun facts for the Daily: FIVE different facts for
         every ordered two-digit combination from 00 to 99 —
         500 facts in all, grouped below by combination in
         DAILY_FACT_TABLE (five entries under each key, and
         no fact text repeated anywhere). The two digits are
         the values of the player's two KNOWN (bottom) cards,
         in order, with this mapping and no other:
           0 = a Joker (worth 0), 1 = an Ace (worth 1),
           2–9 = that number card.
         Face cards are ignored for the fact digits: a Jack,
         Queen or King (all worth 10, as is a 10 card) never
         serves as a known bottom card in the Daily — the deal
         below picks the bottom two by rank (JOKER / A / 2–9)
         so a face card cannot slip in by value. Every
         combination is dealable from one 54-card deck,
         including 00 (the deck's exactly two Jokers) and
         repeated digits such as 11 (two of the four Aces).
         Each entry is [year, fact] for a year fact — the
         full year stated on the intro screen, the bottom
         two known cards worth its LAST TWO digits (8 and 7
         for 1987; 0 and 4, Joker then 4, for 2004) — or
         [null, fact] for a global fact tied to the two-digit
         number itself. The mix runs across any topic —
         history, science, animals, sport, food, inventions,
         geography, the human body, the arts — favouring
         surprising, niche facts over obvious textbook ones,
         but every fact accurate and verifiable, no urban
         myths, and no near-duplicates within a combination. */
      const DAILY_FACT_TABLE = {
        "00": [
          [2000, "In 2000, the first crew arrived to live aboard the International Space Station."],
          [1900, "In 1900, the Paris Métro opened for the World's Fair and Olympic Games."],
          [1800, "In 1800, Alessandro Volta invented the electric battery, the voltaic pile."],
          [1700, "In 1700, the Great Northern War began in northern Europe."],
          [1600, "In 1600, the Battle of Sekigahara decided who would rule Japan."]
        ],
        "01": [
          [2001, "In 2001, Wikipedia was launched."],
          [1901, "In 1901, Marconi received the first transatlantic radio signal, in Newfoundland."],
          [1801, "In 1801, Ceres — the first asteroid found, now classed a dwarf planet — was discovered."],
          [1701, "In 1701, Yale University was founded in Connecticut as the Collegiate School."],
          [1601, "In 1601, the English East India Company's first voyage set sail for Asia."]
        ],
        "02": [
          [1902, "In 1902, Willis Carrier designed the first modern air-conditioning system."],
          [2002, "In 2002, euro notes and coins entered circulation across 12 European countries."],
          [1802, "In 1802, Britain and France signed the Peace of Amiens, briefly ending their war."],
          [1702, "In 1702, the Daily Courant became England's first daily newspaper."],
          [1602, "In 1602, the Dutch East India Company was founded."]
        ],
        "03": [
          [1903, "In 1903, the Wright brothers made the first powered aeroplane flight."],
          [2003, "In 2003, the Human Genome Project was declared complete."],
          [1803, "In 1803, the United States bought the Louisiana Territory from France, doubling its size."],
          [1703, "In 1703, Peter the Great founded the city of St Petersburg."],
          [1603, "In 1603, Queen Elizabeth I died and James VI of Scotland also became James I of England."]
        ],
        "04": [
          [2004, "In 2004, SpaceShipOne made the first privately funded human spaceflight."],
          [1904, "In 1904, New York City's first underground railway line opened."],
          [1804, "In 1804, Napoleon Bonaparte was crowned Emperor of the French."],
          [1704, "In 1704, the Duke of Marlborough won the Battle of Blenheim."],
          [1604, "In 1604, astronomers watched a new supernova blaze in the constellation Ophiuchus."]
        ],
        "05": [
          [1905, "In 1905, Albert Einstein published his theory of special relativity."],
          [2005, "In 2005, YouTube was founded."],
          [1805, "In 1805, Nelson's fleet defeated the French and Spanish at Trafalgar, where Nelson was killed."],
          [1705, "In 1705, Edmond Halley predicted that the comet now bearing his name would return in 1758."],
          [1605, "In 1605, the Gunpowder Plot to blow up Parliament was foiled in London."]
        ],
        "06": [
          [1906, "In 1906, SOS was adopted as the international distress signal."],
          [2006, "In 2006, Pluto was reclassified from a planet to a dwarf planet."],
          [1806, "In 1806, the Holy Roman Empire was dissolved after nearly a thousand years."],
          [1706, "In 1706, Benjamin Franklin was born in Boston."],
          [1606, "In 1606, the Dutch ship Duyfken made the first recorded European landing in Australia."]
        ],
        "07": [
          [2007, "In 2007, the first Kindle e-reader was released."],
          [1907, "In 1907, Picasso painted Les Demoiselles d'Avignon, a landmark on the road to Cubism."],
          [1807, "In 1807, the British Parliament passed the act abolishing the slave trade in the British Empire."],
          [1707, "In 1707, the Acts of Union united England and Scotland as Great Britain."],
          [1607, "In 1607, Jamestown was founded, the first permanent English settlement in North America."]
        ],
        "08": [
          [1908, "In 1908, the Tunguska explosion flattened a vast area of Siberian forest."],
          [2008, "In 2008, the Large Hadron Collider at CERN was switched on for the first time."],
          [1808, "In 1808, Beethoven's Fifth Symphony was first performed in Vienna."],
          [1708, "In 1708, the Duke of Marlborough and Prince Eugene won the Battle of Oudenarde."],
          [1608, "In 1608, Samuel de Champlain founded the city of Quebec."]
        ],
        "09": [
          [1909, "In 1909, Louis Blériot made the first aeroplane flight across the English Channel."],
          [2009, "In 2009, the Bitcoin network launched with its first block of transactions."],
          [1809, "In 1809, Charles Darwin and Abraham Lincoln were born on the very same day."],
          [1709, "In 1709, Peter the Great of Russia defeated Charles XII of Sweden at Poltava."],
          [1609, "In 1609, Johannes Kepler published his first two laws of planetary motion."]
        ],
        "10": [
          [null, "A squid has 10 appendages — eight arms and two tentacles."],
          [1910, "In 1910, Halley's Comet swept past Earth, sparking fears as the planet crossed its tail."],
          [1810, "In 1810, Munich held the first Oktoberfest, to celebrate a royal wedding."],
          [1710, "In 1710, the Statute of Anne — the world's first copyright law — came into force in Britain."],
          [2010, "In 2010, the Burj Khalifa opened in Dubai as the world's tallest building."]
        ],
        "11": [
          [null, "M-theory, a proposed theory of everything, has 11 dimensions."],
          [1911, "In 1911, Roald Amundsen's team became the first to reach the South Pole."],
          [1811, "In 1811, Luddite workers began smashing textile machines in Nottinghamshire."],
          [1711, "In 1711, the philosopher David Hume was born in Edinburgh."],
          [2011, "In 2011, an earthquake and tsunami caused the Fukushima nuclear disaster in Japan."]
        ],
        "12": [
          [null, "The human body has 12 pairs of cranial nerves."],
          [1912, "In 1912, the Titanic sank on its maiden voyage after striking an iceberg."],
          [1812, "In 1812, Napoleon invaded Russia with a vast army that winter destroyed."],
          [1712, "In 1712, Thomas Newcomen's first practical steam engine was installed to pump water from a mine."],
          [2012, "In 2012, scientists at CERN announced the discovery of the Higgs boson."]
        ],
        "13": [
          [null, "The Ethiopian calendar has 13 months."],
          [1913, "In 1913, the first crossword puzzle was published, in the New York World."],
          [1813, "In 1813, Jane Austen's Pride and Prejudice was published anonymously."],
          [1713, "In 1713, the Treaty of Utrecht ended the War of the Spanish Succession."],
          [2013, "In 2013, a meteor exploded over Chelyabinsk in Russia, shattering windows across the city."]
        ],
        "14": [
          [null, "A sonnet has 14 lines."],
          [1914, "In 1914, the First World War began."],
          [1814, "In 1814, Napoleon abdicated for the first time and was exiled to Elba."],
          [1714, "In 1714, Daniel Fahrenheit invented the mercury thermometer."],
          [2014, "In 2014, the Philae lander made the first landing on the nucleus of a comet."]
        ],
        "15": [
          [null, "A rugby union team has 15 players on the field."],
          [1915, "In 1915, a German U-boat sank the ocean liner Lusitania off Ireland."],
          [1815, "In 1815, Napoleon was finally defeated at the Battle of Waterloo."],
          [1715, "In 1715, Louis XIV of France died after a reign of 72 years."],
          [2015, "In 2015, NASA's New Horizons spacecraft flew past Pluto, the first to visit it."]
        ],
        "16": [
          [null, "An ear of corn typically has 16 rows of kernels."],
          [1916, "In 1916, the Battle of the Somme began on the Western Front."],
          [1816, "In 1816, the Year Without a Summer followed the eruption of Mount Tambora."],
          [1716, "In 1716, the poet Thomas Gray — author of the famous Elegy — was born in London."],
          [2016, "In 2016, scientists announced the first detection of gravitational waves."]
        ],
        "17": [
          [null, "Some periodical cicadas emerge from underground only every 17 years."],
          [1917, "In 1917, revolution in Russia overthrew the Tsar and brought the Bolsheviks to power."],
          [1817, "In 1817, Jane Austen died in Winchester, aged 41."],
          [1717, "In 1717, Handel's Water Music was performed on a barge on the Thames for King George I."],
          [2017, "In 2017, astronomers discovered 'Oumuamua, the first known object to visit from interstellar space."]
        ],
        "18": [
          [null, "A giraffe's tongue can be about 18 inches long."],
          [1918, "In 1918, the Armistice of 11 November ended the fighting of the First World War."],
          [1818, "In 1818, Mary Shelley's Frankenstein was published anonymously."],
          [1718, "In 1718, French settlers founded the city of New Orleans."],
          [2018, "In 2018, a youth football team was rescued from a flooded cave in Thailand."]
        ],
        "19": [
          [null, "A standard Go board has 19 lines in each direction."],
          [1919, "In 1919, Alcock and Brown made the first non-stop aeroplane flight across the Atlantic."],
          [1819, "In 1819, cavalry charged a reform meeting in Manchester in the Peterloo Massacre."],
          [1719, "In 1719, Daniel Defoe's Robinson Crusoe was published."],
          [2019, "In 2019, the first image of a black hole was released."]
        ],
        "20": [
          [null, "A child typically has 20 baby teeth."],
          [1920, "In 1920, the 19th Amendment gave women the vote across the United States."],
          [1820, "In 1820, a Russian expedition sighted the continent of Antarctica."],
          [1720, "In 1720, the South Sea Bubble burst, ruining thousands of British investors."],
          [2020, "In 2020, the World Health Organization declared COVID-19 a pandemic."]
        ],
        "21": [
          [null, "A chicken egg typically takes about 21 days to hatch."],
          [1921, "In 1921, insulin was first isolated by researchers in Toronto."],
          [1821, "In 1821, Napoleon died in exile on the island of St Helena."],
          [1721, "In 1721, Bach presented his Brandenburg Concertos to the Margrave of Brandenburg."],
          [2021, "In 2021, NASA's Perseverance rover landed on Mars."]
        ],
        "22": [
          [null, "A human skull is typically made up of 22 bones."],
          [1922, "In 1922, Howard Carter discovered the tomb of Tutankhamun in Egypt."],
          [1822, "In 1822, Champollion announced he had deciphered Egyptian hieroglyphs using the Rosetta Stone."],
          [1722, "In 1722, a Dutch explorer became the first European to reach Easter Island, on Easter Sunday."],
          [2022, "In 2022, the James Webb Space Telescope released its first images."]
        ],
        "23": [
          [null, "Humans typically have 23 pairs of chromosomes."],
          [1923, "In 1923, the Great Kantō earthquake devastated Tokyo and Yokohama."],
          [1823, "In 1823, the Monroe Doctrine declared the Americas closed to new European colonisation."],
          [1723, "In 1723, the economist Adam Smith was born in Scotland."],
          [2023, "In 2023, India's Chandrayaan-3 made the first landing near the Moon's south pole."]
        ],
        "24": [
          [null, "Most adult humans have 24 ribs."],
          [1924, "In 1924, the first Winter Olympics were held at Chamonix in France."],
          [1824, "In 1824, Beethoven's Ninth Symphony was first performed in Vienna."],
          [1724, "In 1724, Bach's St John Passion was first performed in Leipzig."],
          [2024, "In 2024, Paris hosted the Summer Olympics for the third time, a century after the second."]
        ],
        "25": [
          [null, "The outer bull on a standard dartboard scores 25 points."],
          [1925, "In 1925, F. Scott Fitzgerald's The Great Gatsby was published."],
          [1825, "In 1825, the Stockton and Darlington Railway opened as the first public steam railway."],
          [1725, "In 1725, Vivaldi's Four Seasons concertos were published."],
          [1625, "In 1625, Charles I became king of England, Scotland and Ireland."]
        ],
        "26": [
          [null, "A typical adult human foot has 26 bones."],
          [1926, "In 1926, Robert Goddard launched the first liquid-fuelled rocket."],
          [1826, "In 1826, Nicéphore Niépce made the earliest surviving photograph."],
          [1726, "In 1726, Jonathan Swift's Gulliver's Travels was published."],
          [1626, "In 1626, Dutch settlers bought Manhattan island from its Native American inhabitants."]
        ],
        "27": [
          [null, "The Moon takes about 27 days to orbit the Earth once, measured against the stars."],
          [1927, "In 1927, Charles Lindbergh made the first solo non-stop flight across the Atlantic."],
          [1827, "In 1827, Beethoven died in Vienna."],
          [1727, "In 1727, Isaac Newton died in London."],
          [1627, "In 1627, Kepler published his Rudolphine Tables of planetary positions."]
        ],
        "28": [
          [null, "A double-six set of dominoes has 28 dominoes."],
          [1928, "In 1928, Alexander Fleming discovered penicillin growing on a mouldy dish."],
          [1828, "In 1828, the novelist Leo Tolstoy was born in Russia."],
          [1728, "In 1728, the explorer James Cook was born in Yorkshire."],
          [1628, "In 1628, William Harvey published his discovery of the circulation of the blood."]
        ],
        "29": [
          [null, "Saturn takes about 29 Earth years to orbit the Sun once."],
          [1929, "In 1929, the Wall Street Crash began the Great Depression."],
          [1829, "In 1829, Robert Peel founded London's Metropolitan Police."],
          [1729, "In 1729, the city of Baltimore was founded in Maryland."],
          [1629, "In 1629, the Dutch astronomer Christiaan Huygens was born in The Hague."]
        ],
        "30": [
          [1930, "In 1930, Pluto was discovered."],
          [null, "A tennis score of 30 is the second point a player can win in a game."],
          [1830, "In 1830, the Liverpool and Manchester Railway opened as the first intercity steam railway."],
          [1730, "In 1730, the astronomer Charles Messier was born in France."],
          [1630, "In 1630, Puritan settlers founded the city of Boston."]
        ],
        "31": [
          [null, "Humans typically have 31 pairs of spinal nerves."],
          [1931, "In 1931, the Empire State Building opened in New York."],
          [1831, "In 1831, Charles Darwin sailed from England aboard HMS Beagle."],
          [1731, "In 1731, the scientist Henry Cavendish was born in Nice."],
          [1631, "In 1631, Mount Vesuvius erupted, devastating towns around Naples."]
        ],
        "32": [
          [null, "A cat has 32 muscles in each ear."],
          [1932, "In 1932, James Chadwick discovered the neutron."],
          [1832, "In 1832, the Reform Act redrew Britain's electoral map and widened the vote."],
          [1732, "In 1732, George Washington was born in Virginia."],
          [1632, "In 1632, construction began on the Taj Mahal in India."]
        ],
        "33": [
          [null, "A human spine typically has 33 vertebrae, counting the fused bones of the sacrum and coccyx."],
          [1933, "In 1933, Adolf Hitler became Chancellor of Germany."],
          [1833, "In 1833, Parliament passed the act abolishing slavery across most of the British Empire."],
          [1733, "In 1733, John Kay patented the flying shuttle, speeding up weaving."],
          [1633, "In 1633, Galileo was tried by the Inquisition and forced to recant his support for heliocentrism."]
        ],
        "34": [
          [1934, "In 1934, Donald Duck first appeared on screen, in The Wise Little Hen."],
          [1834, "In 1834, fire gutted the Palace of Westminster in London."],
          [1734, "In 1734, Bach's Christmas Oratorio was first performed in Leipzig."],
          [null, "Selenium is element 34, and its electrical conductivity changes when light falls on it."],
          [1634, "In 1634, the city of Trois-Rivières was founded in what is now Quebec."]
        ],
        "35": [
          [1935, "In 1935, the first Penguin paperback books were published, priced at sixpence each."],
          [1835, "In 1835, Halley's Comet returned to the inner solar system."],
          [1735, "In 1735, Carl Linnaeus published Systema Naturae, his classification of living things."],
          [null, "35mm became the standard film gauge for cinema for most of the 20th century."],
          [1635, "In 1635, Boston Latin School was founded — the oldest public school in the United States."]
        ],
        "36": [
          [null, "A standard piano has 36 black keys."],
          [1936, "In 1936, the BBC began the world's first regular television service."],
          [1836, "In 1836, the Battle of the Alamo was fought in Texas."],
          [1736, "In 1736, the engineer James Watt was born in Scotland."],
          [1636, "In 1636, Harvard College was founded in Massachusetts."]
        ],
        "37": [
          [null, "A European roulette wheel has 37 pockets, numbered 0 to 36."],
          [1937, "In 1937, the airship Hindenburg burst into flames landing in New Jersey."],
          [1837, "In 1837, Queen Victoria came to the British throne."],
          [1737, "In 1737, the violin maker Antonio Stradivari died in Cremona."],
          [1637, "In 1637, Descartes published his Discourse on the Method, with its famous 'I think, therefore I am'."]
        ],
        "38": [
          [1938, "In 1938, a living coelacanth was found off South Africa — a fish from a group thought to have died out with the dinosaurs."],
          [1838, "In 1838, Charles Dickens's Oliver Twist was published in book form."],
          [1738, "In 1738, John Wesley had the Aldersgate conversion experience that shaped Methodism."],
          [null, "Korea is divided roughly along the 38th parallel of latitude."],
          [1638, "In 1638, Galileo published his Discourses on the strength of materials and motion."]
        ],
        "39": [
          [1939, "In 1939, Batman first appeared in Detective Comics."],
          [1839, "In 1839, the First Opium War began between Britain and China."],
          [1739, "In 1739, Britain and Spain went to war in the War of Jenkins' Ear."],
          [null, "The Protestant Old Testament contains 39 books."],
          [1639, "In 1639, the first printing press in British North America was set up at Cambridge, Massachusetts."]
        ],
        "40": [
          [null, "A Monopoly board has 40 spaces."],
          [1940, "In 1940, the RAF defeated the Luftwaffe in the Battle of Britain."],
          [1840, "In 1840, the Penny Black became the world's first adhesive postage stamp."],
          [1740, "In 1740, Frederick the Great became king of Prussia."],
          [1640, "In 1640, the Bay Psalm Book became the first book printed in British North America."]
        ],
        "41": [
          [null, "Mozart's final symphony is his 41st, nicknamed the Jupiter."],
          [1941, "In 1941, Japan attacked Pearl Harbor, bringing the United States into the Second World War."],
          [1841, "In 1841, Punch magazine was founded in London."],
          [1741, "In 1741, Handel composed his Messiah in about 24 days."],
          [1641, "In 1641, Descartes published his Meditations on First Philosophy."]
        ],
        "42": [
          [null, "An adult dog typically has 42 teeth."],
          [null, "A marathon is about 42 kilometres long."],
          [1942, "In 1942, scientists in Chicago achieved the first self-sustaining nuclear chain reaction."],
          [1842, "In 1842, the Treaty of Nanking ended the First Opium War and ceded Hong Kong to Britain."],
          [1742, "In 1742, Handel's Messiah was first performed, in Dublin."]
        ],
        "43": [
          [1943, "In 1943, the Slinky was invented, after engineer Richard James watched a spring walk itself down a shelf."],
          [1843, "In 1843, Charles Dickens's A Christmas Carol was published."],
          [1743, "In 1743, Thomas Jefferson was born in Virginia."],
          [null, "Technetium, element 43, was the first element to be produced artificially."],
          [1543, "In 1543, Copernicus published his theory that the Earth orbits the Sun."]
        ],
        "44": [
          [null, "Rabbits typically have 44 chromosomes."],
          [1944, "In 1944, Allied forces landed in Normandy on D-Day."],
          [1844, "In 1844, Samuel Morse sent the first telegraph message between Washington and Baltimore."],
          [1744, "In 1744, the earliest known rules of golf were written down in Edinburgh."],
          [1644, "In 1644, China's Ming dynasty fell as Beijing was captured."]
        ],
        "45": [
          [1945, "In 1945, the first patent for a microwave oven was filed."],
          [1845, "In 1845, potato blight arrived in Ireland, beginning the Great Famine."],
          [1745, "In 1745, the Leyden jar — the first electrical capacitor — was invented."],
          [null, "Vinyl singles traditionally play at 45 revolutions per minute."],
          [null, "A sapphire wedding anniversary marks 45 years of marriage."]
        ],
        "46": [
          [1946, "In 1946, the bikini was first introduced in Paris."],
          [1846, "In 1846, Neptune was discovered, found by following mathematical predictions."],
          [1746, "In 1746, the Battle of Culloden ended the Jacobite rising in Scotland."],
          [null, "Humans typically have 46 chromosomes in each cell."],
          [1646, "In 1646, the philosopher and mathematician Gottfried Wilhelm Leibniz was born in Leipzig."]
        ],
        "47": [
          [null, "Japan's Forty-seven Ronin are famed for avenging their master in the early 1700s."],
          [1947, "In 1947, British India was partitioned into the independent states of India and Pakistan."],
          [1847, "In 1847, Charlotte Brontë's Jane Eyre was published under the pseudonym Currer Bell."],
          [1747, "In 1747, naval surgeon James Lind ran an early clinical trial showing citrus fruit cured scurvy."],
          [1647, "In 1647, the naturalist and artist Maria Sibylla Merian was born in Frankfurt."]
        ],
        "48": [
          [1948, "In 1948, the first Polaroid instant camera went on sale."],
          [1848, "In 1848, Marx and Engels published The Communist Manifesto."],
          [1748, "In 1748, systematic excavations began at the buried Roman city of Pompeii."],
          [null, "The 48 contiguous states of the USA are often called the Lower 48."],
          [1648, "In 1648, the Peace of Westphalia ended the Thirty Years' War in Europe."]
        ],
        "49": [
          [1949, "In 1949, Lego's first plastic building bricks, called Automatic Binding Bricks, went on sale."],
          [1849, "In 1849, the 'forty-niners' rushed to California in search of gold."],
          [1749, "In 1749, Edward Jenner, pioneer of vaccination, was born in Gloucestershire."],
          [1649, "In 1649, King Charles I was executed in London."],
          [null, "Indium is element 49, and its compounds are used in touchscreen coatings."]
        ],
        "50": [
          [1950, "In 1950, the Diners Club card — the first general-purpose charge card — was introduced."],
          [1850, "In 1850, California became a state of the United States."],
          [1750, "In 1750, Johann Sebastian Bach died in Leipzig."],
          [null, "The United States has 50 states."],
          [1650, "In 1650, the philosopher René Descartes died in Stockholm."]
        ],
        "51": [
          [1951, "In 1951, the UNIVAC I computer was delivered to the US Census Bureau."],
          [1851, "In 1851, the Great Exhibition opened in London's Crystal Palace."],
          [1751, "In 1751, the first volume of Diderot's Encyclopédie was published in Paris."],
          [1651, "In 1651, Thomas Hobbes published Leviathan, his great work of political philosophy."],
          [null, "Area 51 is a secretive United States Air Force facility in the Nevada desert."]
        ],
        "52": [
          [null, "A whale nicknamed the 52-hertz whale calls at about 52 hertz — higher than other blue or fin whales."],
          [1952, "In 1952, Elizabeth II became queen on the death of her father, George VI."],
          [1852, "In 1852, Harriet Beecher Stowe's Uncle Tom's Cabin was published in book form."],
          [1752, "In 1752, Britain skipped 11 days when it adopted the Gregorian calendar."],
          [1652, "In 1652, Dutch settlers founded a refreshment station at the Cape of Good Hope, growing into Cape Town."]
        ],
        "53": [
          [1953, "In 1953, Edmund Hillary and Tenzing Norgay made the first ascent of Mount Everest."],
          [1853, "In 1853, the Crimean War began."],
          [1753, "In 1753, the British Museum was founded by Act of Parliament."],
          [null, "Iodine is element 53, and the thyroid gland needs it to make its hormones."],
          [1653, "In 1653, Oliver Cromwell became Lord Protector of England, Scotland and Ireland."]
        ],
        "54": [
          [null, "A Cambio deck has 54 cards — a full deck plus 2 Jokers."],
          [1954, "In 1954, Roger Bannister ran the first sub-four-minute mile."],
          [1854, "In 1854, the Charge of the Light Brigade took place at the Battle of Balaclava."],
          [1754, "In 1754, fighting began in North America in what became the French and Indian War."],
          [1654, "In 1654, Otto von Guericke demonstrated the power of a vacuum with his Magdeburg hemispheres."]
        ],
        "55": [
          [1955, "In 1955, Disneyland opened in California."],
          [1855, "In 1855, Henry Bessemer patented his process for making steel cheaply."],
          [1755, "In 1755, an earthquake, tsunami and fires destroyed much of Lisbon."],
          [1655, "In 1655, Christiaan Huygens discovered Titan, Saturn's largest moon."],
          [null, "An emerald wedding anniversary marks 55 years of marriage."]
        ],
        "56": [
          [1956, "In 1956, the Eurovision Song Contest was held for the first time, in Switzerland."],
          [1856, "In 1856, the first recognised Neanderthal fossil was found in Germany's Neander Valley."],
          [1756, "In 1756, Wolfgang Amadeus Mozart was born in Salzburg."],
          [1656, "In 1656, Christiaan Huygens invented the pendulum clock."],
          [null, "Barium is element 56, and its compounds colour fireworks green."]
        ],
        "57": [
          [1957, "In 1957, Sputnik 1 became the first artificial satellite to orbit the Earth."],
          [1857, "In 1857, Sheffield FC was founded — recognised as the world's oldest football club."],
          [1757, "In 1757, the East India Company defeated the ruler of Bengal at the Battle of Plassey."],
          [null, "Heinz famously advertised 57 varieties, a slogan its founder chose because he liked the number."],
          [1657, "In 1657, Oliver Cromwell refused Parliament's offer of the crown."]
        ],
        "58": [
          [1958, "In 1958, NASA was established."],
          [1858, "In 1858, Darwin's and Wallace's papers on evolution by natural selection were presented in London."],
          [1758, "In 1758, Halley's Comet returned as predicted, first spotted on Christmas night."],
          [null, "Cerium is element 58 and the most abundant of the rare-earth elements."],
          [1658, "In 1658, Aurangzeb seized the Mughal throne in India."]
        ],
        "59": [
          [1959, "In 1959, the Barbie doll first went on sale."],
          [1859, "In 1859, Charles Darwin published On the Origin of Species."],
          [1759, "In 1759, British forces captured Quebec after the Battle of the Plains of Abraham."],
          [1659, "In 1659, Christiaan Huygens published his explanation of Saturn's rings."],
          [null, "Praseodymium is element 59, used in strong magnets and aircraft alloys."]
        ],
        "60": [
          [null, "A cheetah can reach about 60 miles per hour in a short burst."],
          [1960, "In 1960, Theodore Maiman operated the first laser."],
          [1860, "In 1860, Abraham Lincoln was elected President of the United States."],
          [1760, "In 1760, George III became king of Great Britain and Ireland."],
          [1660, "In 1660, the Royal Society was founded in London."]
        ],
        "61": [
          [1961, "In 1961, Ham the chimpanzee became the first great ape in space."],
          [1861, "In 1861, the American Civil War began with the attack on Fort Sumter."],
          [1761, "In 1761, astronomers around the world observed a transit of Venus to measure the solar system."],
          [1661, "In 1661, Robert Boyle published The Sceptical Chymist, a landmark of modern chemistry."],
          [null, "Promethium is element 61, named after Prometheus of Greek myth."]
        ],
        "62": [
          [1962, "In 1962, the Telstar satellite relayed the first live transatlantic television pictures."],
          [1862, "In 1862, Victor Hugo's Les Misérables was published."],
          [1762, "In 1762, Catherine the Great became Empress of Russia after a coup."],
          [null, "Samarium is element 62, used in samarium-cobalt magnets that keep working at high temperatures."],
          [1662, "In 1662, the Royal Society received its royal charter from Charles II."]
        ],
        "63": [
          [1963, "In 1963, Doctor Who was first broadcast on television."],
          [1863, "In 1863, the first line of the London Underground opened."],
          [1763, "In 1763, the Treaty of Paris ended the Seven Years' War, with France ceding Canada to Britain."],
          [null, "Europium is element 63, used in the red phosphors of television screens."],
          [1663, "In 1663, the colony of Carolina was chartered in North America."]
        ],
        "64": [
          [null, "The standard genetic code has 64 codons."],
          [1964, "In 1964, the Civil Rights Act was signed into law in the United States."],
          [1864, "In 1864, the first Geneva Convention was signed to protect wounded soldiers."],
          [1764, "In 1764, James Hargreaves invented the spinning jenny."],
          [1664, "In 1664, the Dutch colony of New Amsterdam surrendered to the English and was renamed New York."]
        ],
        "65": [
          [1965, "In 1965, Alexei Leonov made the first spacewalk."],
          [1865, "In 1865, Abraham Lincoln was assassinated in Washington."],
          [1765, "In 1765, Britain's Stamp Act imposed a tax on its American colonies."],
          [1665, "In 1665, the Great Plague swept through London."],
          [null, "Terbium is element 65, used in the green phosphors of lamps and screens."]
        ],
        "66": [
          [1966, "In 1966, Star Trek was first broadcast on television."],
          [1866, "In 1866, the first successful transatlantic telegraph cable was laid."],
          [1766, "In 1766, Henry Cavendish identified hydrogen as a distinct gas."],
          [1666, "In 1666, the Great Fire of London destroyed much of the old city."],
          [null, "Route 66 was the famous American highway running from Chicago to Santa Monica."]
        ],
        "67": [
          [1967, "In 1967, the first cash machine (ATM) was installed, at a bank branch in Enfield, London."],
          [1867, "In 1867, Canada became a self-governing Dominion through Confederation."],
          [1767, "In 1767, surveyors completed the Mason-Dixon line between Pennsylvania and Maryland."],
          [1667, "In 1667, John Milton's Paradise Lost was published."],
          [null, "Holmium is element 67, named after Stockholm, the home city of one of its discoverers."]
        ],
        "68": [
          [1968, "In 1968, Apollo 8 became the first crewed spacecraft to orbit the Moon."],
          [1868, "In 1868, the Meiji Restoration returned power to the Emperor of Japan."],
          [1768, "In 1768, Captain James Cook set sail on his first Pacific voyage aboard Endeavour."],
          [null, "Erbium is element 68, and erbium-doped fibres amplify signals in fibre-optic cables."],
          [1668, "In 1668, the first triple alliance was formed by England, Sweden and the Dutch Republic."]
        ],
        "69": [
          [1969, "In 1969, the first message sent over ARPANET was just \"LO\" — the system crashed before \"LOGIN\" finished."],
          [1869, "In 1869, the Suez Canal opened in Egypt."],
          [1769, "In 1769, Napoleon Bonaparte was born in Corsica."],
          [1669, "In 1669, the alchemist Hennig Brand discovered phosphorus while searching for gold in urine."],
          [null, "Thulium is element 69, one of the rarest of the rare-earth elements."]
        ],
        "70": [
          [1970, "In 1970, the first Earth Day was held."],
          [1870, "In 1870, the Franco-Prussian War began."],
          [1770, "In 1770, Captain Cook landed at Botany Bay and charted Australia's east coast."],
          [1670, "In 1670, the Hudson's Bay Company was chartered in London."],
          [null, "A platinum wedding anniversary marks 70 years of marriage."]
        ],
        "71": [
          [null, "About 71% of Earth's surface is covered by water."],
          [1971, "In 1971, Ray Tomlinson sent the first email between computers."],
          [1871, "In 1871, the German Empire was proclaimed at Versailles."],
          [1771, "In 1771, the first edition of Encyclopaedia Britannica was completed in Edinburgh."],
          [1671, "In 1671, the Welsh privateer Henry Morgan sacked Panama City."]
        ],
        "72": [
          [1972, "In 1972, Pong — one of the first commercially successful video games — was released."],
          [1872, "In 1872, Yellowstone was established as the world's first national park."],
          [1772, "In 1772, Poland was partitioned for the first time between Russia, Prussia and Austria."],
          [1672, "In 1672, Isaac Newton presented his experiments showing white light is made of colours."],
          [null, "A standard championship golf course is usually par 72."]
        ],
        "73": [
          [1973, "In 1973, Martin Cooper made the first handheld mobile phone call."],
          [1873, "In 1873, James Clerk Maxwell published his Treatise on Electricity and Magnetism."],
          [1773, "In 1773, American colonists dumped tea into Boston Harbor in the Boston Tea Party."],
          [null, "Tantalum is element 73, used in the tiny capacitors inside mobile phones."],
          [1673, "In 1673, Molière died in Paris shortly after performing in his own play."]
        ],
        "74": [
          [1974, "In 1974, the first product scanned with a barcode was a pack of Wrigley's chewing gum."],
          [1874, "In 1874, the first Impressionist exhibition was held in Paris."],
          [1774, "In 1774, Joseph Priestley discovered oxygen."],
          [null, "Tungsten is element 74 and has the highest melting point of all metals."],
          [1674, "In 1674, John Milton, author of Paradise Lost, died in London."]
        ],
        "75": [
          [null, "American bingo uses 75 numbered balls."],
          [1975, "In 1975, Microsoft was founded by Bill Gates and Paul Allen."],
          [1875, "In 1875, Matthew Webb became the first person to swim the English Channel unaided."],
          [1775, "In 1775, the American Revolutionary War began at Lexington and Concord."],
          [1675, "In 1675, the Royal Observatory was founded at Greenwich."]
        ],
        "76": [
          [1976, "In 1976, Apple's first computer, the Apple I, went on sale."],
          [1876, "In 1876, Alexander Graham Bell patented the telephone."],
          [1776, "In 1776, the United States Declaration of Independence was adopted."],
          [null, "Osmium is element 76 and the densest naturally occurring element."],
          [1676, "In 1676, Nathaniel Bacon led a rebellion of settlers in colonial Virginia."]
        ],
        "77": [
          [1977, "In 1977, the first full-body MRI scan of a human was performed."],
          [1877, "In 1877, the first Wimbledon tennis championships were held."],
          [1777, "In 1777, the United States Congress adopted the Stars and Stripes flag."],
          [null, "Iridium is element 77, and a worldwide layer of it is evidence of the asteroid that ended the dinosaurs."],
          [1677, "In 1677, Baruch Spinoza, the Dutch philosopher, died in The Hague."]
        ],
        "78": [
          [null, "A tarot deck has 78 cards."],
          [1978, "In 1978, Louise Brown became the first baby born through IVF."],
          [1878, "In 1878, the first telephone exchange opened in New Haven, Connecticut."],
          [1778, "In 1778, Captain Cook became the first known European to reach the Hawaiian islands."],
          [1678, "In 1678, John Bunyan's The Pilgrim's Progress was published."]
        ],
        "79": [
          [1979, "In 1979, Sony launched the first Walkman in Japan."],
          [1879, "In 1879, Thomas Edison demonstrated a practical incandescent light bulb."],
          [1779, "In 1779, Captain Cook was killed in Hawaii."],
          [1679, "In 1679, England's Habeas Corpus Act was passed, guarding against unlawful imprisonment."],
          [null, "Gold is element 79 in the periodic table."]
        ],
        "80": [
          [1980, "In 1980, Pac-Man was first released in Japan."],
          [1880, "In 1880, the Australian outlaw Ned Kelly was hanged in Melbourne."],
          [1780, "In 1780, the Gordon Riots swept London in protest against Catholic relief."],
          [null, "Mercury is element 80 and the only metal that is liquid at ordinary room temperature."],
          [1680, "In 1680, the Pueblo peoples of New Mexico revolted against Spanish rule."]
        ],
        "81": [
          [null, "A shogi board has 81 squares, in a 9 by 9 grid."],
          [1981, "In 1981, the music channel MTV was launched in the United States."],
          [1881, "In 1881, Louis Pasteur publicly demonstrated his anthrax vaccine on sheep."],
          [1781, "In 1781, William Herschel discovered Uranus, the first planet found with a telescope."],
          [1681, "In 1681, William Penn received the charter for the colony of Pennsylvania."]
        ],
        "82": [
          [1982, "In 1982, computer scientist Scott Fahlman proposed the :-) emoticon."],
          [1882, "In 1882, Robert Koch identified the bacterium that causes tuberculosis."],
          [1782, "In 1782, James Watt patented his double-acting steam engine."],
          [1682, "In 1682, Edmond Halley observed the comet that now bears his name."],
          [null, "Lead is element 82, still used in car batteries and radiation shielding."]
        ],
        "83": [
          [1983, "In 1983, ARPANET switched to the TCP/IP protocols the modern internet still runs on."],
          [1883, "In 1883, the eruption of Krakatoa was heard thousands of miles away."],
          [1783, "In 1783, the Montgolfier brothers' balloon made the first manned free flight, over Paris."],
          [1683, "In 1683, the Ottoman siege of Vienna was lifted by a relief army."],
          [null, "Bismuth is element 83, famous for its iridescent, staircase-like crystals."]
        ],
        "84": [
          [null, "Uranus takes about 84 Earth years to orbit the Sun once."],
          [1984, "In 1984, Tetris was created in the Soviet Union."],
          [1884, "In 1884, an international conference chose Greenwich as the prime meridian."],
          [1784, "In 1784, Benjamin Franklin described the bifocal spectacles he had devised."],
          [1684, "In 1684, Leibniz published the first paper on differential calculus."]
        ],
        "85": [
          [1985, "In 1985, the first .com domain name was registered."],
          [1885, "In 1885, Karl Benz built the Patent-Motorwagen, the first practical automobile."],
          [1785, "In 1785, a balloon made the first aerial crossing of the English Channel."],
          [1685, "In 1685, the composers Bach, Handel and Domenico Scarlatti were all born."],
          [null, "Astatine is element 85 and one of the rarest naturally occurring elements on Earth."]
        ],
        "86": [
          [1986, "In 1986, Pixar was founded as an independent company."],
          [1886, "In 1886, the Statue of Liberty was dedicated in New York Harbor."],
          [1786, "In 1786, Mozart's opera The Marriage of Figaro was first performed in Vienna."],
          [null, "Radon is element 86, a radioactive gas that can accumulate in homes."],
          [1686, "In 1686, Isaac Newton presented the first book of his Principia to the Royal Society."]
        ],
        "87": [
          [1987, "In 1987, The Simpsons first appeared on television, as short cartoons."],
          [1887, "In 1887, Heinrich Hertz generated and detected radio waves in his laboratory."],
          [1787, "In 1787, the United States Constitution was signed in Philadelphia."],
          [1687, "In 1687, Newton's Principia was published, setting out his laws of motion and gravitation."],
          [null, "Francium is element 87, a highly radioactive alkali metal discovered in Paris."]
        ],
        "88": [
          [null, "There are 88 officially recognised constellations in the night sky."],
          [1988, "In 1988, the first transatlantic fibre-optic telephone cable entered service."],
          [1888, "In 1888, Kodak launched its first camera with the slogan 'You press the button, we do the rest'."],
          [1788, "In 1788, the First Fleet arrived at Sydney Cove to found a British colony in Australia."],
          [1688, "In 1688, the Glorious Revolution drove James II from the English throne."]
        ],
        "89": [
          [1989, "In 1989, Tim Berners-Lee proposed what became the World Wide Web."],
          [1889, "In 1889, the Eiffel Tower was completed for the Paris World's Fair."],
          [1789, "In 1789, Parisian crowds stormed the Bastille, igniting the French Revolution."],
          [1689, "In 1689, England's Bill of Rights was enacted."],
          [null, "Actinium is element 89, named from the Greek word for a ray of light."]
        ],
        "90": [
          [null, "About 90% of the world's people live in the Northern Hemisphere."],
          [1990, "In 1990, Nelson Mandela was released from prison after 27 years."],
          [1890, "In 1890, London opened the first deep-level electric underground railway."],
          [1790, "In 1790, the first United States census counted the young nation's population."],
          [1690, "In 1690, Boston's Publick Occurrences became the first newspaper in British North America — and was suppressed after one issue."]
        ],
        "91": [
          [1991, "In 1991, Linus Torvalds released the first Linux kernel."],
          [1891, "In 1891, James Naismith invented basketball in Massachusetts."],
          [1791, "In 1791, Mozart died in Vienna at the age of 35."],
          [null, "Protactinium is element 91, a rare and highly radioactive metal."],
          [1691, "In 1691, the Battle of Aughrim was fought in Ireland, one of the bloodiest battles on Irish soil."]
        ],
        "92": [
          [1992, "In 1992, the first text message was sent — it read \"Merry Christmas\"."],
          [1892, "In 1892, Rudolf Diesel applied for a patent for his new type of engine."],
          [1792, "In 1792, France abolished the monarchy and proclaimed a republic."],
          [null, "Uranium is element 92, the fuel used in most nuclear reactors."],
          [1692, "In 1692, the Salem witch trials took place in Massachusetts."]
        ],
        "93": [
          [1993, "In 1993, Beanie Babies were first introduced."],
          [1893, "In 1893, New Zealand became the first country to grant women the vote in national elections."],
          [1793, "In 1793, the Louvre in Paris opened as a public museum."],
          [null, "Neptunium is element 93, the first transuranium element to be discovered."],
          [1693, "In 1693, an earthquake destroyed much of the Sicilian city of Catania."]
        ],
        "94": [
          [1994, "In 1994, the QR code was invented in Japan, to track car parts."],
          [1894, "In 1894, the Dreyfus affair began in France."],
          [1794, "In 1794, Eli Whitney patented his cotton gin."],
          [null, "Plutonium is element 94, named after Pluto, following uranium and neptunium in the planetary sequence."],
          [1694, "In 1694, the Bank of England was founded."]
        ],
        "95": [
          [1995, "In 1995, the first item sold on eBay was a broken laser pointer."],
          [1895, "In 1895, Wilhelm Röntgen discovered X-rays."],
          [1795, "In 1795, France adopted the metric system by law."],
          [null, "Americium is element 95, and a tiny amount of it is used in many smoke detectors."],
          [1695, "In 1695, England's Licensing Act lapsed, ending pre-publication censorship of the press."]
        ],
        "96": [
          [1996, "In 1996, Dolly the sheep — the first mammal cloned from an adult cell — was born."],
          [1896, "In 1896, the first modern Olympic Games were held in Athens."],
          [1796, "In 1796, Edward Jenner tested vaccination against smallpox using cowpox."],
          [null, "Curium is element 96, named in honour of Marie and Pierre Curie."],
          [1696, "In 1696, Peter the Great captured the Ottoman fortress of Azov."]
        ],
        "97": [
          [1997, "In 1997, Harry Potter and the Philosopher's Stone was first published."],
          [1897, "In 1897, J. J. Thomson discovered the electron."],
          [1797, "In 1797, André-Jacques Garnerin made the first parachute jump, over Paris."],
          [null, "Berkelium is element 97, named after Berkeley, California, where it was discovered."],
          [1697, "In 1697, the Treaty of Ryswick ended the Nine Years' War in Europe."]
        ],
        "98": [
          [1998, "In 1998, the first module of the International Space Station was launched."],
          [1898, "In 1898, Marie and Pierre Curie announced the discovery of polonium and radium."],
          [1798, "In 1798, Nelson defeated the French fleet at the Battle of the Nile."],
          [1698, "In 1698, Thomas Savery patented an early steam pump for draining mines."],
          [null, "Californium is element 98, named after California and its university."]
        ],
        "99": [
          [1999, "In 1999, the music-sharing service Napster was launched."],
          [1899, "In 1899, the Boer War began in South Africa."],
          [1799, "In 1799, French soldiers in Egypt discovered the Rosetta Stone."],
          [null, "Einsteinium is element 99, named after Albert Einstein and first found in hydrogen-bomb fallout."],
          [1699, "In 1699, the Treaty of Karlowitz ended the Great Turkish War."]
        ]
      };
      /* The table flattened into one list of 500 fact
         objects ({key, year|n, fact}), five per combination
         in key order. A null year in the table becomes a
         number fact whose n is the combination itself. */
      const DAILY_FACTS = (() => {
        const facts = [];
        Object.keys(DAILY_FACT_TABLE).sort().forEach(key => {
          DAILY_FACT_TABLE[key].forEach(entry => {
            const year = entry[0], text = entry[1];
            facts.push(year ? { key: key, year: year, fact: text }
                            : { key: key, n: Number(key), fact: text });
          });
        });
        return facts;
      })();
      /* The order the 500 facts are used in: a fixed
         permutation of all 500 (shuffled with a seeded
         generator, so the order is the same for everyone
         and never changes), walked one step per UTC day
         from Daily #1. Because it is one permutation cycled
         every 500 days, every fact is used exactly once
         before any of them repeats — 500 days with no
         repeat, each combination coming up five times with
         a different fact each time. Adjacent days never
         share the same combination either: after shuffling,
         any day that would repeat the previous day's
         combination is swapped with a later day that breaks
         no other adjacency (the wrap from day 500 back to
         day 1 is checked the same way). Daily #1
         (29 Dec 2026) keeps the combination-42 dog-teeth
         fact the Daily launched with. */
      const DAILY_FACT_ORDER = (() => {
        const launch = DAILY_FACTS.findIndex(f => f.key === "42");
        const rest = DAILY_FACTS.map((f, i) => i).filter(i => i !== launch);
        let state = 0x9e3779b9;
        const next = () => {
          state = (state + 0x6D2B79F5) >>> 0;
          let t = state;
          t = Math.imul(t ^ (t >>> 15), t | 1);
          t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
        for (let i = rest.length - 1; i > 0; i--) {
          const j = Math.floor(next() * (i + 1));
          [rest[i], rest[j]] = [rest[j], rest[i]];
        }
        const order = [launch].concat(rest);
        const sameKey = (a, b) => DAILY_FACTS[a].key === DAILY_FACTS[b].key;
        for (let i = 1; i < order.length; i++) {
          if (!sameKey(order[i], order[i - 1])) continue;
          for (let j = i + 1; j < order.length; j++) {
            if (sameKey(order[j], order[i - 1])) continue;
            if (i + 1 < order.length && j !== i + 1 && sameKey(order[j], order[i + 1])) continue;
            if (sameKey(order[i], order[j - 1])) continue;
            if (j + 1 < order.length && sameKey(order[i], order[j + 1])) continue;
            [order[i], order[j]] = [order[j], order[i]];
            break;
          }
        }
        if (sameKey(order[order.length - 1], order[0])) {
          const last = order.length - 1;
          for (let j = 1; j < last; j++) {
            if (sameKey(order[j], order[0]) || sameKey(order[j], order[last - 1])) continue;
            if (sameKey(order[last], order[j - 1]) || sameKey(order[last], order[j + 1])) continue;
            [order[last], order[j]] = [order[j], order[last]];
            break;
          }
        }
        return order;
      })();

      /* Daily record persisted on this device only (localStorage,
         live site): streak, history and the one-scored-attempt-per-day
         limit survive reloads. No account, no personal data, and
         nothing is sent to a server. */
      const DAILY_STORAGE_KEY = "cambio-daily-v1";
      const dailyState = (function loadDailyState() {
        const fresh = { results: {}, history: [], streak: 0, lastDateKey: null, best: null, wins: 0 };
        try {
          const raw = window.localStorage.getItem(DAILY_STORAGE_KEY);
          if (!raw) return fresh;
          const saved = JSON.parse(raw);
          if (!saved || typeof saved !== "object") return fresh;
          return {
            results: (saved.results && typeof saved.results === "object") ? saved.results : {},
            history: Array.isArray(saved.history) ? saved.history : [],
            streak: Number(saved.streak) || 0,
            lastDateKey: saved.lastDateKey || null,
            best: (saved.best === null || saved.best === undefined) ? null : Number(saved.best),
            wins: Number(saved.wins) || 0
          };
        } catch (e) { return fresh; }
      })();
      function saveDailyState() {
        try { window.localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(dailyState)); } catch (e) { /* storage unavailable: kept for this visit */ }
      }

      /* The Daily day is the UK calendar day: it resets at
         midnight Europe/London time, DST included. The date
         key (YYYY-MM-DD) is the UK date, so the seed, number
         and stored results all follow UK days. Results stored
         under a date key before this change (e.g. 2026-12-29,
         Daily #1) read back as that same UK day — nothing is
         reset or lost. */
      const DAILY_TIME_ZONE = "Europe/London";
      const dailyUKPartsFmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: DAILY_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
      });
      function dailyUKParts(date) {
        const out = {};
        dailyUKPartsFmt.formatToParts(date).forEach(part => { out[part.type] = Number(part.value); });
        return out; // {year, month, day, hour, minute, second} in UK time
      }
      function dailyDateKey(now) {
        const p = dailyUKParts(now || new Date());
        return p.year + "-" + String(p.month).padStart(2, "0") + "-" + String(p.day).padStart(2, "0");
      }
      function dailyKeyToUTC(key) {
        const p = key.split("-").map(Number);
        return Date.UTC(p[0], p[1] - 1, p[2]);
      }
      function dailyKeyAddDays(key, delta) {
        const d = new Date(dailyKeyToUTC(key) + delta * 86400000);
        return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0") +
          "-" + String(d.getUTCDate()).padStart(2, "0");
      }
      /* The UTC instant of midnight UK time at the start of the
         given UK date key. Iterating the Intl-derived offset
         keeps this right across GMT/BST transitions, when a
         UK day is 23 or 25 hours long. */
      function dailyUKMidnightUTC(key) {
        const p = key.split("-").map(Number);
        const wall = Date.UTC(p[0], p[1] - 1, p[2]);
        let guess = wall;
        for (let i = 0; i < 3; i++) {
          const uk = dailyUKParts(new Date(guess));
          const ukAsUTC = Date.UTC(uk.year, uk.month - 1, uk.day, uk.hour, uk.minute, uk.second);
          const corrected = wall - (ukAsUTC - guess);
          if (corrected === guess) break;
          guess = corrected;
        }
        return guess;
      }
      function msUntilNextDaily(now) {
        const at = now || new Date();
        return dailyUKMidnightUTC(dailyKeyAddDays(dailyDateKey(at), 1)) - at.getTime();
      }
      function formatDailyCountdown(ms) {
        const total = Math.max(0, Math.ceil(ms / 1000));
        const h = Math.floor(total / 3600), m = Math.floor(total % 3600 / 60), sec = total % 60;
        return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
      }
      function dailyCountdownText(info) {
        return "Daily #" + (info.number + 1) + " available in " + formatDailyCountdown(msUntilNextDaily());
      }
      /* FNV-1a hash of a string to an unsigned 32-bit seed. */
      function hashSeed(str) {
        let h = 0x811c9dc5;
        for (let i = 0; i < str.length; i++) {
          h ^= str.charCodeAt(i);
          h = Math.imul(h, 0x01000193);
        }
        return h >>> 0;
      }
      /* Today's three bots: the 40-name pool shuffled with a
         generator seeded from the date alone (its own seed
         stream, so it never disturbs the seeded deal, turn
         order or bot decisions), first three names taken — so
         everyone faces the same three named bots today, with
         no repeats at the table, and a different trio each day.
         If a day's trio would be the same set as the previous
         day's, the third name is swapped for the next name in
         that day's shuffle, which guarantees consecutive days
         never field the same trio. Working that out means
         walking the days from Daily #1 (29 Dec 2026) to the
         date asked for — a few thousand cheap shuffles even
         years out — and each day's trio is cached, so it only
         ever happens once per date in a visit. Dates before
         Daily #1 walk backwards from it the same way. If the
         player's own chosen name matches one of the three,
         startDaily() labels that bot "(computer)" rather than
         swapping it, so the trio itself stays the same for
         everyone that day. */
      const dailyBotNamesCache = {};
      function dailyBotShuffle(dateKey) {
        let state = hashSeed("cambio-daily|" + dateKey + "|bot-names");
        const next = () => {
          state = (state + 0x6D2B79F5) >>> 0;
          let t = state;
          t = Math.imul(t ^ (t >>> 15), t | 1);
          t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
        const pool = BOT_NAME_POOL.slice();
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(next() * (i + 1));
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        return pool;
      }
      function dailyBotNames(dateKey) {
        if (dailyBotNamesCache[dateKey]) return dailyBotNamesCache[dateKey].slice();
        const days = Math.round((dailyKeyToUTC(dateKey) - DAILY_EPOCH_UTC) / 86400000);
        const sameTrio = (a, b) => a.every(n => b.indexOf(n) >= 0);
        let trio = null, neighbour = null;
        const step = days >= 0 ? 1 : -1;
        for (let d = 0; step > 0 ? d <= days : d >= days; d += step) {
          const key = dailyKeyAddDays("2026-12-29", d);
          const shuffled = dailyBotShuffle(key);
          trio = shuffled.slice(0, 3);
          if (neighbour && sameTrio(trio, neighbour)) trio = [trio[0], trio[1], shuffled[3]];
          dailyBotNamesCache[key] = trio.slice();
          neighbour = trio;
        }
        return trio.slice();
      }
      /* The Daily has no wheel: today's turn order (seat indices,
         0 = the player, 1–3 = the computer players) is predefined
         by shuffling the four seats with a generator seeded from
         the date alone, so it is the same for everyone today and
         different from day to day. It uses its own seed stream,
         so it never disturbs the seeded deal or bot decisions. */
      function dailyTurnOrder(dateKey) {
        let state = hashSeed("cambio-daily|" + dateKey + "|turn-order");
        const next = () => {
          state = (state + 0x6D2B79F5) >>> 0;
          let t = state;
          t = Math.imul(t ^ (t >>> 15), t | 1);
          t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
        const order = [0, 1, 2, 3];
        for (let i = order.length - 1; i > 0; i--) {
          const j = Math.floor(next() * (i + 1));
          [order[i], order[j]] = [order[j], order[i]];
        }
        return order;
      }
      function dailyInfoFor(dateKey) {
        const days = Math.round((dailyKeyToUTC(dateKey) - DAILY_EPOCH_UTC) / 86400000);
        const number = days + 1;
        /* One step per day through the fixed permutation of
           all 500 facts (DAILY_FACT_ORDER), so the same fact
           and combination apply to everyone today and no
           fact repeats until all 500 have been used. */
        const factPos = ((days % DAILY_FACT_ORDER.length) + DAILY_FACT_ORDER.length) % DAILY_FACT_ORDER.length;
        const fact = DAILY_FACTS[DAILY_FACT_ORDER[factPos]];
        const pack = PACK_OPTIONS[hashSeed("cambio-daily|" + dateKey + "|pack") % PACK_OPTIONS.length];
        const felt = FELT_OPTIONS[hashSeed("cambio-daily|" + dateKey + "|felt") % FELT_OPTIONS.length];
        return {
          dateKey, number, fact, pack, felt,
          /* Exactly two digits, for the two known bottom cards:
             the fact's combination key itself — a global fact's
             two-digit number, or a year fact's last two digits
             (1987 → 8 and 7; 2004 → 0 and 4, Joker then 4). */
          digits: fact.key.split("").map(Number),
          botNames: dailyBotNames(dateKey),
          turnOrder: dailyTurnOrder(dateKey)
        };
      }
      /* How the bottom two cards relate to today's fact, in
         words — used on the result screen. It only
         ever describes the two known cards, never the top two. */
      function dailyFactMatchText(fact) {
        return fact.year
          ? "the last two digits of " + fact.year
          : "the digits of " + fact.n;
      }
      function dailyIntroText(info) {
        const names = ["You"].concat(info.botNames);
        const starter = names[info.turnOrder[0]];
        return "Same deal for everyone today. " + (starter === "You" ? "You start." : starter + " starts.");
      }
      /* The exact two known bottom cards for the intro preview,
         worked out from the same seeded deck the game deals
         from (same card order, same "deck" shuffle, same
         first-match-by-rank pick as newRound) — so the suits
         shown are the suits dealt. The unknown top two are
         never worked out or shown here. */
      function dailyKnownCards(info) {
        const suits = [{ g: "♠", red: false }, { g: "♥", red: true }, { g: "♦", red: true }, { g: "♣", red: false }];
        const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
        const deck = [];
        for (const suit of suits) for (const rank of ranks)
          deck.push({ rank, suit: suit.g, red: suit.red });
        for (let i = 0; i < 2; i++) deck.push({ rank: "JOKER", suit: "★", red: false });
        let state = hashSeed("cambio-daily|" + info.dateKey + "|game");
        const next = () => {
          state = (state + 0x6D2B79F5) >>> 0;
          let t = state;
          t = Math.imul(t ^ (t >>> 15), t | 1);
          t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
        for (let i = deck.length - 1; i > 0; i--) {
          const j = Math.floor(next() * (i + 1));
          [deck[i], deck[j]] = [deck[j], deck[i]];
        }
        return info.digits.map(d => {
          const rank = d === 0 ? "JOKER" : d === 1 ? "A" : String(d);
          const at = deck.findIndex(c => c.rank === rank);
          return deck.splice(at, 1)[0];
        });
      }
      function renderDailyPreview(info) {
        const host = $("#daily-preview-cards");
        host.innerHTML = "";
        /* Starting hand as dealt: top two face down, bottom
           two face up — the known cards matching the fact. */
        host.appendChild(cardEl({ rank: "2", suit: "♠", red: false }, { faceUp: false }));
        host.appendChild(cardEl({ rank: "2", suit: "♠", red: false }, { faceUp: false }));
        dailyKnownCards(info).forEach(card => host.appendChild(cardEl(card, { faceUp: true })));
      }
      function dailyShareText(result) {
        return "Cambio Daily #" + result.number + ": " + (result.won ? "won" : "lost") +
          " with " + result.score + " in " + result.turns + (result.turns === 1 ? " turn" : " turns") +
          "\nhttps://www.cambiogame.co.uk/";
      }
      function formatDailyDate(dateKey, style) {
        return new Date(dailyKeyToUTC(dateKey)).toLocaleDateString("en-GB", Object.assign({ timeZone: "UTC" }, style));
      }
      let dailyShownDateKey = dailyDateKey();
      function updateDailyButton() {
        const info = dailyInfoFor(dailyDateKey());
        dailyShownDateKey = info.dateKey;
        const result = dailyState.results[info.dateKey];
        const sub = $("#daily-btn-sub");
        if (!sub) return;
        /* Before playing: no countdown. Once played, the button
           counts down live to the next Daily at midnight UK. */
        sub.textContent = result
          ? dailyCountdownText(info)
          : "Daily #" + info.number + " · " + formatDailyDate(info.dateKey, { day: "numeric", month: "short" }) + " — same deal for everyone";
        const cd = $("#daily-countdown");
        if (cd) cd.textContent = result ? dailyCountdownText(info) + " (midnight UK time)." : "";
      }
      /* Tick the countdown every second; at midnight UK the new
         Daily rolls over without a reload (an in-progress game
         is never interrupted — only the button/Daily screen
         refresh). */
      /* The countdown inside the Daily end-of-game modal ticks
         with the rest; once midnight UK time has passed since
         that game was played, the next Daily is simply available. */
      function updateScoreDailyCountdown() {
        const box = $("#score-daily");
        if (!box || box.hidden) return;
        const el = $("#score-daily-countdown");
        if (!el) return;
        const key = dailyDateKey();
        const text = box.dataset.dateKey === key
          ? dailyCountdownText(dailyInfoFor(key))
          : "Daily #" + (Number(box.dataset.number || 0) + 1) + " available now";
        if (el.textContent !== text) el.textContent = text;
      }
      function tickDailyCountdown() {
        updateScoreDailyCountdown();
        if (dailyDateKey() !== dailyShownDateKey) {
          updateDailyButton();
          const view = $("#view-daily");
          if (view && view.classList.contains("active")) renderDailyScreen();
          return;
        }
        const info = dailyInfoFor(dailyShownDateKey);
        if (dailyState.results[info.dateKey]) updateDailyButton();
      }
      function renderDailyScreen() {
        const info = dailyInfoFor(dailyDateKey());
        const result = dailyState.results[info.dateKey] || null;
        $("#daily-title").textContent = "Daily Cambio #" + info.number + " — " + info.fact.key;
        $("#daily-date").textContent = formatDailyDate(info.dateKey, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) + " (UK time)";
        $("#daily-intro").textContent = dailyIntroText(info);
        $("#daily-fact-num").textContent = info.fact.year || info.fact.n;
        $("#daily-fact-text").textContent = info.fact.fact;
        const preview = $("#daily-preview");
        preview.dataset.pack = info.pack.id;
        preview.dataset.felt = info.felt.id;
        $("#daily-preview-label").textContent = "Your starting hand — " + info.pack.label + " cards on " + info.felt.label.toLowerCase() + " felt";
        renderDailyPreview(info);
        $("#daily-play").hidden = !!result;
        $("#daily-replay").hidden = !result;
        $("#daily-result").hidden = !result;
        $("#daily-copy-msg").textContent = "";
        if (result) {
          $("#daily-result-text").textContent =
            "You " + (result.won ? "won" : "lost") + " today's Daily with a score of " + result.score +
            " in " + result.turns + (result.turns === 1 ? " turn" : " turns") + ". " +
            "Today's fact: " + info.fact.fact +
            (result.startingLabels && result.startingLabels.length === 2
              ? " Your two known bottom cards were " + result.startingLabels[0] + " and " + result.startingLabels[1] +
                ", matching " + dailyFactMatchText(info.fact) + " in order."
              : "") +
            "";
          $("#daily-share").value = dailyShareText(result);
        }
        $("#daily-stats").textContent = dailyState.history.length
          ? "Day streak: " + dailyState.streak + " · Best score: " + dailyState.best +
            " · Played: " + dailyState.history.length + " · Won: " + dailyState.wins
          : "";
        const list = $("#daily-history");
        list.innerHTML = "";
        dailyState.history.slice().reverse().forEach(r => {
          const li = document.createElement("li");
          const left = document.createElement("span");
          left.textContent = "Daily #" + r.number + " · " + formatDailyDate(r.dateKey, { day: "numeric", month: "short", year: "numeric" });
          const right = document.createElement("span");
          right.className = "dh-result";
          right.textContent = (r.won ? "Won" : "Lost") + " with " + r.score + " in " + r.turns + (r.turns === 1 ? " turn" : " turns");
          li.appendChild(left); li.appendChild(right);
          list.appendChild(li);
        });
        $("#daily-history-empty").hidden = dailyState.history.length > 0;
        updateDailyButton();
      }
      async function startDaily(replay) {
        const info = dailyInfoFor(dailyDateKey());
        if (!replay && dailyState.results[info.dateKey]) { renderDailyScreen(); return; }
        const nm = await askPlayerName("Who's playing?", "Choose the name for today's Daily — it's the name shown at the table.");
        if (nm === null) return;
        settings.name = nm;
        endSession(); // also restores the player's own pack / felt first
        /* Today's set colours override the player's chosen pack and
           felt for this game only: only the body attributes change,
           never settings, and endSession() restores theirs. */
        document.body.dataset.pack = info.pack.id;
        document.body.dataset.felt = info.felt.id;
        const players = [{ name: settings.name, bot: false, conn: null }];
        info.botNames.forEach(name => players.push({
          name: name.toLowerCase() === settings.name.trim().toLowerCase() ? name + " (computer)" : name,
          bot: true, conn: null
        }));
        startGameCommon(players, null, "daily", {
          daily: {
            dateKey: info.dateKey, number: info.number, fact: info.fact,
            pack: info.pack, felt: info.felt, digits: info.digits.slice(),
            turnOrder: info.turnOrder.slice(),
            replay: !!replay, recorded: false,
            /* Bottom two (known) cards only — never the top two. */
            startingLabels: null, startingValues: null
          }
        });
      }
      /* Called once from endRound() for a scored (non-replay) daily. */
      function recordDailyResult(winners, scores) {
        if (!G || !G.daily || G.daily.replay || G.daily.recorded) return;
        if (dailyState.results[G.daily.dateKey]) { G.daily.recorded = true; return; }
        G.daily.recorded = true;
        const result = {
          dateKey: G.daily.dateKey, number: G.daily.number,
          won: winners.indexOf(0) >= 0, score: scores[0],
          turns: (G.turnCounts && G.turnCounts[0]) || 0,
          startingLabels: G.daily.startingLabels ? G.daily.startingLabels.slice() : null
        };
        dailyState.results[result.dateKey] = result;
        dailyState.history.push(result);
        const yesterday = dailyKeyAddDays(result.dateKey, -1);
        dailyState.streak = dailyState.lastDateKey === yesterday ? dailyState.streak + 1 : 1;
        dailyState.lastDateKey = result.dateKey;
        dailyState.best = dailyState.best === null ? result.score : Math.min(dailyState.best, result.score);
        if (result.won) dailyState.wins++;
        saveDailyState();
        updateDailyButton();
      }
      $("#btn-daily").addEventListener("click", () => { renderDailyScreen(); show("daily"); });
      $("#daily-play").addEventListener("click", () => startDaily(false));
      $("#daily-replay").addEventListener("click", () => startDaily(true));
      /* One copy path for both Copy result buttons (Daily screen
         and the end-of-game modal): the share preview's text —
         result line plus https://www.cambiogame.co.uk/ — is
         exactly what lands on the clipboard. */
      async function copyDailyShare(input, msg) {
        try {
          await navigator.clipboard.writeText(input.value);
          msg.textContent = "Copied — paste it anywhere to share your result.";
        } catch (e) {
          input.focus(); input.select();
          let ok = false;
          try { ok = document.execCommand("copy"); } catch (e2) { ok = false; }
          msg.textContent = ok ? "Copied — paste it anywhere to share your result."
                               : "Copy didn't work here — the result above is selected, so copy it manually.";
        }
      }
      $("#daily-copy").addEventListener("click", () => copyDailyShare($("#daily-share"), $("#daily-copy-msg")));
      updateDailyButton();
      setInterval(tickDailyCountdown, 1000);

      /* ============================================================
         CARDS
         ============================================================ */
      let nextCardId = 1;
      function cardValue(rank, red) {
        if (rank === "A") return 1;
        if (rank === "JOKER") return 0;
        if (rank === "K") return red ? -1 : 10;
        if (rank === "J" || rank === "Q") return 10;
        return parseInt(rank, 10);
      }
      function buildDeck() {
        const suits = [{ g: "♠", red: false }, { g: "♥", red: true }, { g: "♦", red: true }, { g: "♣", red: false }];
        const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
        const deck = [];
        for (const s of suits) for (const r of ranks)
          deck.push({ id: nextCardId++, rank: r, suit: s.g, red: s.red, value: cardValue(r, s.red) });
        for (let i = 0; i < 2; i++)
          deck.push({ id: nextCardId++, rank: "JOKER", suit: "★", red: false, value: 0 });
        return deck;
      }
      /* A truly random seat index: crypto-grade randomness with
         rejection sampling, so every player is exactly equally
         likely — no modulo bias, different every single spin. */
      /* The one random source for gameplay. In a Daily game it is
         a mulberry32 generator seeded from the UTC date (see
         startGameCommon), so every shuffle and every
         computer-player random choice come out identical for
         everyone that day. (The Daily has no wheel to seed —
         its turn order is predefined from the date, above.)
         Daily randomness is split into separate named STREAMS —
         "deck" for shuffles, "bot-<seat>" for a bot's turn and
         power decisions, "bot-<seat>-snap" for its snap rolls —
         each seeded from the date plus its name. That way the
         order in which timers happen to fire can never shift
         another bot's rolls: a bot's decisions depend only on
         the date and on what has happened in the game, never on
         how fast the player taps. The "deck" stream keeps the
         original "|game" seed, so the deal and draw-pile order
         for a given date are exactly what they always were.
         Every other game keeps ordinary Math.random() whatever
         stream is named. G is declared below; this is only ever
         called once a game exists. */
      function gameRandom(stream) {
        if (G && G.daily) {
          const name = stream || "game";
          if (!G.rngStreams) G.rngStreams = {};
          if (!(name in G.rngStreams))
            G.rngStreams[name] = hashSeed("cambio-daily|" + G.daily.dateKey + "|stream|" + name);
          G.rngStreams[name] = (G.rngStreams[name] + 0x6D2B79F5) >>> 0;
          let t = G.rngStreams[name];
          t = Math.imul(t ^ (t >>> 15), t | 1);
          t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        }
        return Math.random();
      }
      function botStream(idx) { return "bot-" + idx; }
      function randomIndex(n) {
        if (G && G.daily) return Math.floor(gameRandom("wheel") * n);
        if (window.crypto && crypto.getRandomValues) {
          const a = new Uint32Array(1);
          const limit = Math.floor(4294967296 / n) * n;
          do { crypto.getRandomValues(a); } while (a[0] >= limit);
          return a[0] % n;
        }
        return Math.floor(Math.random() * n);
      }
      function shuffle(a) {
        for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(gameRandom("deck") * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
        return a;
      }
      function powerOf(card) {
        if (!card) return null;
        if (card.rank === "K") return "king";
        if (card.rank === "Q") return "queen";
        if (card.rank === "J") return "jack";
        return null;
      }
      function cardLabel(c) { return c.rank === "JOKER" ? "Joker" : c.rank + c.suit; }
      function pubCard(c) { return c ? { id: c.id, rank: c.rank, suit: c.suit, red: c.red, value: c.value } : null; }
      /* Powers are mandatory with three or more players, but
         optional in a one-versus-one game (exactly two players
         at the table). Every power decision checks this. */
      function isHeadsUpGame() { return !!G && G.players && G.players.length === 2; }

      /* ============================================================
         GAME STATE — this browser runs the practice game and
         deals for the computer players.
         ============================================================ */
      let session = 0;
      let G = null;
      /* Two-tap snap selections — client-local only. First tap arms
         (lifts) a card; second tap on the same card snaps it. discId
         ties the selection to the discard card it was made against,
         so a new card landing clears it automatically. */
      let localSnapPick = null;
      let guestSnapPick = null;
      /* The Daily always runs at Relaxed pace for everyone,
         whatever the player's own Settings pace — their setting
         itself is left untouched and returns afterwards. Pace
         only stretches timers; Daily bot decisions are seeded
         and predetermined, so determinism is unaffected. */
      function effectiveSpeed() { return (G && (G.daily || G.tutorial)) ? 1.35 : settings.speed; }
      const wait = ms => new Promise(r => setTimeout(r, ms * effectiveSpeed()));
      const alive = tok => G && tok === session;

      function startGameCommon(players, code, mode, opts) {
        session++;
        G = {
          players, code: code || null, mode,
          daily: (opts && opts.daily) || null,
          /* Daily RNG streams (see gameRandom). The deck stream
             is seeded with the original "|game" seed so each
             date's deal and draw-pile order never change; the
             per-bot streams seed themselves lazily from the date. */
          rngStreams: (opts && opts.daily) ? { deck: hashSeed("cambio-daily|" + opts.daily.dateKey + "|game") } : {},
          achDiff: (mode === "local" || mode === "online") ? settings.difficulty : null,
          round: 0, totals: players.map(() => 0), roundWins: players.map(() => 0),
          turnCounts: players.map(() => 0),
          deck: [], discard: [], turn: 0, starter: 0,
          phase: "setup", drawn: null, drawnFrom: null,
          cambioCaller: null, finalTurns: 0,
          reveal: new Set(), revealAll: false,
          pendingPower: null, powerStage: null, powerAwaitIdx: null,
          powerDeadline: null, powerUserIdx: null, powerTimedOut: false,
          powerPopupIdx: null, powerPopupPw: null,
          snap: null, lastDiscard: null, lastSnapId: null, lastSnapAt: 0,
          justPlacedMap: {}, snapBanner: null, snapBannerSeq: 0, freeSnapPendingGive: null,
          powerButtonLive: false, powerWobble: false, powerPressedEarly: false, powerSkippedEarly: false,
          justReshuffled: false,
          pubReveal: null, fx: null, fxSeq: 0,
          firstWinner: null, firstDrawDone: false, firstDraw: null, wheel: null, dealtAt: 0,
          turnOrder: null, turnPos: 0,
          /* The Daily is the same test for everyone: memory aid off,
             whatever the player's own setting. */
          memoryAid: mode === "daily" ? false : settings.memoryAid !== false,
          pending: null, readySet: new Set(), readyResolve: null,
          statusText: "", prompts: {}, busy: false
        };
        players.forEach(p => { p.spy = new Set(); p.memory = new Set(); p.hand = []; p.out = false; });
        show("game");
        newRound(session);
      }

      function endSession() {
        const wasDaily = !!(G && G.daily);
        if (G && G.tutorial) {
          if (tutorialSavedState() !== "completed") saveTutorialState("skipped");
          tutorialExpect = null; tutorialTarget = null; localSnapPick = null;
          const hint = $("#tutorial-hint"); if (hint) hint.hidden = true;
          const exitBtn = $("#tutorial-exit"); if (exitBtn) exitBtn.hidden = true;
          const done = $("#tutorial-done-overlay"); if (done) done.classList.remove("open");
        }
        session++;
        G = null;
        /* Leaving a Daily game brings the player's own card pack
           and felt back (the daily colours only ever changed the
           body attributes, never their settings). */
        if (wasDaily) applyAppearance();
        $("#score-overlay").classList.remove("open");
        if (typeof cleanupOnline === "function") cleanupOnline();
        lobby = null;
        C = null;
      }
      $("#game-quit").addEventListener("click", () => {
        if (C && C.client) { try { C.client.publish(topic(C.code, "join"), JSON.stringify({ kind: "leave", clientId: C.clientId })); } catch (e) {} }
        if (lobby && lobby.client) { try { lobby.client.publish(topic(lobby.code, "lobby"), JSON.stringify({ type: "closed" })); } catch (e) {} }
        endSession(); updateDailyButton(); show("home");
      });
      $("#btn-play").addEventListener("click", () => {
        applyAppearance();
        $("#play-bots").value = String(settings.bots);
        $("#play-diff").value = settings.difficulty;
        $("#play-speed").value = String(settings.speed);
        setToggleValue($("#play-memory"), settings.memoryAid);
        show("playsetup");
      });
      $("#play-start").addEventListener("click", async () => {
        const nm = await askPlayerName("Who's playing?", "Choose the name for this practice game — it's the name shown at the table.");
        if (nm === null) return;
        settings.name = nm;
        settings.bots = parseInt($("#play-bots").value, 10);
        settings.difficulty = $("#play-diff").value;
        settings.speed = parseFloat($("#play-speed").value);
        settings.memoryAid = $("#play-memory").value === "on";
        settings.pack = $("#play-pack").value; settings.felt = $("#play-felt").value;
        applyAppearance();
        syncSettingsForm();
        endSession();
        const players = [{ name: settings.name, bot: false, conn: null }];
        pickBotNames(settings.bots, [settings.name]).forEach(name => players.push({ name, bot: true, conn: null }));
        startGameCommon(players, null, "local");
      });

      /* ---------- status / prompts ---------- */
      function announce(pub, actorIdx, actorMsg) {
        if (!G) return;
        G.statusText = pub;
        G.prompts = {};
        if (actorIdx !== null && actorIdx !== undefined && actorMsg) G.prompts[actorIdx] = actorMsg;
      }
      function displayStatusFor(i) {
        return (G.prompts && G.prompts[i]) || G.statusText;
      }

      /* ---------- wheel spinner: full turn order (every NON-Daily game) ----------
         There is no draw-a-card to go first any more — in practice
         or online. (The Daily skips the wheel entirely: its turn
         order is predefined from the date seed, stated on the
         Daily intro, and play goes straight into dealing.)
         A traditional coloured wheel with every player's
         name on it spins for 1st place; that player is removed from
         the wheel, the rest spin again for 2nd, and so on until the
         full turn order is decided. Every pick uses randomIndex()
         (crypto-grade, unbiased) at the moment of that spin. The
         whole sequence runs itself — once a player has entered
         their name and started the game they press nothing and
         just watch. Timing is set so the full sequence takes
         roughly 10–20 seconds in total (about 13s for 4 players,
         about 19s for 6), then the game begins as normal. The
         same rotations are sent to every guest, so all screens
         land together. */
      function ordinal(n) { return n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : n + "th"; }
      function turnOrderPos(idx) {
        if (!G || !G.turnOrder) return idx;
        const p = G.turnOrder.indexOf(idx);
        return p >= 0 ? p : idx;
      }
      async function runTurnOrderWheel(tok) {
        const n = G.players.length;
        const remaining = G.players.map((p, i) => i);
        const order = [];
        G.phase = "wheel";
        G.deck = shuffle(buildDeck()); // a deck on the table while the wheel spins
        // Hands-free from here: show the full wheel briefly so
        // everyone can take it in, then every spin runs itself.
        G.wheel = { winner: -1, winnerPos: -1, rotation: 0, durationMs: 0, startedAt: Date.now(), spinning: false, remaining: remaining.slice(), order: [], spinForPos: 1, intro: true };
        announce("Deciding the turn order with the wheel — just watch, no need to press anything…", null);
        G.players.forEach((pl, i) => { if (!pl.bot) G.prompts[i] = "Just watch — the wheel will spin by itself to decide the whole turn order."; });
        render(); broadcast();
        await new Promise(r => setTimeout(r, 1200));
        if (!alive(tok)) return;
        while (remaining.length > 1) {
          if (!alive(tok)) return;
          const pos = order.length + 1; // deciding 1st, then 2nd, …
          const winnerPos = randomIndex(remaining.length);
          const winner = remaining[winnerPos];
          const seg = 360 / remaining.length;
          const center = winnerPos * seg + seg / 2;
          const durationMs = 2300;
          const rotation = 360 * 3 + ((360 - center) % 360);
          G.wheel = { winner, winnerPos, rotation, durationMs, startedAt: Date.now(), spinning: true, remaining: remaining.slice(), order: order.slice(), spinForPos: pos };
          announce("Spinning the wheel for " + ordinal(pos) + " in the turn order…", null);
          G.players.forEach((pl, i) => { if (!pl.bot) G.prompts[i] = "The wheel is deciding who goes " + ordinal(pos) + "."; });
          render(); broadcast();
          await new Promise(r => setTimeout(r, durationMs + 120));
          if (!alive(tok)) return;
          G.wheel.spinning = false;
          order.push(winner);
          remaining.splice(winnerPos, 1);
          G.wheel.order = order.slice();
          G.wheel.remaining = remaining.slice();
          announce("The wheel landed on " + G.players[winner].name + " — " + ordinal(pos) + " in the turn order.", null);
          render(); broadcast();
          await new Promise(r => setTimeout(r, 650));
        }
        if (!alive(tok)) return;
        if (remaining.length === 1) order.push(remaining[0]); // last player takes the last place — no spin needed
        G.turnOrder = order.slice();
        G.turnPos = 0;
        G.firstWinner = order[0];
        G.firstDrawDone = true;
        G.wheel = { winner: order[0], winnerPos: 0, rotation: 0, durationMs: 0, startedAt: Date.now(), spinning: false, remaining: [], order: order.slice(), spinForPos: n, done: true };
        announce("Turn order decided: " + order.map(i => G.players[i].name).join(" → ") + ". " + G.players[order[0]].name + " goes first — dealing 4 cards each…", null);
        render(); broadcast();
        await new Promise(r => setTimeout(r, 2400)); // hold the finished order on screen to read it
        G.wheel = null;
      }
      /* Backwards-compatible name — all non-Daily games use the order wheel. */
      async function runFirstPlayerWheel(tok) { return runTurnOrderWheel(tok); }

      /* ---------- round setup ---------- */
      async function newRound(tok) {
        G.round++;
        if (G.round === 1 && G.daily) {
          /* Daily: no wheel screen or animation at all. The turn
             order was predefined from the date seed on the intro
             screen (dailyTurnOrder); adopt it as-is and go
             straight into dealing and the peek below. */
          G.turnOrder = (G.daily.turnOrder && G.daily.turnOrder.length === G.players.length)
            ? G.daily.turnOrder.slice()
            : G.players.map((p, i) => i);
          G.turnPos = 0;
          G.firstWinner = G.turnOrder[0];
          G.firstDrawDone = true;
          G.wheel = null;
        } else if (G.round === 1 && !G.firstDrawDone) {
          await runTurnOrderWheel(tok);
          if (!alive(tok)) return;
        }
        G.deck = shuffle(buildDeck());
        // The discard pile starts EMPTY by rule — no starter card is flipped.
        // It stays empty until the first player discards, and that card
        // starts the pile. The first player must therefore draw from the deck.
        G.discard = [];
        G.cambioCaller = null; G.finalTurns = 0;
        G.turnCounts = G.players.map(() => 0);
        G.reveal = new Set(); G.revealAll = false;
        G.drawn = null; G.pendingPower = null; G.powerStage = null;
        G.powerDeadline = null; G.powerUserIdx = null; G.powerTimedOut = false; G.powerPopupIdx = null; G.powerPopupPw = null; G.powerAwaitIdx = null;
        G.snap = null; G.lastDiscard = null; G.pending = null;
        G.justPlacedMap = {}; G.snapBanner = null; G.freeSnapPendingGive = null;
        G.powerButtonLive = false; G.powerWobble = false; G.powerPressedEarly = false; G.powerSkippedEarly = false;
        G.justReshuffled = false;
        G.pubReveal = null; G.fx = null; G.lastScore = null; G.revealViewer = 0;
        G.readySet = new Set();
        for (const p of G.players) {
          p.out = false; // anyone who went out last round rejoins with 4 fresh cards
          if (G.daily && G.round === 1 && p === G.players[0]) {
            /* Daily starting hand — slots are [top-left, top-right,
               bottom-left, bottom-right], and the bottom two are
               the ONLY known cards (the peek below shows slots 2
               and 3, and memory is seeded with exactly those).
               So the fun fact lives there and nowhere else:
               bottom-left is worth the first of today's two
               fact digits (a two-digit number, or a year's last
               two digits), bottom-right the second
               (0 = Joker worth 0, 1 = Ace worth 1, 2–9 that
               number card). The two cards are picked BY RANK
               (JOKER / A / 2–9), so face cards are ignored for
               the fact digits and a Jack, Queen or King can
               never serve as a known bottom card (nor can a
               10). Those two cards are taken
               out of the seeded shuffled deck first (first match
               for each digit, in deck order, so a repeated digit
               or a 0 can never be dealt away), then the top two
               are dealt as normal off the top of the same deck
               and stay unknown — they are not recorded, described
               or revealed anywhere. Still one ordinary 54-card
               deck — no duplicates — identical for everyone today. */
            const known = G.daily.digits.map(d => {
              const rank = d === 0 ? "JOKER" : d === 1 ? "A" : String(d);
              const at = G.deck.findIndex(c => c.rank === rank);
              return at >= 0 ? G.deck.splice(at, 1)[0] : G.deck.pop();
            });
            p.hand = [G.deck.pop(), G.deck.pop(), known[0], known[1]];
            /* Record the known bottom two only, for the result
               screen — never the unknown top two. */
            G.daily.startingLabels = [cardLabel(p.hand[2]), cardLabel(p.hand[3])];
            G.daily.startingValues = [p.hand[2].value, p.hand[3].value];
          } else {
            p.hand = [G.deck.pop(), G.deck.pop(), G.deck.pop(), G.deck.pop()];
          }
          p.memory = new Set([p.hand[2].id, p.hand[3].id]); // the two nearest cards
          p.spy = new Set();
        }
        G.dealtAt = Date.now();
        if (G.turnOrder && G.turnOrder.length === G.players.length) {
          // Later rounds rotate the start one place along the
          // wheel-decided order, then follow that same order round.
          G.turnPos = (G.round - 1) % G.players.length;
          G.starter = G.turnOrder[G.turnPos];
        } else {
          G.turnPos = (G.round - 1) % G.players.length;
          G.starter = G.turnPos;
        }
        G.turn = G.starter;
        G.phase = "peek";
        announce((G.daily ? "Daily #" + G.daily.number : "Round " + G.round) + ": everyone is memorising their two nearest cards.", null);
        G.players.forEach((p, i) => { if (!p.bot) G.prompts[i] = "Memorise your two nearest cards (bottom row), " + p.name + "."; });
        render();
        // wait until every human player is ready
        await new Promise(res => { G.readyResolve = res; checkReady(); });
        if (!alive(tok)) return;
        G.phase = "idle";
        announce(G.players[G.turn].name + " to start.", null);
        render();
        await runTurn(tok);
      }
      function checkReady() {
        if (!G || !G.readyResolve) return;
        const humans = G.players.map((p, i) => i).filter(i => !G.players[i].bot);
        if (humans.every(i => G.readySet.has(i))) { const r = G.readyResolve; G.readyResolve = null; r(); }
      }
      function submitReady(idx) {
        if (G && G.tutorial) { tutorialAction({ type: "ready" }); return; }
        if (!G || G.phase !== "peek") return;
        G.readySet.add(idx);
        render();
        checkReady();
      }

      /* ---------- action plumbing ----------
         Local clicks and remote messages both land here. */
      function act(idx) { return new Promise(res => { G.pending = { idx, res }; }); }
      function submitAction(idx, a) {
        if (!G || !a) return;
        if (G.tutorial) { tutorialAction(a); return; }
        if (a.type === "ready") { submitReady(idx); return; }
        /* Use power is pressable from the moment a power card is
           discarded — pressing it during the snap window ends
           that window early and starts the power. */
        if ((a.type === "usePower" || a.type === "skipPower") && G.powerButtonLive && idx === G.powerAwaitIdx) { pressPowerEarly(idx, a.type === "skipPower"); return; }
        if (G.phase === "snap" && a.type === "snapArm") { pokeSnapTimer(6000); return; }
        if (G.phase === "snap" && a.type === "snap") { handleSnapAttempt(idx, a.p, a.slot); return; }
        if (G.phase === "snap" && a.type === "give") { resolveGive(idx, a.slot); return; }
        /* Anytime snaps, outside the snap windows: handled on the
           spot, without disturbing whoever the game is waiting on. */
        if (a.type === "snapArm") return; // arming is client-local outside a snap window
        if (a.type === "give" && G.freeSnapPendingGive && G.freeSnapPendingGive.idx === idx) { resolveFreeGive(idx, a.slot); return; }
        if (a.type === "snap" && (freeSnapAvailableFor(idx) || idx === G.cambioCaller)) { handleFreeSnapAttempt(idx, a.p, a.slot); return; }
        if (G.pending && G.pending.idx === idx) {
          const r = G.pending.res; G.pending = null; r(a);
        }
      }
      function takeover(idx) {
        if (G && G.pending && G.pending.idx === idx) {
          const r = G.pending.res; G.pending = null; r({ type: "takeover" });
        }
      }

      /* ---------- turn engine ---------- */
      async function runTurn(tok) {
        if (!alive(tok)) return;
        const p = G.players[G.turn];
        if (p.out) { await finishTurn(tok); return; } // out players take no turns — they spectate
        // Count this player's own turns this round — the fast-win
        // achievements (win in less than 5 / 4 / 3 turns) are read
        // from turnCounts[0] when the round ends. A turn where the
        // player calls Cambio counts: it runs through here too.
        if (!G.turnCounts) G.turnCounts = G.players.map(() => 0);
        G.turnCounts[G.turn] = (G.turnCounts[G.turn] || 0) + 1;
        render();
        if (p.bot) await botTurn(tok, G.turn);
        else await humanTurn(tok, G.turn);
        if (!alive(tok)) return;
        await finishTurn(tok);
      }

      async function finishTurn(tok) {
        if (!alive(tok)) return;
        if (G.lastDiscard) { await snapWindow(tok); if (!alive(tok)) return; G.lastDiscard = null; }
        /* Only one player still in? The round is theirs — everyone
           else has gone out (or Cambio has run its course). */
        if (G.players.filter(p => !p.out).length <= 1) { endRound(); return; }
        if (G.cambioCaller !== null && G.turn !== G.cambioCaller) {
          G.finalTurns--;
          if (G.finalTurns <= 0) { endRound(); return; }
        }
        await wait(700); // a beat between turns so the last move can be followed
        if (!alive(tok)) return;
        /* Advance to the next player who is still in the round —
           out players are skipped and just spectate. */
        const nP = G.players.length;
        if (G.turnOrder && G.turnOrder.length) {
          let steps = 0;
          do { G.turnPos = ((G.turnPos || 0) + 1) % nP; steps++; } while (steps < nP && G.players[G.turnOrder[G.turnPos]].out);
          G.turn = G.turnOrder[G.turnPos];
        } else {
          let steps = 0;
          do { G.turn = (G.turn + 1) % nP; steps++; } while (steps < nP && G.players[G.turn].out);
        }
        await runTurn(tok);
      }

      async function humanTurn(tok, idx) {
        const p = G.players[idx];
        G.phase = "chooseSource";
        const topDisc = G.discard[G.discard.length - 1];
        announce(p.name + " is taking their turn.", idx,
          "Your turn. Tap the draw pile to pick up face down" +
          (topDisc ? ", or tap the " + cardLabel(topDisc) + " on the discard pile to take it instead — everyone will see you take it" : "") +
          (G.cambioCaller === null ? " — or call Cambio instead." : "."));
        render();
        let a = await act(idx);
        if (!alive(tok)) return;
        if (a.type === "takeover") { await botTurn(tok, idx); return; }
        if (a.type === "cambio" && G.cambioCaller === null) { callCambio(idx); await wait(950); return; }

        if (a.type === "drawDiscard" && G.discard.length) {
          // Taking from the discard pile is public: everyone sees the card,
          // knows it's now in this player's hand, and can snap it later if
          // its rank lands face up again. You must swap it in.
          G.drawn = G.discard.pop();
          G.drawnFrom = "discard";
          G.phase = "chooseSwap";
          announce(p.name + " picks up the " + cardLabel(G.drawn) + " from the discard pile — everyone saw it, so everyone knows they have it.", idx,
            "You picked up the " + cardLabel(G.drawn) + " from the discard pile — the whole table saw it and can snap it off you later. Tap one of your cards to swap it in.");
          if (idx === 0) blip(560);
          render();
        } else {
          G.drawn = drawFromDeck(); G.drawnFrom = "deck";
          G.phase = "chooseSwap";
          const reshNote = G.justReshuffled ? " The draw pile had run out, so the cards under the top discard were shuffled into a new draw pile — the top discard stayed put." : "";
          G.justReshuffled = false;
          announce(p.name + " draws a card from the deck." + reshNote, idx,
            p.hand.filter(Boolean).length === 0
              ? "You drew the " + cardLabel(G.drawn) + "." + reshNote + " You have no cards, so this is your held card: keep it as your only card with the button below, or put it straight on the discard pile (tap the discard pile or the button below) and stay on 0 cards."
              : "You drew the " + cardLabel(G.drawn) + "." + reshNote + " You don't have to swap it in — if it isn't as good as the cards you're holding, put it straight on the discard pile (tap the discard pile or the button below). Or tap one of your cards to swap it in.");
          if (idx === 0) blip(520);
          render();
        }
        /* 0-card pickup from the DISCARD pile: with no cards
           there is nothing to swap with, and a discard-pile
           pickup must be kept anyway — so it goes straight into
           the hand as the player's only card and the turn ends,
           no swap tap asked for. (A DRAW-pile pickup at 0 cards
           is different: it stays as the held card and the player
           makes the usual keep-or-discard choice below.) */
        if (G.drawn && G.drawnFrom === "discard" && p.hand.filter(Boolean).length === 0) {
          keepDrawnCardInEmptyHand(idx);
          await wait(900);
          if (!alive(tok)) return;
          G.phase = "idle";
          render();
          return;
        }
        a = await act(idx);
        if (!alive(tok)) return;
        if (a.type === "takeover") {
          const d = botResolveDrawn(idx);
          if (d) await botPower(tok, idx, powerOf(d));
          return;
        }
        /* 0-card keep: the player pressed "Keep it as your only
           card" for a held draw-pile card, or their hand is empty
           so no swap is possible (a swap tap, or any action at
           all on a discard-pile pickup, which must be kept) —
           the picked-up card goes straight into the hand as
           their only card and the turn ends. A "discard" action
           on a draw-pile card is NOT caught here: it falls
           through to the throw-away branch below, so the player
           stays on 0 cards, exactly as they chose. */
        if (G.drawn && p.hand.filter(Boolean).length === 0 && (a.type === "keepOnly" || a.type === "swap" || G.drawnFrom === "discard")) {
          keepDrawnCardInEmptyHand(idx);
          G.phase = "idle";
          render();
          return;
        }
        let discarded = null;
        if (a.type === "swap") {
          discarded = doSwap(idx, a.slot);
        } else if (G.drawnFrom === "discard") {
          // A card taken from the discard pile must be swapped in — if the
          // player tried to throw it away, swap it for their worst known card.
          const w = worstKnown(p);
          discarded = doSwap(idx, w ? w.slot : 0);
        } else {
          const c = G.drawn; G.drawn = null;
          discardCard(idx, c);
          discarded = c;
          announce(p.name + " throws away the " + cardLabel(c) + ".", idx, "You threw away the " + cardLabel(c) + ".");
          render();
        }
        if (!alive(tok)) return;
        await maybePower(tok, idx, discarded);
        G.phase = "idle";
        render();
      }

      /* A power triggers whenever a Jack, Queen or King is discarded
         face up in the middle. With three or more players using it
         is MANDATORY: there is no use-it-or-skip-it choice. In a
         one-versus-one game (two players) it is OPTIONAL: the
         player chooses with Use power / Do not use power. First,
         though, the table gets a snap window of about 4 seconds on
         the card that just landed (the snap window's normal
         length), which also gives the player who discarded it a
         moment to think. Only when that window closes does the
         power decision happen. */
      async function snapBeforePower(tok, idx, card) {
        if (!G.lastDiscard) return alive(tok);
        const p = G.players[idx];
        G.phase = "idle";
        if (isHeadsUpGame()) {
          announce(p.name + " discarded the " + cardLabel(card) + " — in one-versus-one its power is optional. First, a few seconds for snaps…", idx,
            "The " + cardLabel(card) + "'s power is optional in one-versus-one — you can use it or skip it. First, a few seconds for the table to snap. The Use power button is already live: press it (or Do not use power) as soon as you're ready and the snap window ends.");
        } else {
          announce(p.name + " discarded the " + cardLabel(card) + " — its power must be used. First, a few seconds for snaps…", idx,
            "The " + cardLabel(card) + "'s power is mandatory — there's no skipping it. First, a few seconds for the table to snap. The Use power button is already live: press it as soon as you're ready and the snap window ends.");
        }
        render();
        await snapWindow(tok);
        if (G && G.lastDiscard) G.lastDiscard = null;
        return alive(tok);
      }
      async function maybePower(tok, idx, discarded) {
        const pw = powerOf(discarded);
        if (!pw) return;
        const human = !G.players[idx].bot;
        /* For a human, the Use power button goes LIVE the moment
           the power card lands — before the snap window even
           starts. Pressing it during the window ends the window
           early (pressPowerEarly) and the power starts at once. */
        if (human) {
          G.pendingPower = pw;
          G.powerAwaitIdx = idx;
          G.powerUserIdx = idx;
          G.powerPopupIdx = idx;
          G.powerPopupPw = pw;
          G.powerStage = "awaitUse";
          G.powerPressedEarly = false;
          G.powerSkippedEarly = false;
          G.powerButtonLive = true;
        }
        if (!(await snapBeforePower(tok, idx, discarded))) { if (G) { G.pendingPower = null; G.powerButtonLive = false; } return; }
        if (!alive(tok)) return;
        if (G.players[idx].out) {
          /* The discarder picked up a 7th card with a failed snap
             during the window — they're out, so no power. */
          G.pendingPower = null; G.powerStage = null; G.powerAwaitIdx = null;
          G.powerDeadline = null; G.powerUserIdx = null; G.powerTimedOut = false;
          G.powerPopupIdx = null; G.powerPopupPw = null; G.powerButtonLive = false; G.powerWobble = false;
          announce(G.players[idx].name + " is out of the round, so the power goes unused.", idx,
            "You're out of this round — the power goes unused and you just watch from here.");
          G.phase = "idle";
          render(); broadcast();
          return;
        }
        /* Human players must press the "Use power" button next to
           their cards before any card tap counts as using the power.
           Until they do, the game sits in powerReady: cards are not
           tappable for the power at all, so a tap made too early —
           during the snap window — can never fire the power or be
           mistaken for one. Bots skip the button and fire as before
           (botPower handles them separately). */
        if (human) {
          G.powerButtonLive = false;
          G.phase = "powerReady";
          const pwName = pw === "king" ? "King" : pw === "queen" ? "Queen" : "Jack";
          const optional = isHeadsUpGame();
          let pressed = !!G.powerPressedEarly;
          let skipped = !!G.powerSkippedEarly;
          if (!pressed && !skipped) {
            /* Not pressed during the snap window: the button now
               WOBBLES and highlights as a last call — and if it
               still isn't pressed within a short moment, it is
               pressed automatically and the usual 10-second power
               countdown starts from there. */
            G.powerWobble = true;
            if (optional) {
              announce(G.players[idx].name + "'s " + pwName + " power is ready — in one-versus-one they can use it or skip it.", idx,
                "Your " + pwName + " power is ready. Powers are optional in one-versus-one: press Use power next to your cards to use it, or Do not use power to skip it — if you press neither, Use power presses itself in a moment.");
            } else {
              announce(G.players[idx].name + "'s " + pwName + " power is ready — Use power is about to start on its own.", idx,
                "Your " + pwName + " power is ready. Press the Use power button next to your cards now — if you don't, it presses itself in a moment and the 10 seconds start.");
            }
            render(); broadcast();
            let wobbleTimer = setTimeout(() => {
              if (G && G.pending && G.pending.idx === idx) {
                const r = G.pending.res; G.pending = null; r({ type: "powerAutoPress" });
              }
            }, 1500 * effectiveSpeed());
            const a = await act(idx);
            clearTimeout(wobbleTimer);
            G.powerWobble = false;
            if (!alive(tok)) return;
            if (a.type === "takeover") { G.pendingPower = null; G.powerStage = null; G.powerAwaitIdx = null; G.powerPopupIdx = null; G.powerPopupPw = null; G.powerUserIdx = null; G.powerButtonLive = false; await botPower(tok, idx, pw); return; }
            if (a.type === "skipPower" && optional) skipped = true;
            else pressed = true; // a manual Use power press, or the automatic one
          } else if (pressed) {
            announce(G.players[idx].name + "'s " + pwName + " power is ready.", idx,
              "Your " + pwName + " power is ready — you pressed Use power during the snap window, so it starts straight away.");
            render(); broadcast();
          }
          if (!alive(tok)) return;
          G.powerAwaitIdx = null;
          if (skipped) {
            announce(G.players[idx].name + " chooses not to use the " + pwName + " power — play moves on.", idx,
              "You chose not to use the " + pwName + " power — play moves on.");
            G.pendingPower = null; G.powerStage = null;
            G.powerDeadline = null; G.powerUserIdx = null; G.powerTimedOut = false;
            G.powerPopupIdx = null; G.powerPopupPw = null;
            G.phase = "idle";
            render(); broadcast();
            return;
          }
          /* Pressing Use power starts a 10-second countdown,
             shown translucently over the button. The player has
             those 10 seconds to finish using the power; if the
             time runs out, the power goes unused and play moves
             on (awaitTarget enforces the deadline). A King is the
             one exception: it is two powers in one (look, then
             swap), so runPower restarts the countdown when the
             swap half begins — each half gets its own 10 seconds. */
          G.powerDeadline = Date.now() + 10000;
          G.powerTimedOut = false;
          render(); broadcast();
        }
        await runPower(tok, idx, pw);
        if (G.powerTimedOut) {
          announce(G.players[idx].name + " ran out of time — the " + (pw === "king" ? "King" : pw === "queen" ? "Queen" : "Jack") + " power goes unused and play moves on.", idx,
            "Time's up — the power goes unused and play moves on.");
          render(); broadcast();
        }
        G.pendingPower = null; G.powerStage = null; G.powerAwaitIdx = null;
        G.powerDeadline = null; G.powerUserIdx = null; G.powerTimedOut = false;
        G.powerPopupIdx = null; G.powerPopupPw = null;
      }

      function botResolveDrawn(idx) {
        const p = G.players[idx];
        if (!G.drawn) return null;
        /* 0-card bot with a held card: a discard-pile pickup must
           be kept; a draw-pile card gets the usual choice — keep
           it as the only card when it's a good one, otherwise
           throw it straight away and stay on 0 cards. */
        if (p.hand.filter(Boolean).length === 0) {
          if (G.drawnFrom === "discard" || G.drawn.value <= diffCfg().gambleMax) {
            keepDrawnCardInEmptyHand(idx);
            G.phase = "idle";
            render();
            return null;
          }
          const c0 = G.drawn; G.drawn = null; discardCard(idx, c0);
          G.phase = "idle";
          render();
          return c0;
        }
        const worst = worstKnown(p);
        let slot = (worst && G.drawn.value < worst.card.value) ? worst.slot : -1;
        // Same early-learning preference as a normal bot turn:
        // swap into an unknown slot to learn the card that flips
        // face up onto the pile.
        const unkSlotR = randomSlot(p, card => !knowsCard(p, card), botStream(idx));
        if (unkSlotR >= 0 && G.drawn.value <= 6 && gameRandom(botStream(idx)) < diffCfg().learnChance) slot = unkSlotR;
        if (isRedKing(G.drawn) && slot < 0) slot = safeBotDiscardSlot(p, -1, botStream(idx)); // never throw away a drawn red King
        if (slot >= 0) slot = safeBotDiscardSlot(p, slot, botStream(idx)); // and never swap a red King out either
        let discarded;
        if (slot >= 0) discarded = doSwap(idx, slot);
        else { const c = G.drawn; G.drawn = null; discardCard(idx, c); discarded = c; }
        G.phase = "idle";
        render();
        return discarded;
      }

      /* Wait for a valid card target from a player. The Cambio caller's
         cards are immune and can never be chosen. */
      async function awaitTarget(tok, idx, valid) {
        while (alive(tok)) {
          /* 10-second power countdown: if the deadline set when
             Use power was pressed passes while waiting for a
             target, the wait ends and the power goes unused. */
          let timer = null;
          if (G.powerDeadline) {
            const rem = G.powerDeadline - Date.now();
            if (rem <= 0) { G.powerTimedOut = true; return null; }
            timer = setTimeout(() => {
              if (G && G.pending && G.pending.idx === idx) {
                const r = G.pending.res; G.pending = null; r({ type: "powerTimeout" });
              }
            }, rem);
          }
          const a = await act(idx);
          if (timer) clearTimeout(timer);
          if (!alive(tok)) return null;
          if (a.type === "powerTimeout") { G.powerTimedOut = true; return null; }
          if (a.type === "takeover") return null;
          if (a.type !== "target") continue;
          const card = G.players[a.p] && G.players[a.p].hand[a.slot];
          if (!card) continue;
          if (valid && !valid(a.p, a.slot, card)) continue;
          return a;
        }
        return null;
      }

      /* Knowledge follows the card, by card id. Each player's
         knowledge lives in two sets: memory (cards they know in
         their OWN hand) and spy (cards they know in OTHER hands).
         When a card changes hands, BOTH sides must be updated:
         the receiver's knowledge moves spy -> memory (enterHand),
         and the giver's knowledge moves memory -> spy (leaveHand).
         The old code only did the receiver's half — so a card a
         player knew and then swapped away silently dropped out of
         their memory aid, even though they still knew exactly what
         it was and where it had gone. */
      function enterHand(p, card) {
        if (p.spy.has(card.id)) { p.spy.delete(card.id); p.memory.add(card.id); }
      }
      function leaveHand(p, card) {
        if (p.memory.has(card.id)) { p.memory.delete(card.id); p.spy.add(card.id); }
      }
      function swapTwoCards(pa, sa, pb, sb) {
        const A = G.players[pa], B = G.players[pb];
        const ca = A.hand[sa], cb = B.hand[sb];
        if (!ca || !cb) return;
        A.hand[sa] = cb; B.hand[sb] = ca;
        leaveHand(A, ca); leaveHand(B, cb);
        enterHand(A, cb); enterHand(B, ca);
      }

      async function runPower(tok, idx, pw) {
        const p = G.players[idx];
        G.pendingPower = pw;
        G.phase = "powerTarget";
        const immune = tp => (G.cambioCaller !== null && tp === G.cambioCaller) || !!(G.players[tp] && G.players[tp].out);

        if (pw === "queen" || pw === "king") {
          G.powerStage = "look";
          announce(p.name + " is using a power.", idx,
            pw === "queen" ? "Queen: tap any one card on the table to look at it."
                           : "King: first, tap any one card on the table to look at it.");
          render();
          const t = await awaitTarget(tok, idx, tp => !immune(tp));
          if (!t) { G.pendingPower = null; G.powerStage = null; return; }
          const card = G.players[t.p].hand[t.slot];
          if (t.p === idx) p.memory.add(card.id); else p.spy.add(card.id);
          // The whole table sees WHICH card is being looked at — it is
          // lifted and highlighted while examined — but only the
          // player using the power sees its face.
          setFx("look", { p: t.p, slot: t.slot }, null, 2800);
          announce(p.name + " looks at " + (t.p === idx ? "one of their own cards." : "one of " + G.players[t.p].name + "'s cards."), idx,
            (t.p === idx ? "That card of yours is" : G.players[t.p].name + " has") + " the " + cardLabel(card) + ".");
          await privateReveal(tok, idx, t.p, t.slot, card);
          if (!alive(tok)) return;
          if (pw === "queen") { G.pendingPower = null; G.powerStage = null; return; }
        }

        if (pw === "jack" || pw === "king") {
          /* A King is TWO powers in one: the Queen's look, then the
             Jack's swap. The single 10-second countdown started at
             Use power would otherwise be mostly eaten by the look
             (choosing a card, then the ~3-second reveal while it is
             held up), leaving the player no real time to pick the
             two swap cards — the swap half timed out and was lost.
             So when a King moves on to its swap half, the countdown
             restarts: the swap gets its own full 10 seconds, exactly
             as if a Jack had just been played. */
          if (pw === "king" && G.powerDeadline) { G.powerDeadline = Date.now() + 10000; G.powerTimedOut = false; }
          G.powerStage = "swapFirst";
          announce(p.name + " is using a power.", idx, "Now swap any two cards on the table — they do NOT have to include your own cards; you could swap two other players' cards. Tap the first card.");
          if (pw === "jack") { G.prompts[idx] = "Jack: swap any two cards on the table — they don't have to include your own. Tap the first card."; }
          render();
          const t1 = await awaitTarget(tok, idx, tp => !immune(tp));
          if (!t1) { G.pendingPower = null; G.powerStage = null; return; }
          G.powerStage = "swapSecond";
          announce(p.name + " is using a power.", idx, "Now tap the second card to swap it with — it can belong to anyone at the table (except the Cambio caller, whose cards are immune).");
          render();
          const t2 = await awaitTarget(tok, idx, (tp, slot) => !immune(tp) && !(tp === t1.p && slot === t1.slot));
          if (!t2) { G.pendingPower = null; G.powerStage = null; return; }
          swapTwoCards(t1.p, t1.slot, t2.p, t2.slot);
          // Both swapped cards are highlighted as they change places,
          // so the whole table can follow exactly which pair swapped.
          setFx("swap", { p: t1.p, slot: t1.slot }, { p: t2.p, slot: t2.slot }, 1700);
          const ownerName = pi => pi === idx ? "their own" : G.players[pi].name + "'s";
          announce(p.name + " swaps " + (t1.p === t2.p
            ? "two of " + ownerName(t1.p) + " cards."
            : "one of " + ownerName(t1.p) + " cards with one of " + ownerName(t2.p) + " cards."), idx,
            "Two cards have been swapped — watch the highlighted pair.");
          render();
          await wait(1350);
        }
        G.pendingPower = null; G.powerStage = null;
      }

      /* Show a card to ONE player only — never on anyone else's screen. */
      async function privateReveal(tok, viewerIdx, ownerIdx, slot, card, holdForDecision) {
        const viewer = G.players[viewerIdx];
        if (viewer && !viewer.bot) {
          // Show the card to that one player only: on the host's own
          // screen when the viewer is the host, or in that guest's
          // personal view (broadcast filters by revealViewer) when
          // the viewer is a remote guest. Never to anyone else.
          G.revealViewer = viewerIdx;
          G.reveal = new Set([card.id]);
          render();
          broadcast();
          if (!holdForDecision) { await wait(3300); G.reveal = new Set(); G.revealViewer = 0; render(); broadcast(); }
        } else if (!holdForDecision) {
          await wait(1500);
        }
      }
      function clearLocalReveal() { G.reveal = new Set(); }

      /* 0-card pickup: a player whose hand is empty has nothing
         to swap with. A card taken from the DISCARD pile goes
         straight into their hand as their only card and stays
         there — a discard-pile pickup must be kept, as normal.
         A card DRAWN from the draw pile is their held card: they
         make the usual keep-or-discard choice, and this helper
         is the "keep" half — it puts the held card into their
         hand as their only card. Keeping a card means nothing
         is discarded, so no power triggers and no snap window
         opens on a replaced card — the turn just ends. The kept
         card counts in their score (a red King taken from the
         discard pile leaves them on −1, not 0). The card fills
         the first empty slot if the hand still has its (now
         empty) slots, otherwise it is pushed, so the hand's
         layout on the table does not change. */
      function keepDrawnCardInEmptyHand(playerIdx) {
        const p = G.players[playerIdx];
        if (!G.drawn || p.hand.filter(Boolean).length !== 0) return null;
        const inCard = G.drawn, fromDiscard = G.drawnFrom === "discard";
        let slot = p.hand.indexOf(null);
        if (slot >= 0) p.hand[slot] = inCard;
        else { p.hand.push(inCard); slot = p.hand.length - 1; }
        markPlaced(playerIdx, slot, inCard); // highlight the slot it landed in for 1.5s, for the whole table
        p.memory.add(inCard.id);
        p.spy.delete(inCard.id);
        // A card taken from the discard pile was seen by the whole
        // table — everyone now knows that player holds it.
        if (fromDiscard) notePublicCard(inCard, playerIdx);
        G.drawn = null;
        G.phase = "idle";
        if (fromDiscard) {
          announce(p.name + " has no cards, so the " + cardLabel(inCard) + " from the discard pile goes straight into their hand as their only card.", playerIdx,
            "You had no cards to swap with, so the " + cardLabel(inCard) + " goes straight into your hand as your only card — it counts in your score.");
        } else {
          announce(p.name + " has no cards, so the card they drew goes straight into their hand as their only card.", playerIdx,
            "You had no cards to swap with, so the " + cardLabel(inCard) + " you drew goes straight into your hand as your only card — it counts in your score.");
        }
        render();
        return inCard;
      }

      function doSwap(playerIdx, slot) {
        const p = G.players[playerIdx];
        const old = p.hand[slot];
        if (!old || !G.drawn) return;
        const inCard = G.drawn, fromDiscard = G.drawnFrom === "discard";
        p.hand[slot] = G.drawn;
        markPlaced(playerIdx, slot, inCard); // highlight the slot it landed in for 1.5s, for the whole table
        p.memory.add(G.drawn.id);
        p.spy.delete(G.drawn.id);
        p.memory.delete(old.id);
        // A card taken from the discard pile was seen by the whole
        // table — everyone now knows that player holds it.
        if (fromDiscard) notePublicCard(inCard, playerIdx);
        G.drawn = null;
        G.phase = "idle";
        discardCard(playerIdx, old);
        announce(p.name + " swaps a card; the " + cardLabel(old) + " goes on the pile.", playerIdx,
          "Swapped. The " + cardLabel(old) + " goes on the pile.");
        render();
        return old;
      }

      function discardCard(playerIdx, card) {
        G.discard.push(card);
        G.lastDiscard = { card, by: playerIdx };
        if (playerIdx === 0) blip(330);
      }

      function drawFromDeck() {
        if (!G.deck.length) {
          // Reshuffle the discard pile into a new draw pile, keeping its
          // top card in place. With an empty (or single-card) discard —
          // possible now the pile starts empty — there is nothing to
          // reshuffle, so just take what is there.
          if (G.discard.length <= 1) {
            const only = G.discard.pop();
            return only || null;
          }
          const top = G.discard.pop();
          const recycled = G.discard.slice();
          G.deck = shuffle(G.discard);
          G.discard = top ? [top] : [];
          G.justReshuffled = true; // callers mention it: the top discard stayed put, play carries on
          // The recycled cards are back in the deck in unknown places —
          // nobody can know where they are any more, so every player's
          // knowledge of them is wiped (even a Hard bot's memory).
          recycled.forEach(rc => G.players.forEach(p => { p.memory.delete(rc.id); p.spy.delete(rc.id); }));
        }
        return G.deck.pop();
      }

      function callCambio(idx) {
        G.cambioCaller = idx;
        G.finalTurns = G.players.length - 1;
        G.drawn = null;
        G.phase = "idle";
        announce(G.players[idx].name + " calls CAMBIO! Everyone else gets one last turn.", null);
        blip(760);
        render();
      }

      /* ---------- snapping ----------
         At any point a player can snap a card — their own or an
         opponent's — onto the face-up card if the rank matches.
         Snapping an opponent's card means giving that opponent
         one of your own cards as a penalty. The Cambio caller's
         cards are immune. A wrong attempt just doesn't count
         (and you can't try again until the next card lands). */
      function snapTarget() { return G.discard[G.discard.length - 1]; }
      function noteTo(idx, msg) { if (G) G.prompts[idx] = msg; }

      /* Just-placed highlight: a card that has just been picked up
         and put down into a hand is marked in the exact slot it
         landed in for 1.5 seconds, on every player's screen, so
         it can be tracked by players with good memory. */
      function markPlaced(pIdx, slot, card) {
        if (!G || !card || slot === null || slot === undefined || slot < 0) return;
        if (!G.justPlacedMap) G.justPlacedMap = {};
        const key = pIdx + "-" + slot;
        const rec = { cardId: card.id, until: Date.now() + 1500 };
        G.justPlacedMap[key] = rec;
        setTimeout(() => {
          if (G && G.justPlacedMap && G.justPlacedMap[key] === rec) {
            delete G.justPlacedMap[key];
            render(); broadcast();
          }
        }, 1600);
      }
      function isJustPlaced(pIdx, slot, card) {
        if (!G || !G.justPlacedMap || !card) return false;
        const rec = G.justPlacedMap[pIdx + "-" + slot];
        return !!(rec && rec.cardId === card.id && Date.now() < rec.until);
      }
      /* Comic SNAP! burst on the space a snapped card came from:
         shown once per snap, for about a second and a half. */
      function setSnapBanner(pIdx, slot) {
        if (!G) return;
        G.snapBannerSeq = (G.snapBannerSeq || 0) + 1;
        const b = { p: pIdx, slot, seq: G.snapBannerSeq, until: Date.now() + 1500 };
        G.snapBanner = b;
        setTimeout(() => {
          if (G && G.snapBanner === b) { G.snapBanner = null; render(); broadcast(); }
        }, 1600);
      }
      function activeSnapBanner() {
        return (G && G.snapBanner && Date.now() < G.snapBanner.until) ? G.snapBanner : null;
      }
      /* Snapping at ANY point: outside the dedicated snap windows,
         a player may still snap whenever there is a face-up card
         in the middle — including while another player is waiting
         to draw or use a power. The exceptions are the moments a
         player's own card tap already means something else: the
         turn player choosing which card to swap, and the power
         user choosing a power target. The Cambio caller may never
         snap (checked by callers / the handlers themselves). */
      /* Six-card limit: a player whose hand reaches SEVEN cards
         (only ever via a failed-snap penalty) is OUT of the round
         — greyed out under an OUT! stamp, no turns, no snaps, no
         being targeted; they spectate the rest of the round. */
      function checkOut(idx) {
        const p = G && G.players[idx];
        if (p && !p.out && p.hand.filter(Boolean).length >= 7) { p.out = true; return true; }
        return false;
      }
      function freeSnapAvailableFor(idx) {
        if (!G || G.tutorial || !G.discard.length) return false;
        if (G.players[idx] && G.players[idx].out) return false;
        if (G.phase === "snap") return false;
        const ok = ["chooseSource", "chooseSwap", "bot", "idle", "powerReady", "powerTarget"];
        if (ok.indexOf(G.phase) < 0) return false;
        if (idx === G.cambioCaller) return false;
        if (G.phase === "chooseSwap" && idx === G.turn) return false;
        if (G.phase === "powerTarget" && idx === G.powerUserIdx) return false;
        return true;
      }

      /* The failed-snap penalty: draw a card from the draw pile and
         place it face down in the snapper's hand (filling an empty
         slot if they have one). It is deliberately NOT added to
         their memory or spy sets — they may not look at it, so it
         stays completely unknown to them, like a card never peeked. */
      function drawSnapPenalty(idx) {
        const p = G.players[idx];
        const card = drawFromDeck();
        G.justReshuffled = false; // a penalty draw reshuffles quietly — the turn's own draw reports it
        if (!card) return null;
        const empty = p.hand.indexOf(null);
        if (empty >= 0) { p.hand[empty] = card; markPlaced(idx, empty, card); }
        else { p.hand.push(card); markPlaced(idx, p.hand.length - 1, card); }
        return card;
      }

      function handleSnapAttempt(idx, tp, slot) {
        const snap = G.snap;
        if (!snap || snap.pendingGive) return;
        /* A bot gets one attempt per window, but a HUMAN who fails
           is never locked out — they can try another snap straight
           away (the failed set only throttles the bots). */
        if (G.players[idx].bot && snap.failed.has(idx)) return;
        if (idx === 0) localSnapPick = null;
        if (idx === G.cambioCaller) {
          noteTo(idx, "You called Cambio — you can't snap any cards now. Just sit tight until the round ends.");
          render();
          return;
        }
        if (G.players[idx].out) {
          noteTo(idx, "You're out of this round — no more snapping. Just watch from here, or leave the table.");
          render();
          return;
        }
        if (tp === G.cambioCaller) {
          noteTo(idx, G.players[tp].name + " called Cambio — their cards are immune and can't be snapped.");
          render();
          return;
        }
        const target = snapTarget();
        if (!target) return;
        const owner = G.players[tp];
        const card = owner.hand[slot];
        if (!card) return;
        if (owner.out) {
          noteTo(idx, owner.name + " is out of this round — their cards can't be snapped.");
          render();
          return;
        }
        if (card.rank !== target.rank) {
          // FAILED SNAP: the card is turned over for the whole table
          // to see, then goes back face down to its owner — so now
          // EVERYONE knows what it is (owner remembers it as theirs;
          // everyone else notes it in that player's hand). The player
          // who attempted the snap takes a penalty card from the draw
          // pile: face down, and they may NOT look at it.
          snap.failed.add(idx);
          owner.memory.add(card.id);
          notePublicCard(card, tp);
          const pr = { id: card.id, until: Date.now() + 2400 * effectiveSpeed() };
          G.pubReveal = pr;
          setTimeout(() => { if (G && G.pubReveal === pr) { G.pubReveal = null; render(); } }, 2450 * effectiveSpeed());
          const pen = drawSnapPenalty(idx);
          const wentOut = !!pen && checkOut(idx);
          if (idx === 0) blip(220);
          announce(
            G.players[idx].name + " tries to snap " + (tp === idx ? "their own card" : owner.name + "'s card") +
            " — it's turned over: the " + cardLabel(card) + ", not a " + target.rank + "! It goes back to " + owner.name +
            ", and " + G.players[idx].name + " takes a penalty card from the draw pile, face down." + (pen ? "" : " (The draw pile was empty, so no penalty card.)") +
            (wentOut ? " That penalty was their 7th card — " + G.players[idx].name + " is OUT of this round! They just watch from here." : ""),
            idx,
            wentOut
              ? "Your snap missed — that card was the " + cardLabel(card) + ", not a " + target.rank + ", and the penalty card was your 7th card. You're OUT of this round: your cards are greyed out and you just spectate from here (or leave the table)."
              : "Your snap missed — that card was the " + cardLabel(card) + ", not a " + target.rank + ". It goes back to " + owner.name +
                ", everyone saw it, and you take a penalty card from the draw pile. It stays face down — you can't look at it. You can try another snap straight away if you want to."
          );
          render();
          pokeSnapTimer(3600); // leave time for the table to take in the turned-over card
          return;
        }
        owner.hand[slot] = null;
        G.discard.push(card);
        G.lastSnapId = card.id; G.lastSnapAt = Date.now();
        owner.memory.delete(card.id);
        setSnapBanner(tp, slot);
        if (idx === 0) blip(880);
        if (tp === idx) {
          announce(G.players[idx].name + " snaps their own " + cardLabel(card) + "!", idx,
            "Snap! Your " + cardLabel(card) + " matches — it's gone.");
          render();
          pokeSnapTimer(2900);
        } else {
          announce(G.players[idx].name + " snaps " + owner.name + "'s " + cardLabel(card) + "!", null);
          render();
          if (G.players[idx].bot) {
            givePenaltyCard(idx, tp, slot);
            pokeSnapTimer(2900);
          } else {
            snap.pendingGive = { idx, tp, slot };
            noteTo(idx, "You snapped " + owner.name + "'s card! Now tap one of YOUR cards to give to " + owner.name + " as a penalty.");
            render();
            pokeSnapTimer(6000);
          }
        }
      }

      function givePenaltyCard(fromIdx, toIdx, toSlot) {
        const from = G.players[fromIdx], to = G.players[toIdx];
        const worst = worstKnown(from);
        const slot = worst ? worst.slot : randomSlot(from, () => true, botStream(fromIdx));
        if (slot < 0) return;
        const given = from.hand[slot];
        from.hand[slot] = null;
        to.hand[toSlot] = given;
        markPlaced(toIdx, toSlot, given);
        leaveHand(from, given);
        enterHand(to, given);
        announce(G.players[fromIdx].name + " gives " + to.name + " a card as a penalty.", fromIdx,
          "You gave " + to.name + " your " + cardLabel(given) + ".");
        render();
      }

      function resolveGive(idx, slot) {
        const snap = G.snap;
        if (!snap || !snap.pendingGive || snap.pendingGive.idx !== idx) return;
        const tp = snap.pendingGive.tp, toSlot = snap.pendingGive.slot;
        const from = G.players[idx];
        const given = from.hand[slot];
        if (!given) return;
        from.hand[slot] = null;
        G.players[tp].hand[toSlot] = given;
        markPlaced(tp, toSlot, given);
        leaveHand(from, given);
        enterHand(G.players[tp], given);
        snap.pendingGive = null;
        announce(G.players[idx].name + " gives " + G.players[tp].name + " a card as a penalty.", idx,
          "You gave " + G.players[tp].name + " your " + cardLabel(given) + ".");
        render();
        pokeSnapTimer(2300);
        /* Daily: a bot snap that was already decided and waiting
           on this give lands now — taking longer to choose the
           give card never cancels it. */
        flushDailyBotSnaps(snap, true);
      }

      /* Anytime snap (outside the snap windows): the same match /
         miss / penalty rules, but it never touches the turn
         engine — play carries on around it. A miss never locks
         the player out: they may try another snap straight away. */
      function handleFreeSnapAttempt(idx, tp, slot) {
        if (!G) return;
        if (idx === 0) localSnapPick = null;
        if (idx === G.cambioCaller) {
          noteTo(idx, "You called Cambio — you can't snap any cards now. Just sit tight until the round ends.");
          render(); broadcast();
          return;
        }
        if (tp === G.cambioCaller) {
          noteTo(idx, G.players[tp].name + " called Cambio — their cards are immune and can't be snapped.");
          render(); broadcast();
          return;
        }
        if (G.players[idx].out) {
          noteTo(idx, "You're out of this round — no more snapping. Just watch from here, or leave the table.");
          render(); broadcast();
          return;
        }
        if (!freeSnapAvailableFor(idx)) return;
        const target = snapTarget();
        if (!target) return;
        const owner = G.players[tp];
        const card = owner && owner.hand[slot];
        if (!card) return;
        if (owner.out) {
          noteTo(idx, owner.name + " is out of this round — their cards can't be snapped.");
          render(); broadcast();
          return;
        }
        if (card.rank !== target.rank) {
          owner.memory.add(card.id);
          notePublicCard(card, tp);
          const pr = { id: card.id, until: Date.now() + 2400 * effectiveSpeed() };
          G.pubReveal = pr;
          setTimeout(() => { if (G && G.pubReveal === pr) { G.pubReveal = null; render(); broadcast(); } }, 2450 * effectiveSpeed());
          const pen = drawSnapPenalty(idx);
          const wentOut = !!pen && checkOut(idx);
          if (idx === 0) blip(220);
          announce(
            G.players[idx].name + " tries to snap " + (tp === idx ? "their own card" : owner.name + "'s card") +
            " — it's turned over: the " + cardLabel(card) + ", not a " + target.rank + "! It goes back to " + owner.name +
            ", and " + G.players[idx].name + " takes a penalty card from the draw pile, face down." + (pen ? "" : " (The draw pile was empty, so no penalty card.)") +
            (wentOut ? " That penalty was their 7th card — " + G.players[idx].name + " is OUT of this round! They just watch from here." : ""),
            idx,
            wentOut
              ? "Your snap missed — that card was the " + cardLabel(card) + ", not a " + target.rank + ", and the penalty card was your 7th card. You're OUT of this round: your cards are greyed out and you just spectate from here (or leave the table)."
              : "Your snap missed — that card was the " + cardLabel(card) + ", not a " + target.rank + ". It goes back to " + owner.name +
                ", everyone saw it, and you take a penalty card from the draw pile. You can try another snap straight away if you want to."
          );
          render(); broadcast();
          return;
        }
        owner.hand[slot] = null;
        G.discard.push(card);
        G.lastSnapId = card.id; G.lastSnapAt = Date.now();
        owner.memory.delete(card.id);
        setSnapBanner(tp, slot);
        if (idx === 0) blip(880);
        if (tp === idx) {
          announce(G.players[idx].name + " snaps their own " + cardLabel(card) + "!", idx,
            "Snap! Your " + cardLabel(card) + " matches — it's gone.");
          render(); broadcast();
        } else if (G.players[idx].bot) {
          givePenaltyCard(idx, tp, slot);
          render(); broadcast();
        } else {
          G.freeSnapPendingGive = { idx, tp, slot };
          announce(G.players[idx].name + " snaps " + owner.name + "'s " + cardLabel(card) + "!", idx,
            "You snapped " + owner.name + "'s card! Now tap one of YOUR cards to give to " + owner.name + " as a penalty.");
          render(); broadcast();
        }
      }

      function resolveFreeGive(idx, slot) {
        const pg = G && G.freeSnapPendingGive;
        if (!pg || pg.idx !== idx) return;
        const from = G.players[idx];
        const given = from.hand[slot];
        if (!given) return;
        from.hand[slot] = null;
        G.players[pg.tp].hand[pg.slot] = given;
        markPlaced(pg.tp, pg.slot, given);
        leaveHand(from, given);
        enterHand(G.players[pg.tp], given);
        G.freeSnapPendingGive = null;
        announce(G.players[idx].name + " gives " + G.players[pg.tp].name + " a card as a penalty.", idx,
          "You gave " + G.players[pg.tp].name + " your " + cardLabel(given) + ".");
        render(); broadcast();
      }

      /* Pressing Use power during the snap window that follows a
         power discard: the button is live from the moment the
         card lands, and pressing it ends the snap window early —
         maybePower then goes straight to the power. In the Daily
         the bots' snap decisions were already made the moment
         the card landed (planDailyBotSnaps), so ending the
         window early first plays out any snap a bot had already
         decided on: pressing Use power quickly can never dodge
         a bot snap, and waiting can never create one. The same
         moves always meet the same bots. */
      function pressPowerEarly(idx, skip) {
        if (!G || !G.powerButtonLive || idx !== G.powerAwaitIdx) return;
        if (skip && !isHeadsUpGame()) return;
        if (skip) G.powerSkippedEarly = true; else G.powerPressedEarly = true;
        G.powerButtonLive = false;
        const snap = G.snap;
        if (snap) {
          if (snap.timer) clearTimeout(snap.timer);
          snap.closing = true;
          if (snap.pendingGive) {
            const pg = snap.pendingGive;
            snap.pendingGive = null;
            givePenaltyCard(pg.idx, pg.tp, pg.slot);
          }
          flushDailyBotSnaps(snap, false);
          G.snap = null;
          localSnapPick = null; guestSnapPick = null;
          snap.resolve();
        }
        render(); broadcast();
      }

      function pokeSnapTimer(ms) {
        const snap = G.snap;
        if (!snap || snap.closing) return;
        if (snap.timer) clearTimeout(snap.timer);
        snap.timer = setTimeout(() => {
          if (!G || G.snap !== snap) return;
          snap.closing = true;
          if (snap.pendingGive) {
            const pg = snap.pendingGive;
            snap.pendingGive = null;
            givePenaltyCard(pg.idx, pg.tp, pg.slot);
          }
          /* Daily: any predetermined bot snap that has not fired
             yet (e.g. it was waiting on a pending give) still
             happens before the window closes — the window's
             length never decides whether a bot snaps. */
          flushDailyBotSnaps(snap, false);
          localSnapPick = null; guestSnapPick = null;
          G.snap = null;
          G.phase = snap.prevPhase;
          snap.resolve();
        }, ms * effectiveSpeed());
      }

      /* The card a bot would snap onto the current top discard,
         if it knows one: its own matching card first, otherwise
         the first opponent's matching card it knows about. A bot
         never snaps its own red King onto the pile — EXCEPT
         defensively: if the rest of the table already knows this
         bot holds that red King and a BLACK King has just landed
         in the middle, the bot snaps its own red King onto it
         first, before another player can snap it off them and
         hand them a penalty card. */
      function botSnapTarget(p, i, target) {
        let ownSlot = -1;
        for (let s = 0; s < p.hand.length; s++) {
          const c = p.hand[s];
          if (!c || c.rank !== target.rank || !knowsCard(p, c)) continue;
          if (isRedKing(c)) {
            const defensive = target.rank === "K" && !target.red && othersKnowCard(i, c);
            if (!defensive) continue;
          }
          ownSlot = s; break;
        }
        if (ownSlot >= 0) return { tp: i, slot: ownSlot };
        for (let j = 0; j < G.players.length; j++) {
          if (j === i || j === G.cambioCaller || G.players[j].out) continue;
          const s = G.players[j].hand.findIndex(c => c && c.rank === target.rank && knowsCard(p, c));
          if (s >= 0) return { tp: j, slot: s };
        }
        return null;
      }
      /* Neighbouring slots a bot might tap by mistake when it
         misremembers where a known matching card sits. Never a
         blunder onto its own red King (unless that snap would
         itself be the defensive one), and never a neighbour that
         is itself a known match — the bot would just snap it. */
      function botSnapNeighbours(p, i, tp, slot, target) {
        const hand = G.players[tp].hand;
        return [slot - 1, slot + 1].filter(s =>
          s >= 0 && s < hand.length && hand[s] &&
          !(tp === i && isRedKing(hand[s]) && !(target.rank === "K" && !target.red && othersKnowCard(i, hand[s]))) &&
          !(hand[s].rank === target.rank && knowsCard(p, hand[s]))
        );
      }

      function scheduleBotSnaps(tok) {
        if (G.daily) { planDailyBotSnaps(tok); return; }
        const cfg = diffCfg();
        G.players.forEach((p, i) => {
          if (!p.bot) return;
          if (i === G.cambioCaller) return; // the Cambio caller can't snap — they sit and wait
          if (p.out) return; // out players can't snap — they spectate
          // NOTE: no botForget() here any more. Forgetting used to
          // be rolled again at snap time, wiping out the very
          // matches a bot was about to snap and making every level
          // far too shy. Memory still leaks at the start of a bot's
          // own turn (see botTurn) — but a card a bot still knows
          // when a matching card lands, it now goes for.
          botSnapAttempt(tok, cfg, p, i, 2);
        });
      }

      /* DAILY bot snaps are decided the moment the card lands,
         not inside timers. For every bot seat, in seat order,
         exactly six rolls are taken from that bot's own seeded
         snap stream (bot-<seat>-snap) on every snap window —
         delay, snap-or-hesitate, second delay, second
         snap-or-not, misremember, neighbour choice — whether or
         not the bot has a match, so each bot's stream advances
         by the same amount per window whatever happens. The
         resulting plans are then played out in delay order
         (seat order breaks ties) purely for show: the delay
         only decides WHEN a decided snap lands, never WHETHER
         it happens. Pressing Use power early, a slow tap, a
         different animation speed or timer jitter between bots
         cannot change the outcome — flushDailyBotSnaps plays
         out any decided snap before the window is allowed to
         close. A plan is only ever dropped if the game itself
         has moved on: the player (or an earlier decided bot
         snap) snapped the card first, the card left that slot,
         or the top of the pile is no longer that rank — all
         consequences of moves made, never of tap speed. */
      function planDailyBotSnaps(tok) {
        const cfg = diffCfg();
        const snap = G.snap;
        const target = snapTarget();
        snap.botPlans = [];
        if (!target) return;
        const plans = [];
        G.players.forEach((p, i) => {
          if (!p.bot) return;
          const stream = "bot-" + i + "-snap";
          const delay1 = cfg.snapDelayMin + gameRandom(stream) * cfg.snapDelayVar;
          const snapRoll1 = gameRandom(stream);
          const delay2 = cfg.snapDelayMin + gameRandom(stream) * cfg.snapDelayVar;
          const snapRoll2 = gameRandom(stream);
          const misRoll = gameRandom(stream);
          const neighbourRoll = gameRandom(stream);
          if (i === G.cambioCaller || p.out) return;
          const found = botSnapTarget(p, i, target);
          if (!found) return; // no known match = no snap; bots never guess blind
          let delay;
          if (snapRoll1 < cfg.snapChance) delay = delay1;
          else if (snapRoll2 < cfg.snapChance) delay = delay1 + delay2; // hesitated, then goes for it
          else return;
          let attemptSlot = found.slot;
          if (cfg.misrememberChance && misRoll < cfg.misrememberChance) {
            const neighbours = botSnapNeighbours(p, i, found.tp, found.slot, target);
            if (neighbours.length) attemptSlot = neighbours[Math.floor(neighbourRoll * neighbours.length)];
          }
          const attemptCard = G.players[found.tp].hand[attemptSlot];
          if (!attemptCard) return;
          plans.push({
            i, tp: found.tp, slot: found.slot, attemptSlot,
            attemptCardId: attemptCard.id, rank: target.rank,
            delay, done: false, deferred: false
          });
        });
        plans.sort((a, b) => (a.delay - b.delay) || (a.i - b.i));
        snap.botPlans = plans;
        /* Play the plans out in their decided order, each after
           its human-like delay. Chaining them (rather than one
           independent timer per bot) means timer jitter can
           never swap two bots' snaps around. */
        let prevDelay = 0;
        const step = k => {
          if (k >= plans.length) return;
          const plan = plans[k];
          const waitMs = Math.max(0, plan.delay - prevDelay) * effectiveSpeed();
          prevDelay = plan.delay;
          setTimeout(() => {
            if (G && G.snap === snap) executeDailyBotSnapPlan(tok, snap, plan);
            step(k + 1);
          }, waitMs);
        };
        step(0);
      }
      function executeDailyBotSnapPlan(tok, snap, plan) {
        if (plan.done) return;
        if (!alive(tok) || !G.snap || G.snap !== snap) { plan.done = true; return; }
        const p = G.players[plan.i];
        if (!p || p.out || plan.i === G.cambioCaller || snap.failed.has(plan.i)) { plan.done = true; return; }
        if (snap.pendingGive) { plan.deferred = true; return; } // decided snap waits for the give, then lands
        plan.done = true;
        const top = snapTarget();
        if (!top || top.rank !== plan.rank) return;
        const owner = G.players[plan.tp];
        const card = owner && owner.hand[plan.attemptSlot];
        if (!card || card.id !== plan.attemptCardId) return; // the card moved — a move changed this, not timing
        handleSnapAttempt(plan.i, plan.tp, plan.attemptSlot);
      }
      /* Play out decided Daily bot snaps now. With onlyDeferred,
         just the ones whose moment already passed while a human
         give was pending (called when that give resolves, so a
         bot snap is never brought forward past a player's chance
         to snap first); otherwise every remaining plan, called
         as the window closes so no decided snap is ever lost
         to the window ending. */
      function flushDailyBotSnaps(snap, onlyDeferred) {
        if (!G || !G.daily || !snap || !snap.botPlans) return;
        snap.botPlans.forEach(plan => {
          if (plan.done) return;
          if (onlyDeferred && !plan.deferred) return;
          executeDailyBotSnapPlan(session, snap, plan);
        });
      }

      /* One bot snap attempt inside the current snap window
         (practice and online games). If the bot spots a card it
         knows matches but hesitates (the snapChance roll), it
         gets one more attempt a little later in the same window
         — like a player who almost went for it and then does —
         instead of sitting the whole window out. Hard's
         snapChance is 1, so it never hesitates. The Daily does
         not use this: its snaps are predetermined instead (see
         planDailyBotSnaps), so tap speed cannot change them. */
      function botSnapAttempt(tok, cfg, p, i, triesLeft) {
          setTimeout(() => {
            if (!alive(tok) || !G.snap || G.snap.failed.has(i) || G.snap.pendingGive || p.out) return;
            const target = snapTarget();
            if (!target) return;
            const found = botSnapTarget(p, i, target);
            if (found) {
              const tp = found.tp, slot = found.slot;
              if (gameRandom(botStream(i)) < cfg.snapChance) {
                let attemptSlot = slot;
                // No blind guessing at any level: a bot only ever
                // snaps when it believes it knows a matching card.
                // The ONLY way it can fail is misremembering WHERE
                // that known card sits — e.g. it saw a player take
                // a card from the discard pile and swap it in, but
                // mixes up which slot it went into and taps the
                // card next to it instead. Easy mixes up the
                // position on about 1 in 5 of its snap attempts,
                // Moderate on about 1 in 10, Hard never.
                if (cfg.misrememberChance && gameRandom(botStream(i)) < cfg.misrememberChance) {
                  const neighbours = botSnapNeighbours(p, i, tp, slot, target);
                  if (neighbours.length) attemptSlot = neighbours[Math.floor(gameRandom(botStream(i)) * neighbours.length)];
                }
                handleSnapAttempt(i, tp, attemptSlot);
              } else if (triesLeft > 1) {
                // Hesitated over a card it knows matches — one
                // more attempt a little later in this same window
                // rather than sitting the whole window out.
                botSnapAttempt(tok, cfg, p, i, triesLeft - 1);
              }
            }
            // No known match = no snap. Bots never pick a random
            // card and hope — if they have forgotten a card
            // entirely (botForget), they simply don't try.
          }, (cfg.snapDelayMin + gameRandom(botStream(i)) * cfg.snapDelayVar) * effectiveSpeed());
      }
      function snapWindow(tok) {
        return new Promise(resolve => {
          if (!alive(tok)) { resolve(); return; }
          const target = snapTarget();
          if (!target) { resolve(); return; }
          const prevPhase = G.phase;
          G.phase = "snap";
          localSnapPick = null;
          G.snap = { failed: new Set(), pendingGive: null, resolve, timer: null, prevPhase, botPlans: null, closing: false };
          // No snap reminder message: the window opens quietly after a
          // card lands, and players who spot a match can still tap to snap.
          G.prompts = {};
          render();
          scheduleBotSnaps(tok);
          pokeSnapTimer(3800);
        });
      }

      /* ============================================================
         BOT BRAIN
         Three skill levels, calibrated against a decent human
         player — one who usually calls Cambio at 3 or lower, and
         occasionally stretches to 4 or 5 when they hold far fewer
         cards than everyone else. Against that player, each bot
         is tuned to finish ahead of them roughly:
           Easy     — 10 to 15% of rounds
           Moderate — about 25% of rounds
           Hard     — about 35 to 40% of rounds
         The levers are memory, snap speed and reliability, how
         good a discard a bot will take, how readily it gambles a
         drawn card into an unknown slot, and the Cambio
         threshold. Easy's memory leaks badly (a tenth of what it
         knows slips away every turn), so it rarely knows its
         whole hand and seldom gets to call Cambio at all;
         Moderate leaks a little; Hard never forgets. Easy and
         Moderate call Cambio at 5 or under, Hard at 4 or under —
         plus, at every level, a "rogue" point on the threshold
         when the bot holds at least two fewer cards than every
         other player, mirroring the human's own stretch calls.
         NO bot at any level ever snaps blind: a bot only snaps a
         card it believes it knows matches. A snap can only fail
         when the bot misremembers which slot that known card
         sits in and taps the neighbouring card instead — Easy on
         about 1 in 5 of its snap attempts, Moderate on about 1 in
         10, Hard never. Hard's knowledge is kept by card id and
         every public sighting is recorded (cards taken openly
         from the discard pile, cards turned over by failed snaps,
         cards it has spied on), so it tracks cards as they are
         swapped around the table, snaps almost at once, and aims
         its powers at the player with the fewest cards.
         ============================================================ */
      const DIFF_LEVELS = {
        easy:     { snapChance: 0.85, snapDelayMin: 650, snapDelayVar: 950,  misrememberChance: 0.20, forget: 0.10, cambioMax: 5, cambioChance: 0.75, takeMax: 4, takeChance: 0.75, gambleMax: 2, rogueBonus: 1, learnChance: 0.7 },
        moderate: { snapChance: 0.95, snapDelayMin: 480, snapDelayVar: 670,  misrememberChance: 0.10, forget: 0.04, cambioMax: 5, cambioChance: 0.9,  takeMax: 5, takeChance: 0.9,  gambleMax: 3, rogueBonus: 1, learnChance: 0.85 },
        hard:     { snapChance: 1,    snapDelayMin: 220, snapDelayVar: 380,  misrememberChance: 0,    forget: 0,    cambioMax: 4, cambioChance: 0.95, takeMax: 9, takeChance: 0.95, gambleMax: 4, rogueBonus: 1, learnChance: 1 }
      };
      /* The Daily always plays at Moderate, whatever difficulty
         the player has chosen for practice / hosted games. */
      function effectiveDifficulty() { return (G && G.daily) ? "moderate" : settings.difficulty; }
      function diffCfg() { return DIFF_LEVELS[effectiveDifficulty()] || DIFF_LEVELS.easy; }
      /* A bot's knowledge of a card, wherever it currently sits:
         its own remembered cards (memory) plus cards it has seen in
         other hands (spy). Because both are keyed by card id, the
         knowledge follows the card when it is swapped around.
         MEMORY MODEL — bots are NOT omniscient: a card id may only
         enter a bot's memory/spy at a moment that bot genuinely
         sees the card in normal play — its two peeked cards at the
         deal, a card it draws or picks up itself, a card it looks
         at with its own Queen/King, a card another player takes
         openly from the discard pile (notePublicCard), or a card
         turned over by a failed snap (also notePublicCard). Swaps
         only MOVE knowledge a bot already has (enterHand /
         leaveHand transfer an id only if it was already known),
         so a blind swap teaches neither side anything, and a
         penalty card is never recorded at all. Every bot decision
         below reads cards through knowsCard / knownCards /
         worstKnown — Hard's "perfect memory" means it never
         forgets a card it HAS seen (forget: 0), never that it can
         see cards it hasn't. */
      function knowsCard(p, card) { return !!card && (p.memory.has(card.id) || p.spy.has(card.id)); }
      /* Easy and Moderate bots forget: each card they know has a
         chance of slipping their mind. Hard bots never forget. */
      function botForget(p, idx) {
        const f = diffCfg().forget;
        if (!f) return;
        for (const id of Array.from(p.memory)) if (gameRandom(botStream(idx)) < f) p.memory.delete(id);
        for (const id of Array.from(p.spy)) if (gameRandom(botStream(idx)) < f) p.spy.delete(id);
      }
      /* Something the whole table saw: a card taken openly from the
         discard pile, or a card turned over by a failed snap. Record
         it for every other player — in their spy set, so the memory
         aid can remind them and bots can act on it. */
      function notePublicCard(card, holderIdx) {
        if (!card) return;
        G.players.forEach((q, qi) => { if (qi !== holderIdx) q.spy.add(card.id); });
      }
      /* Power effects for the table to see: which card is being
         looked at (Queen / King), and which two cards were swapped
         (Jack / King). Renderers highlight them with an animation. */
      function setFx(kind, a, b, ms) {
        if (!G) return;
        G.fxSeq = (G.fxSeq || 0) + 1;
        G.fx = { id: G.fxSeq, kind, p: a.p, slot: a.slot, p2: b ? b.p : -1, slot2: b ? b.slot : -1, until: Date.now() + ms * effectiveSpeed() };
      }
      function knownCards(p) {
        const out = [];
        p.hand.forEach((c, i) => { if (c && knowsCard(p, c)) out.push({ slot: i, card: c }); });
        return out;
      }
      function handSum(p) { return p.hand.reduce((s, c) => s + (c ? c.value : 0), 0); }
      function worstKnown(p) {
        const k = knownCards(p);
        if (!k.length) return null;
        return k.reduce((a, b) => (b.card.value > a.card.value ? b : a));
      }
      /* A red King is worth -1 — the best card in the game. A bot
         must NEVER put one on the discard pile: not by swapping it
         out, and not by throwing away a red King it just drew. The
         single exception is the defensive self-snap in
         scheduleBotSnaps. safeBotDiscardSlot() picks a slot whose
         card is safe to let go of (never a red King). */
      function isRedKing(c) { return !!c && c.rank === "K" && c.red; }
      function othersKnowCard(idx, card) {
        return G.players.some((q, qi) => qi !== idx && (q.memory.has(card.id) || q.spy.has(card.id)));
      }
      function safeBotDiscardSlot(p, preferred, stream) {
        if (preferred >= 0 && p.hand[preferred] && !isRedKing(p.hand[preferred])) return preferred;
        const k = knownCards(p).filter(x => !isRedKing(x.card));
        if (k.length) return k.reduce((a, b) => (b.card.value > a.card.value ? b : a)).slot;
        return randomSlot(p, c => !isRedKing(c), stream);
      }
      function randomSlot(p, filter, stream) {
        const idxs = p.hand.map((c, i) => (c && (!filter || filter(c, i)) ? i : -1)).filter(i => i >= 0);
        return idxs.length ? idxs[Math.floor(gameRandom(stream) * idxs.length)] : -1;
      }

      async function botTurn(tok, idx) {
        const p = G.players[idx];
        const cfg = diffCfg();
        botForget(p, idx); // Easy / Moderate bots may start their turn having forgotten cards
        G.phase = "bot";
        announce(p.name + " is thinking…", null);
        render();
        await wait(1200);
        if (!alive(tok)) return;
        if (G.drawn) {
          const d = botResolveDrawn(idx);
          if (d) await botPower(tok, idx, powerOf(d));
          G.phase = "idle";
          return;
        }

        const allKnown = p.hand.every(c => !c || knowsCard(p, c));
        const sum = handSum(p);
        /* Rogue call: a bot holding at least two fewer cards than
           EVERY other player is so well placed that its Cambio
           threshold rises by cfg.rogueBonus — the same judgement
           a strong human makes when they call at 4 or 5 with a
           short hand. */
        let cambioMax = cfg.cambioMax;
        if (allKnown && G.cambioCaller === null) {
          const myCount = p.hand.filter(Boolean).length;
          const fewestOther = Math.min.apply(null, G.players.filter((q, qi) => qi !== idx).map(q => q.hand.filter(Boolean).length));
          if (myCount + 2 <= fewestOther) cambioMax += cfg.rogueBonus || 0;
        }
        if (G.cambioCaller === null && allKnown && sum <= cambioMax && gameRandom(botStream(idx)) < cfg.cambioChance) {
          callCambio(idx);
          await wait(1050);
          return;
        }

        /* 0-card bot, discard pile: a top discard that leaves it
           no worse off (a red King on −1, or a Joker on 0) is
           picked up and kept as its only card — a discard-pile
           pickup must be kept, and it has nothing to swap with.
           Anything worse is left there and the bot draws from
           the deck below instead. */
        if (p.hand.filter(Boolean).length === 0) {
          const td0 = G.discard[G.discard.length - 1];
          if (td0 && td0.value <= 0) {
            const c0 = G.discard.pop();
            G.drawn = c0; G.drawnFrom = "discard";
            announce(p.name + " picks up the " + cardLabel(c0) + " from the discard pile — everyone saw it.", null);
            render();
            await wait(950);
            if (!alive(tok)) return;
            keepDrawnCardInEmptyHand(idx);
            await wait(850);
            if (!alive(tok)) return;
            G.phase = "idle";
            return;
          }
        }

        /* Learning first, like a human: early in the round (this
           bot's first couple of turns), while it still has cards
           it has never seen, its pickups usually swap out an
           UNKNOWN card rather than a known one — the replaced
           card lands face up on the pile, so the bot learns what
           it was, and knowing all four of its cards is what sets
           up snaps and an early Cambio call. Hard does this every
           time (learnChance 1), Moderate most of the time, Easy
           most of the time but less consistently. */
        const wantLearn = !!(G.turnCounts && G.turnCounts[idx] <= 2) &&
          p.hand.some(c => c && !knowsCard(p, c)) &&
          gameRandom(botStream(idx)) < cfg.learnChance;

        // Bots will take the top discard when it's clearly good for them —
        // it's public, but a low card is worth the risk of being snapped.
        // Sharper bots take it more readily and for bigger improvements.
        const topDisc = G.discard[G.discard.length - 1];
        const bw = worstKnown(p);
        const unkSlot = randomSlot(p, card => !knowsCard(p, card), botStream(idx));
        let takeSlot = -1;
        if (topDisc) {
          if (wantLearn && unkSlot >= 0) takeSlot = unkSlot;
          else if (bw && topDisc.value < bw.card.value) takeSlot = bw.slot;
          else if (unkSlot >= 0 && topDisc.value <= 3) takeSlot = unkSlot;
        }
        if (takeSlot >= 0) takeSlot = safeBotDiscardSlot(p, takeSlot, botStream(idx)); // never swap out a red King
        let c;
        if (topDisc && takeSlot >= 0 && topDisc.value <= cfg.takeMax && gameRandom(botStream(idx)) < cfg.takeChance) {
          c = G.discard.pop();
          G.drawn = c; G.drawnFrom = "discard";
          announce(p.name + " picks up the " + cardLabel(c) + " from the discard pile — everyone saw it.", null);
          render();
          await wait(950);
          if (!alive(tok)) return;
          const takenDiscarded = doSwap(idx, takeSlot);
          await wait(850);
          if (!alive(tok)) return;
          await botPower(tok, idx, powerOf(takenDiscarded));
          G.phase = "idle";
          return;
        }

        c = drawFromDeck();
        G.drawn = c; G.drawnFrom = "deck";
        if (G.justReshuffled) {
          G.justReshuffled = false;
          announce(p.name + " draws a card — the draw pile had run out, so the cards under the top discard were shuffled into a new draw pile. The top discard stayed put.", null);
        }
        render();
        await wait(950);
        if (!alive(tok)) return;

        /* 0-card bot, draw pile: the drawn card is its held card —
           keep it as its only card when it's a good one. A worse
           one falls through to the usual logic, which throws it
           straight away (there is nothing to swap it with), so
           the bot stays on 0 cards. */
        if (p.hand.filter(Boolean).length === 0 && c && c.value <= cfg.gambleMax) {
          keepDrawnCardInEmptyHand(idx);
          await wait(850);
          if (!alive(tok)) return;
          G.phase = "idle";
          return;
        }

        const w2 = worstKnown(p);
        const unknownSlot = randomSlot(p, card => !knowsCard(p, card), botStream(idx));
        let swapSlot = -1;
        // Early learning beats the tidy play: swap the drawn card
        // into an unknown slot so the unknown card flips face up
        // onto the pile and is learned — as long as the drawn
        // card is one worth holding on to.
        if (wantLearn && unknownSlot >= 0 && c.value <= 6) swapSlot = unknownSlot;
        else if (w2 && c.value < w2.card.value) swapSlot = w2.slot;
        else if (c.value <= cfg.gambleMax && unknownSlot >= 0) swapSlot = unknownSlot;
        else if (c.value <= 1 && w2) swapSlot = w2.slot;

        if (swapSlot >= 0) swapSlot = safeBotDiscardSlot(p, swapSlot, botStream(idx)); // never swap out a red King
        if (isRedKing(c) && swapSlot < 0) swapSlot = safeBotDiscardSlot(p, -1, botStream(idx)); // a drawn red King is always kept
        let discarded = null;
        if (swapSlot >= 0) {
          discarded = doSwap(idx, swapSlot);
        } else {
          G.drawn = null;
          discardCard(idx, c);
          discarded = c;
          announce(p.name + " draws and throws away the " + cardLabel(c) + ".", null);
          render();
        }
        await wait(850);
        if (!alive(tok)) return;
        await botPower(tok, idx, powerOf(discarded));
        G.phase = "idle";
      }

      async function botPower(tok, idx, pw) {
        if (!pw || !alive(tok)) return;
        /* The power pop-up names bots too, while their power runs. */
        G.powerPopupIdx = idx; G.powerPopupPw = pw;
        try { await botPowerInner(tok, idx, pw); }
        finally { if (G) { G.powerPopupIdx = null; G.powerPopupPw = null; render(); broadcast(); } }
      }
      async function botPowerInner(tok, idx, pw) {
        if (!pw || !alive(tok)) return;
        // Powers follow the same rule for computer players:
        // mandatory with three or more players, optional in
        // one-versus-one — with the same snap window on the card
        // they just discarded before the power fires.
        const landed = G.lastDiscard && G.lastDiscard.card;
        if (landed && powerOf(landed) === pw) {
          if (!(await snapBeforePower(tok, idx, landed))) return;
        }
        const p = G.players[idx];
        if (p.out) return; // went out during the snap window — the power goes unused
        const cfg = diffCfg();
        const hard = effectiveDifficulty() === "hard";
        const moderate = effectiveDifficulty() === "moderate";
        const immune = tp => (G.cambioCaller !== null && tp === G.cambioCaller) || !!G.players[tp].out;
        const others = G.players.map((q, i) => i).filter(i => i !== idx && !immune(i));
        // A card in an opponent's hand that this bot KNOWS is low —
        // only a bot that remembers what it has seen can target one.
        const knownLowTarget = maxVal => {
          for (const oi of others) {
            const s = G.players[oi].hand.findIndex(c => c && knowsCard(p, c) && c.value <= maxVal);
            if (s >= 0) return { p: oi, slot: s, card: G.players[oi].hand[s] };
          }
          return null;
        };
        const knownLowTargetFrom = (oi, maxVal) => {
          if (oi < 0) return null;
          const s = G.players[oi].hand.findIndex(c => c && knowsCard(p, c) && c.value <= maxVal);
          return s >= 0 ? { p: oi, slot: s, card: G.players[oi].hand[s] } : null;
        };
        // Hard only: the biggest threat is the opponent with the
        // FEWEST cards — fewest cards left is the best chance of
        // winning the round — so Hard bots aim their looks and
        // swaps at that player to learn, steal from or burden them.
        let threatIdx = -1;
        if (hard && others.length) {
          const count = i => G.players[i].hand.filter(Boolean).length;
          threatIdx = others.slice().sort((a, b) => (count(a) - count(b)) || (a - b))[0];
        }
        /* Powers are mandatory for bots too at tables of three or
           more, and optional in one-versus-one — the same rule as
           for human players. A swap NEVER has to involve this bot's
           own cards: with two or more opponents it may swap two
           opponents' cards with each other instead. */
        const headsUp = G.players.length === 2;
        const doBotSwap = (pwName, a, b) => {
          swapTwoCards(a.p, a.slot, b.p, b.slot);
          setFx("swap", { p: a.p, slot: a.slot }, { p: b.p, slot: b.slot }, 1600);
          const nm = pi => pi === idx ? "their own" : G.players[pi].name + "'s";
          const what = a.p === b.p
            ? "two of " + nm(a.p) + " cards"
            : "one of " + nm(a.p) + " cards with one of " + nm(b.p) + " cards";
          announce(p.name + " uses the " + pwName + " to swap " + what + ".", null);
        };
        /* An opponent-versus-opponent swap this bot KNOWS helps it:
           a low card it knows one opponent holds (ideally the
           threat — the player with the fewest cards) swapped for a
           high card it knows a DIFFERENT opponent holds. The low
           card's owner is left holding the high card, and none of
           the bot's own cards are risked. Needs two opponents, so
           it can only happen at tables of three or more. */
        const findOpponentOpponentSwap = () => {
          if (others.length < 2) return null;
          const lows = [], highs = [];
          for (const oi of others) {
            G.players[oi].hand.forEach((c, s) => {
              if (c && knowsCard(p, c)) {
                if (c.value <= 2) lows.push({ p: oi, slot: s, card: c });
                else if (c.value >= 6) highs.push({ p: oi, slot: s, card: c });
              }
            });
          }
          if (!lows.length || !highs.length) return null;
          lows.sort((a, b) => ((b.p === threatIdx) - (a.p === threatIdx)) || a.card.value - b.card.value);
          highs.sort((a, b) => b.card.value - a.card.value);
          for (const lo of lows) for (const hi of highs) if (lo.p !== hi.p) return { a: lo, b: hi, threat: lo.p === threatIdx };
          return null;
        };
        if (pw === "queen") {
          let looked = false;
          /* A Queen is used the way a human uses it: look at one
             of your OWN cards that you don't know yet — knowing
             your whole hand is what sets up snaps and Cambio
             calls. Only once every one of its own cards is known
             does a bot spend the look on someone else's card.
             Hard always looks at its own unknown card first
             (ownFirstChance 1) and, with perfect memory, never
             wastes a look on a card it has already seen;
             Moderate looks at its own first most of the time;
             Easy most of the time too, but less consistently —
             and because Easy forgets, a card it saw earlier may
             be unknown to it again and get looked at once more. */
          const ownFirstChance = hard ? 1 : moderate ? 0.85 : 0.7;
          const ownUnknown = randomSlot(p, c => !knowsCard(p, c), botStream(idx));
          if (ownUnknown >= 0 && gameRandom(botStream(idx)) < ownFirstChance) {
            p.memory.add(p.hand[ownUnknown].id);
            setFx("look", { p: idx, slot: ownUnknown }, null, 2400);
            announce(p.name + " uses the Queen to look at one of their own cards.", null);
            looked = true;
          }
          if (!looked) {
            // Someone else's card it doesn't know yet — Hard
            // prefers the threat (fewest cards) when looking
            // elsewhere, as before.
            const order = hard && threatIdx >= 0 ? [threatIdx].concat(others.filter(o => o !== threatIdx)) : others;
            for (const oi of order) {
              const s = randomSlot(G.players[oi], c => !knowsCard(p, c), botStream(idx));
              if (s >= 0) {
                p.spy.add(G.players[oi].hand[s].id);
                setFx("look", { p: oi, slot: s }, null, 2400);
                announce(p.name + " uses the Queen to look at one of " + G.players[oi].name + "'s cards.", null);
                looked = true; break;
              }
            }
          }
          if (!looked) {
            // It meant to look elsewhere but everything elsewhere
            // is already known (or it hesitated) — fall back to
            // its own unknown card, if it still has one.
            const s = randomSlot(p, c => !knowsCard(p, c), botStream(idx));
            if (s >= 0) {
              p.memory.add(p.hand[s].id);
              setFx("look", { p: idx, slot: s }, null, 2400);
              announce(p.name + " uses the Queen to look at one of their own cards.", null);
              looked = true;
            }
          }
          if (!looked && !hard) {
            // Every card on the table is already known to this
            // bot: Easy / Moderate may re-check one of their own
            // cards anyway. Hard never does — with nothing unseen
            // left, it simply doesn't spend the look.
            const s = randomSlot(p, () => true, botStream(idx));
            if (s >= 0) {
              p.memory.add(p.hand[s].id);
              setFx("look", { p: idx, slot: s }, null, 2400);
              announce(p.name + " uses the Queen to look at one of their own cards.", null);
              looked = true;
            }
          }
          if (looked) { render(); await wait(1150); if (!alive(tok)) return; }
        } else if (pw === "jack") {
          const worst = worstKnown(p);
          const mySlot = worst ? worst.slot : randomSlot(p, () => true, botStream(idx));
          if (others.length) {
            // Sharper bots swap their worst card for a specific low
            // card they remember seeing in an opponent's hand. Easy
            // now plays this exactly as the old Moderate did (60%
            // chance to target a card worth 1 or less); Moderate does
            // it more often and for cards worth up to 2; Hard always
            // does it and checks the threat player first.
            let low = null;
            if (hard) low = knownLowTargetFrom(threatIdx, 2) || knownLowTarget(2);
            else if (moderate) low = gameRandom(botStream(idx)) < 0.75 ? knownLowTarget(2) : null;
            else low = gameRandom(botStream(idx)) < 0.6 ? knownLowTarget(1) : null;
            const beneficialOwn = !!(low && worst && low.card.value < worst.card.value);
            /* The swap does NOT have to involve this bot's own
               cards: a known opponent-versus-opponent swap (one
               opponent's low card exchanged for another's high
               card) is preferred when the bot has no good steal
               for itself, or when its own worst card is already
               low enough that risking it makes no sense. */
            const oo = findOpponentOpponentSwap();
            if (oo && (!beneficialOwn || (worst && worst.card.value <= 3))) {
              doBotSwap("Jack", oo.a, oo.b);
            } else if (beneficialOwn) {
              swapTwoCards(idx, mySlot, low.p, low.slot);
              setFx("swap", { p: idx, slot: mySlot }, { p: low.p, slot: low.slot }, 1600);
              announce(p.name + " uses the Jack to swap one of their cards with one of " + G.players[low.p].name + "'s.", null);
            } else if (oo) {
              doBotSwap("Jack", oo.a, oo.b);
            } else if (headsUp) {
              /* One-versus-one: the Jack is optional, and with no
                 known card worth taking, this bot chooses not to
                 gamble a swap at all. */
              announce(p.name + " chooses not to use the Jack power — powers are optional in one-versus-one.", null);
            } else if (hard && threatIdx >= 0 && worst) {
              // No known low card to steal: dump the worst card on
              // the threat anyway, so the player with the fewest
              // cards is left holding it. (3+ players: the swap is
              // mandatory, so a swap always happens.)
              const ts = randomSlot(G.players[threatIdx], () => true, botStream(idx));
              if (ts >= 0) {
                swapTwoCards(idx, mySlot, threatIdx, ts);
                setFx("swap", { p: idx, slot: mySlot }, { p: threatIdx, slot: ts }, 1600);
                announce(p.name + " uses the Jack to swap one of their cards with one of " + G.players[threatIdx].name + "'s.", null);
              }
            } else if (mySlot >= 0) {
              const oi = others[Math.floor(gameRandom(botStream(idx)) * others.length)];
              const ts = randomSlot(G.players[oi], () => true, botStream(idx));
              if (ts >= 0) {
                swapTwoCards(idx, mySlot, oi, ts);
                setFx("swap", { p: idx, slot: mySlot }, { p: oi, slot: ts }, 1600);
                announce(p.name + " uses the Jack to swap one of their cards with one of " + G.players[oi].name + "'s.", null);
              }
            }
          }
        } else if (pw === "king") {
          if (others.length) {
            // All levels now look at a card they don't know yet rather
            // than wasting the look on one they already know — that
            // was the old Moderate behaviour, and Easy matches it.
            // Hard looks at the threat player (fewest cards) first.
            let oi = others[Math.floor(gameRandom(botStream(idx)) * others.length)];
            let ts = -1;
            const lookOrder = hard && threatIdx >= 0 ? [threatIdx].concat(others.filter(o => o !== threatIdx)) : others;
            for (const cand of lookOrder) { const s = randomSlot(G.players[cand], c => !knowsCard(p, c), botStream(idx)); if (s >= 0) { oi = cand; ts = s; break; } }
            if (ts < 0) ts = randomSlot(G.players[oi], () => true, botStream(idx));
            const worst = worstKnown(p);
            const kingFallbackSlot = worst ? worst.slot : randomSlot(p, () => true, botStream(idx));
            if (ts >= 0) {
              const theirs = G.players[oi].hand[ts];
              p.spy.add(theirs.id);
              setFx("look", { p: oi, slot: ts }, null, 2400);
              announce(p.name + " uses the King to look at one of " + G.players[oi].name + "'s cards.", null);
              render();
              await wait(1150);
              if (!alive(tok)) return;
              /* The King's swap ALWAYS follows the look at tables
                 of three or more (mandatory) — the branches below
                 now cover every case there. In one-versus-one the
                 swap is optional, so the Easy / Moderate gambles
                 stay coin flips and may be skipped. The swap also
                 never has to involve this bot's own cards: a known
                 opponent-versus-opponent swap comes second only to
                 stealing the card it just looked at for itself. */
              const ooSwap = findOpponentOpponentSwap();
              if (worst && theirs.value < worst.card.value) {
                swapTwoCards(idx, worst.slot, oi, ts);
                setFx("swap", { p: idx, slot: worst.slot }, { p: oi, slot: ts }, 1600);
                announce(p.name + " uses the King to swap one of their cards with one of " + G.players[oi].name + "'s.", null);
              } else if (ooSwap) {
                doBotSwap("King", ooSwap.a, ooSwap.b);
              } else if (worst && hard) {
                // No luck with the look — but a Hard bot may already
                // know a low card worth taking, checking the threat
                // player's hand first, then anyone else's.
                const low = knownLowTargetFrom(threatIdx, 2) || knownLowTarget(2);
                if (low && low.card.value < worst.card.value) {
                  swapTwoCards(idx, worst.slot, low.p, low.slot);
                  setFx("swap", { p: idx, slot: worst.slot }, { p: low.p, slot: low.slot }, 1600);
                  announce(p.name + " uses the King to swap one of their cards with one of " + G.players[low.p].name + "'s.", null);
                } else if (threatIdx >= 0) {
                  // Nothing worth stealing: burden the threat with
                  // this bot's worst card instead.
                  const ts2 = randomSlot(G.players[threatIdx], () => true, botStream(idx));
                  if (ts2 >= 0) {
                    swapTwoCards(idx, worst.slot, threatIdx, ts2);
                    setFx("swap", { p: idx, slot: worst.slot }, { p: threatIdx, slot: ts2 }, 1600);
                    announce(p.name + " uses the King to swap one of their cards with one of " + G.players[threatIdx].name + "'s.", null);
                  }
                }
              } else if (worst && moderate) {
                // Moderate's extra edge: if the look found nothing,
                // fall back to a known low card before gambling.
                const low = knownLowTarget(2);
                if (low && low.card.value < worst.card.value) {
                  swapTwoCards(idx, worst.slot, low.p, low.slot);
                  setFx("swap", { p: idx, slot: worst.slot }, { p: low.p, slot: low.slot }, 1600);
                  announce(p.name + " uses the King to swap one of their cards with one of " + G.players[low.p].name + "'s.", null);
                } else if (gameRandom(botStream(idx)) < (headsUp ? 0.5 : 1)) {
                  // 3+ players: always swaps after the look.
                  // One-versus-one: a coin-flip gamble — it may
                  // choose not to swap at all.
                  const oi2 = others[Math.floor(gameRandom(botStream(idx)) * others.length)];
                  const ts2 = randomSlot(G.players[oi2], () => true, botStream(idx));
                  if (ts2 >= 0) {
                    swapTwoCards(idx, worst.slot, oi2, ts2);
                    setFx("swap", { p: idx, slot: worst.slot }, { p: oi2, slot: ts2 }, 1600);
                    announce(p.name + " uses the King to swap one of their cards with one of " + G.players[oi2].name + "'s.", null);
                  }
                }
              } else if (worst && gameRandom(botStream(idx)) < (headsUp ? 0.5 : 1)) {
                // Same rule for Easy: always swaps after the look
                // at 3+ tables, optional gamble in one-versus-one.
                const oi2 = others[Math.floor(gameRandom(botStream(idx)) * others.length)];
                const ts2 = randomSlot(G.players[oi2], () => true, botStream(idx));
                if (ts2 >= 0) {
                  swapTwoCards(idx, worst.slot, oi2, ts2);
                  setFx("swap", { p: idx, slot: worst.slot }, { p: oi2, slot: ts2 }, 1600);
                  announce(p.name + " uses the King to swap one of their cards with one of " + G.players[oi2].name + "'s.", null);
                }
              } else if (!headsUp && kingFallbackSlot >= 0) {
                /* Mandatory-swap guarantee (3+ players): no branch
                   above swapped — usually because this bot knows
                   none of its own cards — so it still swaps, using
                   its fallback card against a random opponent. In
                   one-versus-one this branch never runs: skipping
                   the swap is allowed there. */
                const oi2 = others[Math.floor(gameRandom(botStream(idx)) * others.length)];
                const ts2 = randomSlot(G.players[oi2], () => true, botStream(idx));
                if (ts2 >= 0) {
                  swapTwoCards(idx, kingFallbackSlot, oi2, ts2);
                  setFx("swap", { p: idx, slot: kingFallbackSlot }, { p: oi2, slot: ts2 }, 1600);
                  announce(p.name + " uses the King to swap one of their cards with one of " + G.players[oi2].name + "'s.", null);
                }
              }
            }
          }
        }
        render();
        await wait(1100);
      }

      /* ============================================================
         ACHIEVEMENTS — earnable in practice games against the
         computer (mode "local") AND in online games against
         friends (mode "online"): the host's browser tracks its own
         seat (player 0) when a round ends, and each guest's browser
         tracks its own seat from the score data the host sends it,
         so every player at the table can earn them. A "game" here
         is a round: each round has a winner, so winning rounds back
         to back builds a streak at the difficulty the game was
         started on (in online games, the difficulty the host set
         for the table), and losing a round resets that difficulty's
         streak. Tracked on this device only — the page keeps no
         storage between visits, so the list starts greyed out
         again on a fresh load.
         When an achievement is newly earned, ACH.hasNew is set and
         the home screen's Achievements button gets a gold outline
         until the player opens the Achievements screen.
         ============================================================ */
      const ACH_DIFF_LABEL = { easy: "Easy", moderate: "Moderate", hard: "Hard" };
      const ACH_DEFS = [
        { id: "john", title: "Beat John Pork", desc: "Win a game with John Pork at the table" }
      ]
      // Win 1 game at each difficulty.
      .concat(["easy", "moderate", "hard"].map(d => ({
        id: "win1_" + d,
        title: "Win 1 game — " + ACH_DIFF_LABEL[d],
        desc: "Win a game against " + ACH_DIFF_LABEL[d] + " — in practice or online"
      })))
      // Winning streaks at each difficulty: 2 and 3 in a row are
      // new; 5, 10 and 15 in a row are the originals, unchanged.
      .concat([2, 3, 5, 10, 15].reduce((acc, n) => acc.concat(["easy", "moderate", "hard"].map(d => ({
        id: d + n,
        title: "Win " + n + " games in a row — " + ACH_DIFF_LABEL[d],
        desc: "Win " + n + " games in a row against " + ACH_DIFF_LABEL[d] + " — in practice or online",
        diff: d, target: n
      }))), []))
      // Win with a particular score.
      .concat([
        { id: "score_neg1", title: "Win with a score of −1", desc: "Win a game with a score of −1" },
        { id: "score_0", title: "Win with a score of 0", desc: "Win a game with a score of 0" },
        { id: "score_1", title: "Win with a score of 1", desc: "Win a game with a score of 1" }
      ])
      // Win holding a particular number of cards.
      .concat([
        { id: "cards_0", title: "Win with no cards", desc: "Win a game holding no cards" },
        { id: "cards_1", title: "Win with 1 card", desc: "Win a game holding 1 card" },
        { id: "cards_2", title: "Win with 2 cards", desc: "Win a game holding 2 cards" },
        { id: "cards_3", title: "Win with 3 cards", desc: "Win a game holding 3 cards" },
        { id: "cards_4", title: "Win with 4 cards", desc: "Win a game holding 4 cards" }
      ])
      // Fast wins: "turns" means your own turns in that game,
      // counted in G.turnCounts (a Cambio call counts as a turn).
      .concat([
        { id: "fast_5", title: "Win in less than 5 turns", desc: "Win a game in fewer than 5 of your own turns" },
        { id: "fast_4", title: "Win in less than 4 turns", desc: "Win a game in fewer than 4 of your own turns" },
        { id: "fast_3", title: "Win in less than 3 turns", desc: "Win a game in fewer than 3 of your own turns" }
      ])
      // Table size: win against that many opponents.
      .concat([
        { id: "table_1", title: "Win a 1v1", desc: "Win a game against 1 opponent (2 players at the table)" },
        { id: "table_2", title: "Win vs 2 players", desc: "Win a game against 2 opponents (3 players at the table)" },
        { id: "table_3", title: "Win vs 3 players", desc: "Win a game against 3 opponents (4 players at the table)" },
        { id: "table_4", title: "Win vs 4 players", desc: "Win a game against 4 opponents (5 players at the table)" },
        { id: "table_5", title: "Win vs 5 players", desc: "Win a game against 5 opponents (6 players at the table)" }
      ]);
      const ACH = { unlocked: {}, streaks: { easy: 0, moderate: 0, hard: 0 }, hasNew: false };

      /* Gold outline on the home Achievements button while a newly
         earned achievement is waiting to be seen. */
      function updateAchievementsButton() {
        const btn = $("#btn-achievements");
        if (btn) btn.classList.toggle("ach-new", !!ACH.hasNew);
      }
      function clearNewAchievements() {
        ACH.hasNew = false;
        updateAchievementsButton();
      }
      function achUnlock(id) {
        if (!ACH.unlocked[id]) {
          ACH.unlocked[id] = true;
          ACH.hasNew = true;
          updateAchievementsButton();
        }
      }

      function renderAchievements() {
        const list = $("#ach-list");
        if (!list) return;
        list.innerHTML = "";
        ACH_DEFS.forEach(def => {
          const done = !!ACH.unlocked[def.id];
          const li = document.createElement("li");
          li.className = "ach-item " + (done ? "done" : "locked");
          const medal = document.createElement("span");
          medal.className = "medal"; medal.textContent = "★"; medal.setAttribute("aria-hidden", "true");
          const text = document.createElement("span");
          const b = document.createElement("b"); b.textContent = def.title;
          const desc = document.createElement("span"); desc.className = "ach-desc";
          if (done) desc.textContent = def.desc + " — completed";
          else if (def.diff && ACH.streaks[def.diff] > 0) desc.textContent = def.desc + " · current run: " + ACH.streaks[def.diff] + " in a row";
          else desc.textContent = def.desc;
          text.appendChild(b); text.appendChild(desc);
          li.appendChild(medal); li.appendChild(text);
          list.appendChild(li);
        });
      }

      /* Shared achievement check for one finished game, from the
         point of view of the player in seat `meIdx`. Used by the
         host/local path (seat 0) and by the guest path (the
         guest's own seat in the score data the host sent), so the
         same achievements can be earned against the computer and
         against friends online. opts: { diff, johnPork,
         turnCounts, playerCount }. */
      function applyAchievements(meIdx, winners, scores, counts, opts) {
        opts = opts || {};
        const diff = opts.diff || null;
        const won = (winners || []).indexOf(meIdx) >= 0;
        if (won) {
          if (diff) {
            ACH.streaks[diff] = (ACH.streaks[diff] || 0) + 1;
            // First win at this difficulty, plus every streak
            // target the current run has reached (2, 3, 5, 10, 15).
            achUnlock("win1_" + diff);
            [2, 3, 5, 10, 15].forEach(n => { if (ACH.streaks[diff] >= n) achUnlock(diff + n); });
          }
          // The John Pork challenge: win a game where that bot is
          // at the table.
          if (opts.johnPork) achUnlock("john");
          // Win with a score of −1, 0 or 1: your score in the game
          // you just won (scores are the round-end totals per hand).
          const myScore = (scores && typeof scores[meIdx] === "number") ? scores[meIdx] : null;
          if (myScore === -1) achUnlock("score_neg1");
          if (myScore === 0) achUnlock("score_0");
          if (myScore === 1) achUnlock("score_1");
          // Win holding 0–4 cards: your card count when the game ended.
          const myCards = (counts && typeof counts[meIdx] === "number") ? counts[meIdx] : null;
          if (myCards !== null && myCards >= 0 && myCards <= 4) achUnlock("cards_" + myCards);
          // Fast wins: how many of your own turns the game took you.
          const myTurns = (opts.turnCounts && typeof opts.turnCounts[meIdx] === "number") ? opts.turnCounts[meIdx] : null;
          if (myTurns !== null) {
            if (myTurns < 5) achUnlock("fast_5");
            if (myTurns < 4) achUnlock("fast_4");
            if (myTurns < 3) achUnlock("fast_3");
          }
          // Table size: how many opponents you beat in this game.
          const opponents = (opts.playerCount || 0) - 1;
          if (opponents >= 1 && opponents <= 5) achUnlock("table_" + opponents);
        } else if (diff) {
          ACH.streaks[diff] = 0;
        }
        renderAchievements();
        updateAchievementsButton();
      }

      /* Host / practice path: this browser runs the game (practice
         vs the computer, or hosting an online table, where the
         host is always seat 0). */
      function trackAchievements(winners, scores, counts) {
        if (!G || (G.mode !== "local" && G.mode !== "online")) return;
        applyAchievements(0, winners, scores, counts, {
          diff: G.achDiff || null,
          johnPork: G.players.some(p => p.bot && p.name === "John Pork"),
          turnCounts: G.turnCounts || null,
          playerCount: G.players.length
        });
      }

      /* Guest path: a guest never runs the game — the host sends
         the finished game's score data (winners, scores, counts,
         turn counts and the table's difficulty are all in it), and
         the guest's browser checks it against their own seat. */
      function trackGuestAchievements(data) {
        if (!C || !data || C.myIdx < 0) return;
        applyAchievements(C.myIdx, data.winners || [], data.scores || null, data.counts || null, {
          diff: data.achDiff || null,
          johnPork: (data.players || []).some(p => p.bot && p.name === "John Pork"),
          turnCounts: data.turnCounts || null,
          playerCount: (data.players || []).length
        });
      }
      renderAchievements();

      /* ============================================================
         ROUND END / SCORING
         ============================================================ */
      function endRound() {
        G.phase = "over";
        G.revealAll = true;
        G.reveal = new Set();
        const scores = G.players.map(p => handSum(p));
        const counts = G.players.map(p => p.hand.filter(Boolean).length);
        scores.forEach((s, i) => G.totals[i] += s);
        // Winner: lowest score among the players still IN the
        // round — a player who went out (7 cards) ranks last and
        // can never win it. Tie-break: MOST cards remaining wins;
        // if card counts are also equal, the Cambio caller loses the tie.
        const eligible = G.players.map((p, i) => i).filter(i => !G.players[i].out);
        const lowest = Math.min.apply(null, eligible.map(i => scores[i]));
        let winners = eligible.filter(i => scores[i] === lowest);
        let tieNote = "";
        if (winners.length > 1) {
          const maxCards = Math.max.apply(null, winners.map(i => counts[i]));
          const byCards = winners.filter(i => counts[i] === maxCards);
          if (byCards.length < winners.length) tieNote = "Tie-break: most cards remaining (" + maxCards + ") wins.";
          winners = byCards;
          if (winners.length > 1 && G.cambioCaller !== null && winners.indexOf(G.cambioCaller) >= 0) {
            winners = winners.filter(i => i !== G.cambioCaller);
            tieNote = "Tie-break: equal scores and equal cards — the Cambio caller loses the tie.";
          } else if (winners.length > 1) {
            tieNote = "A dead tie — the round is shared.";
          }
        }
        winners.forEach(i => { G.roundWins[i] = (G.roundWins[i] || 0) + 1; });
        recordDailyResult(winners, scores); // no-op outside a scored Daily
        trackAchievements(winners, scores, counts);
        // Leaderboard order, first to last: lowest score first; ties
        // broken by most cards remaining, then by not being the
        // Cambio caller — the same order the winner was decided by.
        const ranking = G.players.map((p, i) => i).sort((a, b) =>
          ((G.players[a].out ? 1 : 0) - (G.players[b].out ? 1 : 0)) ||
          (scores[a] - scores[b]) || (counts[b] - counts[a]) ||
          ((a === G.cambioCaller ? 1 : 0) - (b === G.cambioCaller ? 1 : 0)) || (a - b));
        const data = {
          round: G.round, scores, counts, totals: G.totals.slice(),
          winners, tieNote, cambioCaller: G.cambioCaller, ranking,
          roundWins: G.roundWins.slice(),
          achDiff: G.achDiff || null,
          turnCounts: G.turnCounts ? G.turnCounts.slice() : null,
          players: G.players.map(p => ({ name: p.name, out: !!p.out, bot: !!p.bot, cards: p.hand.filter(Boolean).map(cardLabel) }))
        };
        G.lastScore = data;
        render();
        broadcast();
        showScoreModal(data, true);
        blip(660);
      }

      /* ---------- Interstitial ad (after a game) ----------
         Scheduled only from showScoreModal() below — i.e. only once
         a round/game has fully finished and its scoreboard is being
         shown. It is never scheduled from any in-game code path, so
         it can never appear during a game or cover the table/cards
         while playing. Shown on phone and computer alike. Further
         guards in showInterstitialAd() re-check, at the moment it
         would appear: cookie consent accepted
         (window.__cambioAdsConsent, set by the consent script at
         the end of the body), and the scoreboard still open.
         Skipping closes it and returns the player to that same
         scoreboard / lobby underneath.
         The slot is display/picture format only — no video ads —
         and Skip unlocks after a 2-second countdown
         ("Skip in 2", then "Skip in 1", then "Skip"). */
      /* Ads are not approved yet: keep the interstitial switched
         off entirely (the slots are also hidden in style.css).
         Set this to true only after AdSense approval, once a real
         display ad unit is in the slot. */
      var adsEnabled = false;
      var interstitialTimer = null;
      var interstitialCountdownTimer = null;
      var interstitialShownKey = null;
      function closeInterstitialAd() {
        if (interstitialCountdownTimer) { clearInterval(interstitialCountdownTimer); interstitialCountdownTimer = null; }
        var overlay = document.getElementById("interstitial-overlay");
        if (overlay) { overlay.classList.remove("open"); overlay.hidden = true; }
      }
      function cancelInterstitialAd() {
        if (interstitialTimer) { clearTimeout(interstitialTimer); interstitialTimer = null; }
        closeInterstitialAd();
      }
      function showInterstitialAd() {
        if (!adsEnabled) return;
        var overlay = document.getElementById("interstitial-overlay");
        var skipBtn = document.getElementById("interstitial-skip");
        if (!overlay || !skipBtn) return;
        if (window.__cambioAdsConsent !== true) return;
        var scoreOverlay = document.getElementById("score-overlay");
        if (!scoreOverlay || !scoreOverlay.classList.contains("open")) return;
        overlay.hidden = false;
        overlay.classList.add("open");
        var remaining = 2;
        skipBtn.disabled = true;
        skipBtn.textContent = "Skip in " + remaining;
        if (interstitialCountdownTimer) clearInterval(interstitialCountdownTimer);
        interstitialCountdownTimer = setInterval(function () {
          remaining--;
          if (remaining > 0) {
            skipBtn.textContent = "Skip in " + remaining;
          } else {
            clearInterval(interstitialCountdownTimer); interstitialCountdownTimer = null;
            skipBtn.disabled = false;
            skipBtn.textContent = "Skip";
            try { skipBtn.focus(); } catch (e) {}
          }
        }, 1000);
      }
      function scheduleInterstitialAd(data) {
        if (!adsEnabled) return;
        if (!data) return;
        if (window.__cambioAdsConsent !== true) return;
        var key = [data.round, (data.scores || []).join(","), (data.roundWins || []).join(","), (data.players || []).map(function (p) { return p.name; }).join("|")].join("::");
        if (interstitialShownKey === key) return;
        interstitialShownKey = key;
        if (interstitialTimer) clearTimeout(interstitialTimer);
        /* The scoreboard itself opens 700ms after showScoreModal();
           wait a little longer so it is seen first, then show the
           interstitial over it. Closing the scoreboard (Next round /
           Back to menu / next round starting) cancels this via the
           observer below. */
        interstitialTimer = setTimeout(function () {
          interstitialTimer = null;
          showInterstitialAd();
        }, 1600);
      }
      (function setupInterstitialAd() {
        var skipBtn = document.getElementById("interstitial-skip");
        if (skipBtn) skipBtn.addEventListener("click", function () {
          if (skipBtn.disabled) return;
          closeInterstitialAd();
        });
        var scoreOverlay = document.getElementById("score-overlay");
        if (scoreOverlay && window.MutationObserver) {
          new MutationObserver(function () {
            if (!scoreOverlay.classList.contains("open")) {
              /* Scoreboard closed — a new round / session is starting,
                 so nothing may appear over the table. Cancel any
                 pending interstitial, close any showing one, and
                 allow the next finished game to show one again. */
              cancelInterstitialAd();
              interstitialShownKey = null;
            }
          }).observe(scoreOverlay, { attributes: true, attributeFilter: ["class"] });
        }
      })();

      function showScoreModal(data, canControl) {
        const winnerNames = data.winners.map(i => data.players[i].name).join(" and ");
        const daily = (G && G.daily) ? G.daily : null;
        $("#score-title").textContent = daily
          ? "Daily #" + daily.number + " — " + (data.winners.indexOf(0) >= 0 ? "you win" : winnerNames + " wins")
          : data.winners.length > 1
            ? "Round " + data.round + " — shared by " + winnerNames
            : "Round " + data.round + " — " + winnerNames + " wins";
        $("#score-sub").textContent =
          (data.cambioCaller !== null && data.cambioCaller !== undefined
            ? data.players[data.cambioCaller].name + " called Cambio. "
            : "") + (data.tieNote || "") +
          (daily
            ? " Today's fact: " + daily.fact.fact +
              (daily.startingLabels && daily.startingLabels.length === 2
                ? " Your two known bottom cards were " + daily.startingLabels[0] + " and " + daily.startingLabels[1] +
                  ", matching " + dailyFactMatchText(daily.fact) + " in order."
                : "") +
              (daily.replay ? " Practice replay — this result doesn't count." : "")
            : "");
        const body = $("#score-body"); body.innerHTML = "";
        const order = (data.ranking && data.ranking.length) ? data.ranking : data.players.map((p, i) => i);
        order.forEach((i, pos) => {
          const p = data.players[i];
          const tr = document.createElement("tr");
          if (data.winners.indexOf(i) >= 0) tr.className = "winner";
          const td0 = document.createElement("td"); td0.textContent = String(pos + 1);
          const td1 = document.createElement("td"); td1.textContent = p.name + (p.out ? " (OUT — 7 cards)" : "") + (i === data.cambioCaller ? " (called Cambio)" : "");
          const td3 = document.createElement("td"); td3.className = "num"; td3.textContent = data.scores[i];
          const td4 = document.createElement("td"); td4.className = "num"; td4.textContent = (data.roundWins ? data.roundWins[i] : 0);
          tr.appendChild(td0); tr.appendChild(td1); tr.appendChild(td3); tr.appendChild(td4);
          body.appendChild(tr);
        });
        /* Daily: the result is shown straight away in this modal
           (title, fact and score table above, share preview,
           streak and countdown below them) and the two buttons
           are Copy result and Main menu, side by side — there is
           no intermediate "Daily result" step any more. A
           practice replay copies the scored result recorded
           earlier, never the replay's own score. Normal rounds
           keep Next round / Back to menu exactly as before. */
        $("#score-modal").classList.toggle("daily-end", !!daily);
        $("#score-btns").classList.toggle("daily-end", !!daily);
        const dailyBox = $("#score-daily");
        dailyBox.hidden = !daily;
        $("#score-daily-replay").hidden = !daily;
        $("#score-home").textContent = daily ? "Main menu" : "Back to menu";
        $("#score-next").textContent = daily ? "Copy result" : "Next round";
        if (daily) {
          const result = dailyState.results[daily.dateKey] || {
            number: daily.number, won: data.winners.indexOf(0) >= 0,
            score: data.scores[0], turns: (data.turnCounts && data.turnCounts[0]) || 0
          };
          $("#score-daily-label").textContent = daily.replay
            ? "Your scored result to share"
            : "Your result to share";
          $("#score-daily-share").value = dailyShareText(result);
          $("#score-daily-copy-msg").textContent = "";
          dailyBox.dataset.dateKey = daily.dateKey;
          dailyBox.dataset.number = String(daily.number);
          $("#score-daily-streak").textContent = dailyState.history.length
            ? "Day streak: " + dailyState.streak + " · "
            : "";
          updateScoreDailyCountdown();
        }
        $("#score-btns").style.display = canControl ? "" : "none";
        $("#score-wait").hidden = !!canControl;
        setTimeout(() => $("#score-overlay").classList.add("open"), 700);
        scheduleInterstitialAd(data);
      }
      $("#score-next").addEventListener("click", () => {
        /* Daily: this button is Copy result — copying leaves the
           result on screen, it does not close the modal. */
        if (G && G.daily) { copyDailyShare($("#score-daily-share"), $("#score-daily-copy-msg")); return; }
        $("#score-overlay").classList.remove("open");
        if (!G) return;
        newRound(session);
      });
      $("#score-home").addEventListener("click", () => { endSession(); updateDailyButton(); show("home"); });
      /* Practice replay from the Daily end-of-game modal: a small
         text link under the two main buttons. If midnight UK
         time has passed since this game, the new Daily has not
         been played yet, so go to its screen instead of
         replaying it for practice first. */
      $("#score-daily-replay").addEventListener("click", () => {
        if (!G || !G.daily) return;
        if (G.daily.dateKey !== dailyDateKey()) {
          endSession(); renderDailyScreen(); show("daily"); return;
        }
        startDaily(true);
      });

      /* ---------- Winner fireworks around the scoreboard ----------
         When the final scoreboard pops up, bursts go off around
         the modal (never over its text) for as long as it stays
         open. Canvas-based, pointer-events: none, and skipped
         entirely for reduced-motion. Starts/stops automatically
         by watching the overlay's open class, so it works for
         practice, host and guest screens alike. */
      (function setupFireworks() {
        const overlay = $("#score-overlay");
        const canvas = $("#fireworks-canvas");
        if (!overlay || !canvas || !canvas.getContext) return;
        const ctx = canvas.getContext("2d");
        const COLORS = ["#e3b341", "#ffd76a", "#b3272d", "#ff8a75", "#7ec8a9", "#fdf3d0", "#ffffff"];
        /* Burst spots framing the modal: corners, sides and top —
           deliberately kept away from the centre where the
           scoreboard itself sits. */
        const SPOTS = [
          { x: .10, y: .20 }, { x: .90, y: .18 }, { x: .50, y: .10 },
          { x: .14, y: .52 }, { x: .86, y: .50 }, { x: .26, y: .13 },
          { x: .74, y: .12 }, { x: .08, y: .78 }, { x: .92, y: .76 }
        ];
        let raf = null, timers = [], particles = [], running = false, spotIdx = 0;
        function reducedMotion() {
          return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        }
        function sizeCanvas() {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
          canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        function burst(fx, fy) {
          const cx = fx * window.innerWidth, cy = fy * window.innerHeight;
          const base = COLORS[Math.floor(Math.random() * COLORS.length)];
          const n = 46 + Math.floor(Math.random() * 22);
          for (let i = 0; i < n; i++) {
            const ang = (i / n) * Math.PI * 2 + Math.random() * .18;
            const sp = 1.4 + Math.random() * 3.9;
            particles.push({
              x: cx, y: cy,
              vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - .6,
              life: 1, decay: .008 + Math.random() * .010,
              size: 1.6 + Math.random() * 2.2,
              color: Math.random() < .28 ? "#ffffff" : base
            });
          }
          /* A few falling sparks for the classic firework tail. */
          for (let i = 0; i < 10; i++) {
            particles.push({
              x: cx + (Math.random() - .5) * 30, y: cy + (Math.random() - .5) * 30,
              vx: (Math.random() - .5) * .7, vy: .6 + Math.random() * 1.2,
              life: 1, decay: .012 + Math.random() * .012,
              size: 1.2 + Math.random() * 1.4, color: "#ffd76a"
            });
          }
        }
        function tick() {
          if (!running) return;
          ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
          particles = particles.filter(p => p.life > 0);
          for (const p of particles) {
            p.vy += .045; p.vx *= .985; p.vy *= .992;
            p.x += p.vx; p.y += p.vy; p.life -= p.decay;
            ctx.globalAlpha = Math.max(p.life, 0);
            ctx.fillStyle = p.color;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
          }
          ctx.globalAlpha = 1;
          raf = requestAnimationFrame(tick);
        }
        function launchNext(delay) {
          const t = setTimeout(() => {
            if (!running) return;
            const s = SPOTS[spotIdx % SPOTS.length]; spotIdx++;
            burst(s.x, s.y);
            /* Opening volley is brisk, then it settles to a
               gentle burst every second or so while the
               scoreboard stays up. */
            launchNext(spotIdx <= SPOTS.length ? 240 : 1150);
          }, delay);
          timers.push(t);
        }
        function start() {
          if (running || reducedMotion()) return;
          running = true; particles = []; spotIdx = 0;
          sizeCanvas();
          tick();
          launchNext(60);
        }
        function stop() {
          running = false;
          timers.forEach(clearTimeout); timers = [];
          if (raf) cancelAnimationFrame(raf); raf = null;
          particles = [];
          ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        }
        window.addEventListener("resize", () => { if (running) sizeCanvas(); });
        new MutationObserver(() => {
          if (overlay.classList.contains("open")) start(); else stop();
        }).observe(overlay, { attributes: true, attributeFilter: ["class"] });
        if (overlay.classList.contains("open")) start();
      })();

      /* In a practice game there is nothing to send anywhere. In an
         online game the host is authoritative: after every move it
         sends each remote guest a personal view of the table (their
         own known cards visible, everyone else's hidden except what
         the rules let them see). Defined in the online section. */
      function broadcast() { if (typeof broadcastOnline === "function") broadcastOnline(); }

      /* ============================================================
         RENDERING (host / practice view — you are player 0)
         ============================================================ */
      function setControls(btns) {
        const host = $("#controls"); host.innerHTML = "";
        for (const b of btns) {
          const btn = document.createElement("button");
          btn.className = "btn " + (b.cls || "");
          btn.textContent = b.label;
          if (b.disabled) btn.disabled = true;
          btn.addEventListener("click", b.fn);
          host.appendChild(btn);
        }
      }

      function cardEl(card, opts) {
        opts = opts || {};
        const d = document.createElement("div");
        if (!card) {
          d.className = "card empty";
          if (opts.emptyLabel) {
            const lab = document.createElement("span"); lab.className = "empty-label";
            lab.textContent = opts.emptyLabel; d.appendChild(lab);
          }
          return d;
        }
        if (card.hidden || !opts.faceUp) {
          d.className = "card back";
        } else {
          d.className = "card" + (card.red ? " red" : "") + (card.rank === "JOKER" ? " joker" : "");
          const corner = document.createElement("span"); corner.className = "corner";
          corner.textContent = card.rank === "JOKER" ? "★" : card.rank;
          const big = document.createElement("span"); big.className = "big";
          big.textContent = card.rank === "JOKER" ? "★" : card.suit;
          const rankUnder = document.createElement("span");
          rankUnder.style.cssText = "position:absolute;bottom:4px;left:0;right:0;text-align:center;font-size:12px;";
          rankUnder.textContent = card.rank === "JOKER" ? "JOKER" : card.rank;
          d.appendChild(corner); d.appendChild(big); d.appendChild(rankUnder);
        }
        if (opts.chip) {
          const chip = document.createElement("span"); chip.className = "known-chip";
          /* Red King only: its memory-aid label is red so the
             player can tell at a glance it's the -1 red King,
             not a 10-point black King. All other labels stay black. */
          if (opts.chipRed || (card && card.rank === "K" && card.red) || opts.chip === "K♥" || opts.chip === "K♦") chip.classList.add("red-king");
          chip.textContent = opts.chip; d.appendChild(chip);
        }
        if (opts.tappable) { d.classList.add("tappable"); d.setAttribute("role", "button"); }
        if (opts.snapTappable) { d.classList.add("snap-tappable"); d.setAttribute("role", "button"); }
        if (opts.onClick) d.addEventListener("click", opts.onClick);
        return d;
      }

      function localCanTap(pIdx, slot) {
        if (!G) return false;
        if (G.tutorial) return false;
        if (G.freeSnapPendingGive && G.freeSnapPendingGive.idx === 0) return pIdx === 0;
        if (G.phase === "snap") {
          if (!G.snap) return false;
          if (G.snap.pendingGive) return G.snap.pendingGive.idx === 0 && pIdx === 0;
          if (G.players[0].out) return false; // you're out of this round — spectating
          if (G.cambioCaller === 0) return false; // you called Cambio: no snapping at all — sit and wait
          return pIdx !== G.cambioCaller; // any card on the table except the caller's (immune)
        }
        /* Anytime snap: cards are tappable for a snap even while
           the game is waiting on someone else (or on you) to draw
           or use a power. A failed snap never removes this — you
           can always try another snap straight away. */
        if (freeSnapAvailableFor(0)) return pIdx !== G.cambioCaller;
        if (G.turn !== 0) return false;
        if (G.phase === "chooseSwap") return pIdx === 0;
        if (G.phase === "powerTarget") {
          if (G.powerStage === "look" || G.powerStage === "swapFirst" || G.powerStage === "swapSecond")
            return pIdx !== G.cambioCaller && !G.players[pIdx].out;
          return false;
        }
        return false;
      }
      /* True when this card is tappable ONLY because a snap is
         possible (a snap window, or an anytime snap while the game
         waits on someone else). Those cards get no gold outline —
         players know any card can be snapped — so the gold
         just-placed highlight on a card that was picked up and put
         down is the only gold ring on the table and can be seen at
         a glance. Taps for your own turn action (choosing a card
         to swap in, a power target, or the card to give away
         after snapping an opponent) keep the gold outline. */
      function localSnapOnlyTap(pIdx) {
        if (!G || !localCanTap(pIdx, 0)) return false;
        if (G.freeSnapPendingGive && G.freeSnapPendingGive.idx === 0) return false; // choosing a card to give
        if (G.phase === "snap") {
          if (G.snap && G.snap.pendingGive) return false; // choosing a card to give
          return true;
        }
        return freeSnapAvailableFor(0);
      }
      function localCardAction(pIdx, slot) {
        if (!G) return;
        if (G.tutorial) { tutorialAction({ type: "card", p: pIdx, slot }); return; }
        if (G.freeSnapPendingGive && G.freeSnapPendingGive.idx === 0 && pIdx === 0) { submitAction(0, { type: "give", slot }); return; }
        if (G.phase === "snap") {
          if (G.snap && G.snap.pendingGive && G.snap.pendingGive.idx === 0) { submitAction(0, { type: "give", slot }); return; }
          if (pIdx === G.cambioCaller || G.cambioCaller === 0) { submitAction(0, { type: "snap", p: pIdx, slot }); return; }
          /* Two-tap snap: first tap lifts/selects the card (still
             face down), second tap on the SAME card snaps it. */
          const topCard = G.discard[G.discard.length - 1];
          const discId = topCard ? topCard.id : null;
          if (localSnapPick && localSnapPick.p === pIdx && localSnapPick.slot === slot && localSnapPick.discId === discId) {
            localSnapPick = null;
            submitAction(0, { type: "snap", p: pIdx, slot });
          } else {
            localSnapPick = { p: pIdx, slot, discId };
            noteTo(0, "Card lifted and selected — tap the same card again to snap it, or tap a different card to change your selection.");
            pokeSnapTimer(6000); // give time for the confirming tap
            blip(500);
            render();
          }
          return;
        }
        if (freeSnapAvailableFor(0) || (G.cambioCaller === 0 && ["chooseSource", "chooseSwap", "bot", "idle", "powerReady", "powerTarget"].indexOf(G.phase) >= 0)) {
          /* Anytime snap, two taps as usual: first tap lifts and
             selects the card, second tap on the same card snaps
             it. (If you are the Cambio caller, the attempt is
             passed on so the table can tell you why not.) */
          if (pIdx === G.cambioCaller || G.cambioCaller === 0) { localSnapPick = null; submitAction(0, { type: "snap", p: pIdx, slot }); return; }
          const topCardF = G.discard[G.discard.length - 1];
          const discIdF = topCardF ? topCardF.id : null;
          if (localSnapPick && localSnapPick.p === pIdx && localSnapPick.slot === slot && localSnapPick.discId === discIdF) {
            localSnapPick = null;
            submitAction(0, { type: "snap", p: pIdx, slot });
          } else {
            localSnapPick = { p: pIdx, slot, discId: discIdF };
            noteTo(0, "Card lifted and selected — tap the same card again to snap it, or tap a different card to change your selection.");
            blip(500);
            render();
          }
          return;
        }
        if (G.phase === "powerReady") {
          /* Power is ready but no button has been pressed yet —
             card taps deliberately do nothing here. */
          noteTo(0, isHeadsUpGame()
            ? "Press Use power next to your cards to use the power, or Do not use power to skip it — tapping a card first does nothing."
            : "Press Use power next to your cards first, then tap a card to use the power.");
          render();
          return;
        }
        if (G.phase === "chooseSwap" && pIdx === 0) submitAction(0, { type: "swap", slot });
        else if (G.phase === "powerTarget") submitAction(0, { type: "target", p: pIdx, slot });
      }

      /* Animation tracking: remember which card sat where last render so a
         changed card can be animated travelling into its new spot. */
      const animPrev = { discardId: null, drawnId: null, hands: {} };
      const animPrevC = { discardId: null, drawnId: null, hands: {} };
      function noteHandAnim(prev, pIdx, slot, card, el) {
        const key = pIdx + "-" + slot;
        const id = card ? card.id : null;
        /* Any change of card in a slot animates the new card
           travelling in — including a card arriving in a slot that
           was empty (a penalty card, a given card), so a pick-up
           or put-down can be followed wherever it lands. */
        if (prev.hands[key] !== undefined && id !== null && prev.hands[key] !== id)
          el.classList.add("anim-swapin");
        prev.hands[key] = id;
      }
      /* No turn banner above the felt: it appeared and disappeared
         and pushed the whole table up and down. Whose turn it is is
         shown by the gold highlight around that player's area and
         the "Your turn" badge on your own name — all inside the
         felt, so the table never moves. The clockwise order itself
         is shown by the 1st / 2nd / 3rd … badge on every player's
         name — there is deliberately no separate turn-order strip
         on the felt, as the badges say everything it did. */

      const dealSeen = new Set(), dealSeenC = new Set();
      const flipSeen = new Set(), flipSeenC = new Set();
      const fxSeen = new Set(), fxSeenC = new Set();
      /* Power-effect highlight: the animation class for a card the
         first time a given look/swap effect touches it (the seen set
         stops re-renders restarting the animation). Face-up cards
         skip it — the flip animation already shows them being read. */
      function fxClassFor(fx, active, pIdx, slot, seen, faceUp) {
        if (!fx || !active) return "";
        const hit = fx.kind === "look"
          ? (fx.p === pIdx && fx.slot === slot)
          : ((fx.p === pIdx && fx.slot === slot) || (fx.p2 === pIdx && fx.slot2 === slot));
        if (!hit) return "";
        /* A LOOKED-AT card keeps its gold circle for the whole
           time the effect is live — every player must be able to
           see which card was looked at, on every re-render, not
           just the first one. (Face-up cards get it too: the ring
           sits around the card, the flip shows its face only to
           the player using the power.) */
        if (fx.kind === "look") return "fx-look";
        if (faceUp) return "";
        const key = fx.id + "-" + pIdx + "-" + slot;
        if (seen.has(key)) return "";
        seen.add(key);
        return "fx-swap";
      }
      function isLookHit(fx, active, pIdx, slot) {
        return !!(fx && active && fx.kind === "look" && fx.p === pIdx && fx.slot === slot);
      }
      function addLookTag(el) {
        const tag = document.createElement("span");
        tag.className = "look-tag"; tag.textContent = "Looked at";
        el.appendChild(tag);
      }
      /* Power pop-up: "Will is using a Queen" — shown to the
         whole table while a power is being used, so everyone
         knows who they are waiting for. */
      function renderPowerPopup(idx, pw, names) {
        const el = $("#power-popup");
        if (!el) return;
        if (idx === null || idx === undefined || idx < 0 || !pw || !names || !names[idx]) { el.hidden = true; el.textContent = ""; return; }
        const pwName = pw === "king" ? "King" : pw === "queen" ? "Queen" : "Jack";
        el.textContent = names[idx] + " is using a " + pwName;
        el.hidden = false;
      }
      /* Call Cambio button for the LEFT slot beside your cards.
         Always rendered: gold and tappable only when it really is
         your turn to call Cambio, greyed out and disabled at every
         other time (other players' turns, other phases, or once
         Cambio has already been called this round). */
      function makeCambioButton(opts) {
        const b = document.createElement("button");
        b.type = "button"; b.className = "side-cambio-btn";
        b.textContent = "Call Cambio!";
        if (opts && opts.active) {
          if (opts.onClick) b.addEventListener("click", opts.onClick);
        } else {
          b.classList.add("is-unavailable"); b.disabled = true;
          b.setAttribute("aria-disabled", "true");
        }
        return b;
      }
      /* "Do not use power" — one-versus-one ONLY. It sits under
         Use power in the same right-hand slot so the two choices
         read as a pair: use it, or skip it. It is never created
         for tables of three or more, where powers are mandatory. */
      function makeSkipPowerButton(opts) {
        const b = document.createElement("button");
        b.type = "button"; b.className = "skip-power-btn";
        b.textContent = "Do not use power";
        if (opts && opts.onClick) b.addEventListener("click", opts.onClick);
        return b;
      }
      /* The power-ready buttons for the right-hand slot: just
         Use power when powers are mandatory (3+ players), or a
         stacked Use / Do not use pair in one-versus-one. */
      function makePowerReadyButtons(opts) {
        opts = opts || {};
        if (!opts.optional) return makeUsePowerButton({ onClick: opts.onUse, wobble: opts.wobble });
        const stack = document.createElement("div");
        stack.className = "power-choice-stack";
        stack.appendChild(makeUsePowerButton({ onClick: opts.onUse, wobble: opts.wobble }));
        stack.appendChild(makeSkipPowerButton({ onClick: opts.onSkip }));
        return stack;
      }
      /* Use power button, in its three states: greyed out (no
         power waiting — the normal state), ready to press (gold),
         or — after it has been pressed — showing the 10-second
         countdown as a translucent sweep + number on top of it. */
      function makeUsePowerButton(opts) {
        const pb = document.createElement("button");
        pb.type = "button"; pb.className = "use-power-btn";
        const label = document.createElement("span"); label.className = "up-label";
        if (opts && opts.unavailable) {
          pb.classList.add("is-unavailable"); pb.disabled = true;
          pb.setAttribute("aria-disabled", "true");
          label.textContent = "✦ Use power";
          pb.appendChild(label);
        } else if (opts && opts.deadline) {
          pb.classList.add("timing"); pb.disabled = true;
          pb.dataset.powerDeadline = String(opts.deadline);
          pb.dataset.powerTotal = String(opts.total || 10000);
          const secs = Math.max(0, Math.ceil((opts.deadline - Date.now()) / 1000));
          label.textContent = "✦ Using power — " + secs + "s left";
          const sweep = document.createElement("span"); sweep.className = "up-sweep";
          const count = document.createElement("span"); count.className = "up-count"; count.textContent = String(secs);
          pb.appendChild(sweep); pb.appendChild(count); pb.appendChild(label);
        } else {
          if (opts && opts.wobble) pb.classList.add("wobble");
          label.textContent = "✦ Use power";
          pb.appendChild(label);
          if (opts && opts.onClick) pb.addEventListener("click", opts.onClick);
        }
        return pb;
      }
      /* One ticker keeps every on-screen power countdown honest:
         it updates the translucent number, the sweep and the
         label from the button's deadline, wherever it is. */
      setInterval(() => {
        document.querySelectorAll("[data-power-deadline]").forEach(btn => {
          const dl = Number(btn.dataset.powerDeadline), total = Number(btn.dataset.powerTotal) || 10000;
          const rem = Math.max(0, dl - Date.now());
          const secs = Math.ceil(rem / 1000);
          const count = btn.querySelector(".up-count"); if (count) count.textContent = String(secs);
          const sweep = btn.querySelector(".up-sweep"); if (sweep) sweep.style.width = Math.min(100, Math.max(0, (1 - rem / total) * 100)) + "%";
          const label = btn.querySelector(".up-label"); if (label) label.textContent = rem > 0 ? "✦ Using power — " + secs + "s left" : "✦ Time's up";
        });
      }, 100);
      /* Flip/bend a card the first time it is turned face-up to be
         looked at; forget it once it goes face-down again so the
         next look flips it afresh. */
      function maybeFlipAnim(seen, el, card, shouldFlip) {
        if (!card || !card.id) return;
        if (!shouldFlip) { seen.delete(card.id); return; }
        if (seen.has(card.id)) return;
        seen.add(card.id);
        el.classList.add("anim-flip");
      }
      /* The CAMBIO! stamp slams in once per call (per round + caller),
         then renders settled so re-renders don't slam it again. */
      let cambioStampKey = null;
      function makeCambioStamp(key) {
        const el = document.createElement("div");
        el.className = "cambio-stamp" + (cambioStampKey === key ? " settled" : "");
        cambioStampKey = key;
        el.textContent = "CAMBIO!";
        el.setAttribute("aria-label", "Cambio called — this player's cards are immune");
        return el;
      }
      /* The SNAP! burst pops in once per snap (keyed by its
         sequence number), then renders settled so the re-renders
         that follow never pop it a second time. */
      let snapBurstKey = null;
      function makeSnapBurst(seq) {
        const el = document.createElement("div");
        el.className = "snap-burst" + (snapBurstKey === seq ? " settled" : "");
        snapBurstKey = seq;
        el.textContent = "SNAP!";
        el.setAttribute("aria-label", "Snapped");
        return el;
      }
      /* The OUT! stamp slams in once per player per round, then
         renders settled — same pattern as the CAMBIO! stamp. */
      let outStampKey = null;
      function makeOutStamp(key) {
        const el = document.createElement("div");
        el.className = "out-stamp" + (outStampKey === key ? " settled" : "");
        outStampKey = key;
        el.textContent = "OUT!";
        el.setAttribute("aria-label", "Out of this round — seven cards");
        return el;
      }
      function makeImmuneBadge() {
        const el = document.createElement("div");
        el.className = "immune-badge";
        el.textContent = "Immune — can't be swapped, looked at or snapped";
        return el;
      }
      function maybeDealAnim(seen, el, card, order) {
        if (!card || seen.has(card.id)) return;
        seen.add(card.id);
        el.classList.add("anim-deal");
        el.style.animationDelay = (order * 175) + "ms";
      }
      /* Shared builder for the wheel spinner panel (every game).
         opts: names (the players still ON the wheel for this spin),
         allNames (every player, for the decided-order list),
         viewerIdx (index into names, or -1 if the viewer is already
         placed / not on this wheel), wheel (normalised, or null) */
      const WHEEL_COLORS = ["#b3272d", "#146638", "#12598c", "#c1912a", "#5f2f68", "#12736b"];
      let wheelAnimKey = null;
      function ordinalLabel(n) { return n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : n + "th"; }
      function buildWheelPanel(opts) {
        const panel = $("#wheel-panel");
        const w = opts.wheel;
        if (!w || !w.active) { panel.hidden = true; panel.innerHTML = ""; return; }
        panel.hidden = false; panel.innerHTML = "";
        const h = document.createElement("h3");
        h.textContent = w.done ? "Turn order decided!" : "Deciding the turn order — spinning for " + ordinalLabel(w.spinForPos || 1);
        panel.appendChild(h);
        const wrap = document.createElement("div"); wrap.className = "wheel-wrap";
        const pointer = document.createElement("div"); pointer.className = "wheel-pointer";
        wrap.appendChild(pointer);
        const disc = document.createElement("div"); disc.className = "wheel-disc";
        const displayNames = opts.names.length ? opts.names : (w.orderNames || []);
        const n = Math.max(displayNames.length, 1), seg = 360 / n;
        disc.style.background = "conic-gradient(" + displayNames.map((nm, i) => WHEEL_COLORS[i % WHEEL_COLORS.length] + " " + (i * seg) + "deg " + ((i + 1) * seg) + "deg").join(", ") + ")";
        displayNames.forEach((nm, i) => {
          const lab = document.createElement("div"); lab.className = "wheel-label";
          lab.style.transform = "rotate(" + (i * seg + seg / 2) + "deg)";
          const sp = document.createElement("span"); sp.textContent = nm + (i === opts.viewerIdx ? " (you)" : "");
          lab.appendChild(sp); disc.appendChild(lab);
        });
        wrap.appendChild(disc);
        const hub = document.createElement("div"); hub.className = "wheel-hub"; hub.textContent = "★";
        wrap.appendChild(hub);
        panel.appendChild(wrap);
        const st = document.createElement("p"); st.className = "fd-status";
        if (w.done) st.textContent = "Turn order: " + (w.orderNames || []).join(" → ") + " — dealing 4 cards each…";
        else if (w.intro) st.textContent = "Get ready — the wheel is about to spin for " + ordinalLabel(w.spinForPos || 1) + "…";
        else if (w.spinning) st.textContent = "Spinning for " + ordinalLabel(w.spinForPos || 1) + "…";
        else st.textContent = (opts.names[w.winner] || "") + " takes " + ordinalLabel(w.spinForPos || 1) + " — next spin coming up…";
        panel.appendChild(st);
        if (w.orderNames && w.orderNames.length) {
          const ord = document.createElement("p");
          ord.textContent = "Decided so far: " + w.orderNames.map((nm, i) => ordinalLabel(i + 1) + " " + nm).join(" · ");
          panel.appendChild(ord);
        }
        const key = (w.startedAt || 0) + "-" + w.rotation;
        if (!w.spinning) {
          wheelAnimKey = key;
          disc.style.transform = "rotate(" + w.rotation + "deg)";
        } else if (wheelAnimKey !== key) {
          wheelAnimKey = key;
          disc.style.transform = "rotate(0deg)";
          requestAnimationFrame(() => requestAnimationFrame(() => {
            disc.style.transition = "transform " + w.durationMs + "ms cubic-bezier(.1,.7,.08,1)";
            disc.style.transform = "rotate(" + w.rotation + "deg)";
          }));
        } else {
          disc.style.transform = "rotate(" + w.rotation + "deg)";
        }
      }

      /* Shared builder for the draw-to-go-first panel. opts:
         names, fd (normalised), viewerIdx, onPick(fanIdx) or null */
      function buildFirstDrawPanel(opts) {
        const panel = $("#first-draw-panel");
        if (!panel) return; // the draw-a-card panel has been removed — the wheel decides the order now
        const fd = opts.fd;
        if (!fd || !fd.active) { panel.hidden = true; panel.innerHTML = ""; return; }
        panel.hidden = false; panel.innerHTML = "";
        const h = document.createElement("h3"); h.textContent = "Draw to go first" + (fd.drawNo > 1 ? " — tie-break draw " + fd.drawNo : "");
        panel.appendChild(h);
        const expl = document.createElement("p");
        expl.textContent = "Each player picks one card from the fanned-out face-down deck. All picks are revealed together and the best card goes first — best is the LOWEST Cambio value: red King −1 is best, then Joker 0, Ace 1, 2, 3 … up to 10, Jack, Queen and black King (10), the worst. If there's a tie for best, only the tied players draw again.";
        panel.appendChild(expl);
        const st = document.createElement("p"); st.className = "fd-status";
        if (fd.revealed && fd.winner !== null && fd.winner !== undefined) st.textContent = opts.names[fd.winner] + " drew the best card and goes first — dealing 4 cards each…";
        else if (fd.revealed) st.textContent = "Revealed! Ranking, best first:";
        else if (opts.isContender && !opts.hasPicked) st.textContent = "Your pick — tap one face-down card in the fan.";
        else if (opts.isContender && opts.hasPicked) st.textContent = "You've picked — waiting for the others, then all cards reveal together.";
        else st.textContent = "Tie-break: the tied players are picking — watch for the reveal.";
        panel.appendChild(st);
        if (!fd.revealed) {
          const fan = document.createElement("div"); fan.className = "fan";
          for (let fi = 0; fi < fd.fanCount; fi++) {
            const takenBy = fd.takenBy ? fd.takenBy[fi] : undefined;
            const isMine = takenBy !== undefined && Number(takenBy) === opts.viewerIdx;
            const el = cardEl({ hidden: true }, {});
            if (takenBy !== undefined) el.classList.add("taken");
            if (isMine) el.classList.add("mine");
            const canPick = opts.onPick && opts.isContender && !opts.hasPicked && takenBy === undefined;
            if (canPick) { el.classList.add("tappable"); el.setAttribute("role", "button"); const idx = fi; el.addEventListener("click", () => opts.onPick(idx)); }
            fan.appendChild(el);
          }
          panel.appendChild(fan);
        }
        const ul = document.createElement("ul"); ul.className = "fd-picks";
        const rows = fd.revealed && fd.ranking && fd.ranking.length
          ? fd.ranking.map((r, ri) => ({ player: r.player, label: "#" + (ri + 1) + "  " + opts.names[r.player], card: r.card, value: r.value, winner: fd.bestValue !== null && r.value === fd.bestValue }))
          : fd.contenders.map(pi => ({ player: pi, label: opts.names[pi], card: null, value: null, winner: false }));
        for (const row of rows) {
          const li = document.createElement("li");
          if (row.winner && fd.revealed) li.className = "winner";
          const a = document.createElement("span"); a.textContent = row.label + (row.player === opts.viewerIdx ? " (you)" : "");
          const b = document.createElement("span"); b.className = "fd-card";
          if (fd.revealed && row.card) b.textContent = cardLabel(row.card) + " · value " + row.value + (row.winner ? " — best, goes first" : "");
          else b.textContent = (fd.takenBy && Object.keys(fd.takenBy).some(k => Number(fd.takenBy[k]) === row.player)) || row.hasPicked ? "Picked ✓" : "Choosing…";
          li.appendChild(a); li.appendChild(b); ul.appendChild(li);
        }
        panel.appendChild(ul);
      }

      function render() {
        if (!G) return;
        /* A lifted snap selection lives as long as the discard
           card it was made against is still on top — in a snap
           window or at any other point in the game. */
        if (localSnapPick) {
          const topNow = G.discard[G.discard.length - 1];
          if (!topNow || localSnapPick.discId !== topNow.id) localSnapPick = null;
        }
        renderPowerPopup(G.powerPopupIdx, G.powerPopupPw, G.players.map(p => p.name));
        buildWheelPanel({
          names: !G.wheel ? [] : (G.wheel.remaining && G.wheel.remaining.length ? G.wheel.remaining.map(i => G.players[i].name) : (G.wheel.order || []).map(i => G.players[i].name)),
          viewerIdx: !G.wheel || !G.wheel.remaining ? -1 : G.wheel.remaining.indexOf(0),
          wheel: !G.wheel ? null : {
            active: G.phase === "wheel", spinning: !!G.wheel.spinning,
            winner: (G.wheel.winnerPos !== undefined && G.wheel.winnerPos >= 0) ? G.wheel.winnerPos : 0, rotation: G.wheel.rotation,
            durationMs: G.wheel.durationMs, startedAt: G.wheel.startedAt,
            spinForPos: G.wheel.spinForPos, done: !!G.wheel.done, intro: !!G.wheel.intro,
            orderNames: (G.wheel.order || []).map(i => G.players[i].name)
          }
        });
        $("#round-label").textContent = G.tutorial
          ? "Tutorial"
          : G.daily
          ? "Daily #" + G.daily.number + (G.daily.replay ? " · practice replay" : "")
          : "Round " + G.round + (G.code ? " · Table " + G.code : "");
        $("#memory-chip").textContent = G.tutorial ? "Tutorial · 3–4 mins" : "Memory aid: " + (G.memoryAid === false ? "Off" : "On");
        $("#you-name").textContent = "";
        (function(){
          const ord = (G.turnOrder && G.turnOrder.length) ? G.turnOrder : G.players.map((p, i) => i);
          const pos = ord.indexOf(0);
          if (pos >= 0 && G.phase !== "wheel") {
            const ob = document.createElement("span"); ob.className = "order-badge"; ob.textContent = ordinal(pos + 1);
            $("#you-name").appendChild(ob);
          }
          const nt = document.createElement("span"); nt.textContent = G.players[0].name + " (you)";
          $("#you-name").appendChild(nt);
        })();
        if (G.turn === 0 && G.phase !== "over" && G.phase !== "peek") {
          const b = document.createElement("span"); b.className = "turn-badge"; b.textContent = "Your turn";
          $("#you-name").appendChild(b);
        }
        const statusEl = $("#status");
        statusEl.textContent = displayStatusFor(0);
        statusEl.className = "status";

        const totals = $("#totals"); totals.innerHTML = "";
        const minTotal = Math.min.apply(null, G.totals);
        G.players.forEach((p, i) => {
          const chip = document.createElement("span");
          chip.className = "chip" + (G.totals[i] === minTotal ? " leader" : "");
          chip.textContent = p.name + ": " + G.totals[i];
          totals.appendChild(chip);
        });

        const opps = $("#opponents"); opps.innerHTML = "";
        /* Opponents sit across the top of the felt, left to right in
           CLOCKWISE turn order from you: you are at the bottom, so
           going clockwise you meet the player who plays straight
           after you first (far left), then the next, and the player
           who plays just before you last (far right). Their seats
           therefore follow the decided 1-2-3-4 order around the
           table — e.g. order Marco, You, Ada, Priya shows Ada,
           Priya, Marco across the top, wrapping back to you. */
        const cwOrder = (G.turnOrder && G.turnOrder.length === G.players.length) ? G.turnOrder : G.players.map((p, i) => i);
        const cwYouPos = cwOrder.indexOf(0);
        const cwOpponents = [];
        for (let k = 1; k < cwOrder.length; k++) cwOpponents.push(cwOrder[(cwYouPos + k) % cwOrder.length]);
        cwOpponents.forEach((i) => {
          const p = G.players[i];
          const zone = document.createElement("div");
          zone.className = "player-zone" + (G.turn === i && G.phase !== "over" ? " active" : "") + (G.cambioCaller === i ? " cambio-immune" : "") + (p.out ? " out-player" : "");
          const name = document.createElement("div"); name.className = "pname";
          if (G.phase !== "wheel") {
            const ob = document.createElement("span"); ob.className = "order-badge"; ob.textContent = ordinal(cwOrder.indexOf(i) + 1);
            name.appendChild(ob);
          }
          const nt = document.createElement("span"); nt.textContent = p.name;
          name.appendChild(nt);
          if (G.turn === i && G.phase !== "over") { const b = document.createElement("span"); b.className = "turn-badge"; b.textContent = "Turn"; name.appendChild(b); }
          if (G.turn === i && G.phase === "bot") { const th = document.createElement("span"); th.className = "thinking"; th.textContent = " · thinking…"; name.appendChild(th); }
          if (G.cambioCaller === i) { const th = document.createElement("span"); th.className = "thinking"; th.textContent = " · called Cambio!"; name.appendChild(th); }
          zone.appendChild(name);
          const hand = document.createElement("div");
          hand.className = "hand" + (p.hand.length > 4 ? " wide" : "");
          p.hand.forEach((c, s) => {
            const faceUp = c && (G.revealAll || ((G.revealViewer === undefined || G.revealViewer === 0) && G.reveal.has(c.id)) || (G.pubReveal && G.pubReveal.id === c.id && Date.now() < G.pubReveal.until));
            const chip = c && !faceUp && G.memoryAid !== false && G.players[0].spy.has(c.id) ? cardLabel(c) : null;
            const tappable = localCanTap(i, s);
            const snapOnly = tappable && localSnapOnlyTap(i);
            const el = cardEl(c, { faceUp, chip, tappable: tappable && !snapOnly, snapTappable: snapOnly, onClick: () => localCardAction(i, s) });
            if (localSnapPick && localSnapPick.p === i && localSnapPick.slot === s && c && localSnapPick.discId === (G.discard[G.discard.length - 1] || {}).id) el.classList.add("snap-armed");
            if (isJustPlaced(i, s, c)) el.classList.add("just-placed");
            if (s >= 6) el.classList.add("seventh-card"); // a 7th card sits on top of the six — no new grid space
            const sbO = activeSnapBanner();
            if (sbO && sbO.p === i && sbO.slot === s) el.appendChild(makeSnapBurst(sbO.seq));
            const fxc = fxClassFor(G.fx, G.fx && Date.now() < G.fx.until, i, s, fxSeen, faceUp);
            if (fxc) el.classList.add(fxc);
            if (isLookHit(G.fx, G.fx && Date.now() < G.fx.until, i, s)) addLookTag(el);
            if (G.phase === "peek" && c) maybeDealAnim(dealSeen, el, c, ((turnOrderPos(i) - turnOrderPos(G.starter) + G.players.length) % G.players.length) * 4 + s);
            else { noteHandAnim(animPrev, i, s, c, el); maybeFlipAnim(flipSeen, el, c, !!faceUp); }
            hand.appendChild(el);
          });
          zone.appendChild(hand);
          if (G.cambioCaller === i) { zone.appendChild(makeCambioStamp(G.round + "-" + i)); zone.appendChild(makeImmuneBadge()); }
          if (p.out) zone.appendChild(makeOutStamp(G.round + "-out-" + i));
          opps.appendChild(zone);
        });

        // While the wheel is deciding the turn order, the draw and
        // discard piles stay off the table — they only appear once
        // the game begins and everyone's four cards are down.
        const pilesEl = $("#piles");
        if (pilesEl) pilesEl.style.display = G.phase === "wheel" ? "none" : "";
        /* While the wheel is spinning, the wheel is ALL that shows
           on the felt — nothing below it at all: the seats, your
           own area (name, gold turn ring, "Your turn" badge,
           cards), the status line and the controls all stay hidden
           until the game itself begins. */
        const wheelOnly = G.phase === "wheel";
        ["#opponents", "#you-zone", "#status", "#controls"].forEach(sel => {
          const el = $(sel); if (el) el.style.display = wheelOnly ? "none" : "";
        });
        const deckHost = $("#deck-pile"); deckHost.innerHTML = "";
        const deckCard = cardEl(G.deck.length ? { hidden: true } : null, {});
        const canDraw = G.turn === 0 && G.phase === "chooseSource";
        if (canDraw && G.deck.length) { deckCard.classList.add("tappable"); deckCard.addEventListener("click", () => submitAction(0, { type: "drawDeck" })); }
        deckHost.appendChild(deckCard);

        const discHost = $("#discard-pile"); discHost.innerHTML = "";
        const top = G.discard[G.discard.length - 1];
        const discEl = cardEl(top || null, { faceUp: !!top, emptyLabel: "Empty" });
        $("#discard-label").textContent = top ? "Discard" : "Discard — empty";
        if (top && top.id !== animPrev.discardId) discEl.classList.add(top.id === G.lastSnapId ? "anim-snap" : "anim-discard");
        animPrev.discardId = top ? top.id : null;
        const canTakeDiscard = G.turn === 0 && G.phase === "chooseSource" && !!top;
        if (canTakeDiscard) { discEl.classList.add("tappable"); discEl.setAttribute("role", "button"); discEl.addEventListener("click", () => submitAction(0, { type: "drawDiscard" })); }
        // Drawn from the draw pile? You don't have to swap it in — tapping
        // the discard pile puts it straight there instead.
        const canThrowOnDiscard = G.turn === 0 && G.phase === "chooseSwap" && !!G.drawn && G.drawnFrom === "deck";
        if (canThrowOnDiscard) {
          discEl.classList.add("tappable"); discEl.setAttribute("role", "button");
          discEl.addEventListener("click", () => submitAction(0, { type: "discard" }));
          $("#discard-label").textContent = "Tap to put drawn card here";
        }
        discHost.appendChild(discEl);

        const spot = $("#drawn-spot"); spot.innerHTML = "";
        if (G.drawn) {
          const lab = document.createElement("div"); lab.className = "dlabel";
          lab.textContent = G.turn === 0
            ? (G.drawnFrom === "discard" ? "You took from discard" : "You drew")
            : G.players[G.turn].name + (G.drawnFrom === "discard" ? " took from discard" : " drew");
          spot.appendChild(lab);
          const publicDraw = G.drawnFrom === "discard";
          const drawnEl = cardEl(G.turn === 0 || publicDraw ? G.drawn : { hidden: true }, { faceUp: G.turn === 0 || publicDraw });
          if (G.drawn.id !== animPrev.drawnId) drawnEl.classList.add(publicDraw ? "anim-draw-discard" : "anim-draw-deck");
          spot.appendChild(drawnEl);
        }
        animPrev.drawnId = G.drawn ? G.drawn.id : null;

        const youZone = $("#you-zone");
        youZone.className = "player-zone you-zone" + (G.turn === 0 && G.phase !== "over" ? " active" : "") + (G.cambioCaller === 0 ? " cambio-immune" : "") + (G.players[0].out ? " out-player" : "");
        const yh = $("#you-hand"); yh.innerHTML = "";
        yh.className = "hand you" + (G.players[0].hand.length > 4 ? " wide" : "");
        G.players[0].hand.forEach((c, s) => {
          let faceUp = false, chip = null;
          if (c && (G.revealAll || ((G.revealViewer === undefined || G.revealViewer === 0) && G.reveal.has(c.id)))) faceUp = true;
          if (c && G.pubReveal && G.pubReveal.id === c.id && Date.now() < G.pubReveal.until) faceUp = true;
          if (G.phase === "peek" && (s === 2 || s === 3)) faceUp = true;
          if (c && !faceUp && G.memoryAid !== false && G.players[0].memory.has(c.id)) chip = cardLabel(c);
          const tappable = localCanTap(0, s);
          const snapOnly = tappable && localSnapOnlyTap(0);
          const el = cardEl(c, { faceUp, chip, tappable: tappable && !snapOnly, snapTappable: snapOnly, onClick: () => localCardAction(0, s) });
          if (localSnapPick && localSnapPick.p === 0 && localSnapPick.slot === s && c && localSnapPick.discId === (G.discard[G.discard.length - 1] || {}).id) el.classList.add("snap-armed");
          if (isJustPlaced(0, s, c)) el.classList.add("just-placed");
          if (s >= 6) el.classList.add("seventh-card");
          const sbY = activeSnapBanner();
          if (sbY && sbY.p === 0 && sbY.slot === s) el.appendChild(makeSnapBurst(sbY.seq));
          const fxc = fxClassFor(G.fx, G.fx && Date.now() < G.fx.until, 0, s, fxSeen, faceUp);
          if (fxc) el.classList.add(fxc);
          if (isLookHit(G.fx, G.fx && Date.now() < G.fx.until, 0, s)) addLookTag(el);
          if (G.phase === "peek" && c && faceUp) maybeFlipAnim(flipSeen, el, c, true);
          else if (G.phase === "peek" && c) maybeDealAnim(dealSeen, el, c, ((turnOrderPos(0) - turnOrderPos(G.starter) + G.players.length) % G.players.length) * 4 + s);
          else { noteHandAnim(animPrev, 0, s, c, el); maybeFlipAnim(flipSeen, el, c, !!faceUp); }
          yh.appendChild(el);
        });

        youZone.querySelectorAll(".cambio-stamp, .immune-badge, .out-stamp").forEach(el => el.remove());
        if (G.cambioCaller === 0) { youZone.appendChild(makeCambioStamp(G.round + "-0")); youZone.appendChild(makeImmuneBadge()); }
        if (G.players[0].out) youZone.appendChild(makeOutStamp(G.round + "-out-0"));
        /* Side buttons beside your cards — never beneath them, so
           on a phone neither needs scrolling down to. LEFT slot:
           Call Cambio, gold only on your turn in the choose-a-card
           phase when nobody has called yet, greyed out otherwise.
           RIGHT slot: Use power, gold only when you have just put
           down a Jack / Queen / King, greyed out otherwise (and
           showing its countdown once pressed). Both buttons are
           ALWAYS in their fixed slots, so nothing ever moves. */
        (function(){
          const left = $("#you-left");
          if (left) {
            left.innerHTML = "";
            const canCambio = G.turn === 0 && G.phase === "chooseSource" && G.cambioCaller === null;
            left.appendChild(makeCambioButton({ active: canCambio, onClick: () => submitAction(0, { type: "cambio" }) }));
          }
          const right = $("#you-right");
          if (right) {
            right.innerHTML = "";
            if (G.phase === "snap" && G.powerButtonLive && G.powerAwaitIdx === 0) {
              /* A power card has just landed and its snap window
                 is running — Use power is already pressable, and
                 pressing it ends the window and starts the power. */
              right.appendChild(makePowerReadyButtons({
                optional: isHeadsUpGame(),
                onUse: () => submitAction(0, { type: "usePower" }),
                onSkip: () => submitAction(0, { type: "skipPower" })
              }));
            } else if (G.phase === "powerReady" && G.powerAwaitIdx === 0) {
              /* 3+ players: Use power only (mandatory). 1v1: the
                 Use / Do not use pair (optional). Wobbling while
                 it waits to press itself. */
              right.appendChild(makePowerReadyButtons({
                optional: isHeadsUpGame(),
                wobble: !!G.powerWobble,
                onUse: () => submitAction(0, { type: "usePower" }),
                onSkip: () => submitAction(0, { type: "skipPower" })
              }));
            } else if (G.phase === "powerTarget" && G.powerUserIdx === 0 && G.powerDeadline) {
              right.appendChild(makeUsePowerButton({ deadline: G.powerDeadline, total: 10000 }));
            } else {
              right.appendChild(makeUsePowerButton({ unavailable: true }));
            }
          }
        })();

        // contextual controls for the local player (Call Cambio
        // no longer lives here — it is in the left slot, above)
        const btns = [];
        if (G.phase === "peek") {
          if (G.readySet.has(0)) btns.push({ label: "Waiting for the other players…", disabled: true });
          else btns.push({ label: G.tutorial ? "Got it — let's play" : "Got it — start round " + G.round, cls: "gold", fn: () => submitReady(0) });
        } else if (G.turn === 0 && G.phase === "chooseSwap") {
          if (G.drawnFrom === "deck" && G.players[0].hand.filter(Boolean).length === 0) {
            /* 0 cards, draw-pile pickup: the drawn card is your
               held card — keep it as your only card, or throw it
               straight away and stay on 0 cards. */
            btns.push({ label: "Keep it as your only card", cls: "gold", fn: () => submitAction(0, { type: "keepOnly" }) });
            btns.push({ label: "Put it straight on the discard pile", fn: () => submitAction(0, { type: "discard" }) });
          } else if (G.drawnFrom === "deck") btns.push({ label: "Put it straight on the discard pile", cls: "gold", fn: () => submitAction(0, { type: "discard" }) });
        }
        setControls(btns);
        applyTutorialHighlight();
        broadcast();
      }


      /* ============================================================
         TUTORIAL — a guided first game against Maya and Leo.
         The deal and every computer move are scripted so each
         lesson really happens, and every forced move is the play
         an experienced player would make (swap a low card into
         an UNKNOWN slot to learn a card, snap a known card when
         its rank lands, give away your known worst card, and so
         on). Hints are one or two short sentences in a small
         pop-up on the felt: OK dismisses it, then the card or
         button to tap pulses gold. Wrong taps just nudge.
         No power timer while learning, Exit throughout, and the
         tutorial never touches achievements, the Daily, or any
         setting. On the live site, whether the "New to Cambio?"
         pop-up has been dismissed / skipped / completed is
         remembered on the device (localStorage), so returning
         players are not nagged; the Tutorial buttons on the
         home menu and in How to Play always replay it.
         ============================================================ */
      const TUTORIAL_KEY = "cambio-tutorial-v1";
      let tutorialMemoryState = null;
      let tutorialExpect = null;   // { kind, p, slot, resolve }
      let tutorialTarget = null;   // { kind, p, slot } to pulse gold
      let tutorialHintResolve = null;
      function tutorialSavedState() {
        try { return window.localStorage.getItem(TUTORIAL_KEY) || tutorialMemoryState; }
        catch (e) { return tutorialMemoryState; }
      }
      function saveTutorialState(state) {
        tutorialMemoryState = state;
        try { window.localStorage.setItem(TUTORIAL_KEY, state); } catch (e) { /* kept for this visit */ }
      }
      function tutorialActive() { return !!(G && G.tutorial); }

      /* The gold pulse on exactly what to tap next. Re-applied
         after every render, since render rebuilds the table. */
      function applyTutorialHighlight() {
        document.querySelectorAll(".tutorial-target").forEach(el => el.classList.remove("tutorial-target"));
        if (!tutorialActive() || !tutorialTarget) return;
        const t = tutorialTarget;
        let el = null;
        if (t.kind === "deck") el = document.querySelector("#deck-pile .card");
        else if (t.kind === "discard") el = document.querySelector("#discard-pile .card");
        else if (t.kind === "cambio") el = document.querySelector("#you-left button");
        else if (t.kind === "power") el = document.querySelector("#you-right button");
        else if (t.kind === "controls") el = document.querySelector("#controls button");
        else if (t.kind === "card") {
          if (t.p === 0) el = document.querySelectorAll("#you-hand .card")[t.slot];
          else {
            const order = (G.turnOrder && G.turnOrder.length === G.players.length) ? G.turnOrder : G.players.map((p, i) => i);
            const youPos = order.indexOf(0);
            const opps = [];
            for (let k = 1; k < order.length; k++) opps.push(order[(youPos + k) % order.length]);
            const zone = document.querySelectorAll("#opponents .player-zone")[opps.indexOf(t.p)];
            if (zone) el = zone.querySelectorAll(".hand .card")[t.slot];
          }
        }
        if (el) el.classList.add("tutorial-target");
      }

      function tutorialNudge() {
        if (!tutorialActive()) return;
        noteTo(0, "Not that one — tap the glowing card or button.");
        blip(220);
        render();
      }
      /* Every player tap during the tutorial lands here (card taps
         via localCardAction, buttons/piles via submitAction, the
         peek button via submitReady). Only the expected tap
         counts; a snap still takes two taps on the same card. */
      function tutorialAction(a) {
        if (!tutorialActive() || !a) return;
        const exp = tutorialExpect;
        if (!exp) { tutorialNudge(); return; }
        if (exp.kind === "snap") {
          if (a.type !== "card" || a.p !== exp.p || a.slot !== exp.slot) { localSnapPick = null; tutorialNudge(); return; }
          const top = G.discard[G.discard.length - 1];
          if (localSnapPick && localSnapPick.p === a.p && localSnapPick.slot === a.slot && top && localSnapPick.discId === top.id) {
            localSnapPick = null;
            const r = exp.resolve; tutorialExpect = null; tutorialTarget = null; r(a);
          } else {
            localSnapPick = { p: a.p, slot: a.slot, discId: top ? top.id : null };
            noteTo(0, "Card lifted — tap the same card again to snap it.");
            blip(500);
            render();
          }
          return;
        }
        const match = exp.kind === "card"
          ? (a.type === "card" && a.p === exp.p && a.slot === exp.slot)
          : a.type === exp.kind;
        if (!match) { tutorialNudge(); return; }
        const r = exp.resolve; tutorialExpect = null; tutorialTarget = null; r(a);
      }
      function tutorialHint(text) {
        return new Promise(res => {
          tutorialHintResolve = res;
          const box = $("#tutorial-hint");
          $("#tutorial-hint-text").textContent = text;
          box.hidden = false;
          render();
        });
      }
      /* One lesson beat: hint pop-up, OK, then the glowing target. */
      async function tutorialStep(tok, text, kind, target, p, slot) {
        await tutorialHint(text);
        if (!alive(tok)) return false;
        tutorialTarget = target;
        render();
        await new Promise(res => { tutorialExpect = { kind, p, slot, resolve: res }; });
        return alive(tok);
      }
      async function tutorialBotDrawThrow(tok, idx) {
        G.turn = idx; G.phase = "bot";
        announce(G.players[idx].name + " is taking their turn.", null);
        render(); await wait(900); if (!alive(tok)) return false;
        G.drawn = G.deck.pop(); G.drawnFrom = "deck";
        render(); await wait(900); if (!alive(tok)) return false;
        const c = G.drawn; G.drawn = null;
        discardCard(idx, c);
        announce(G.players[idx].name + " throws away the " + cardLabel(c) + ".", null);
        G.phase = "idle"; render(); await wait(900);
        return alive(tok);
      }
      async function tutorialBotDrawSwap(tok, idx, slot) {
        G.turn = idx; G.phase = "bot";
        announce(G.players[idx].name + " is taking their turn.", null);
        render(); await wait(900); if (!alive(tok)) return false;
        G.drawn = G.deck.pop(); G.drawnFrom = "deck";
        render(); await wait(900); if (!alive(tok)) return false;
        doSwap(idx, slot);
        await wait(900);
        return alive(tok);
      }
      async function tutorialBotTakeDiscard(tok, idx, slot) {
        G.turn = idx; G.phase = "bot";
        announce(G.players[idx].name + " is taking their turn.", null);
        render(); await wait(900); if (!alive(tok)) return false;
        G.drawn = G.discard.pop(); G.drawnFrom = "discard";
        announce(G.players[idx].name + " picks up the " + cardLabel(G.drawn) + " from the discard pile — everyone saw it.", null);
        render(); await wait(1100); if (!alive(tok)) return false;
        doSwap(idx, slot);
        await wait(900);
        return alive(tok);
      }
      /* Your draw: hint, tap the draw pile, card is held. */
      async function tutorialDraw(tok, text) {
        G.turn = 0; G.phase = "chooseSource";
        announce("Your turn.", 0, "Your turn.");
        render();
        if (!(await tutorialStep(tok, text, "drawDeck", { kind: "deck" }))) return null;
        G.drawn = G.deck.pop(); G.drawnFrom = "deck"; G.phase = "chooseSwap";
        announce("You draw a card.", 0, "You drew the " + cardLabel(G.drawn) + ".");
        blip(520); render(); await wait(700);
        return alive(tok) ? G.drawn : null;
      }
      /* Throw the held card away, then press Use power. */
      async function tutorialThrowAndPower(tok, throwText, pw) {
        if (!(await tutorialStep(tok, throwText, "discard", { kind: "controls" }))) return false;
        const c = G.drawn; G.drawn = null;
        discardCard(0, c);
        G.pendingPower = pw; G.powerAwaitIdx = 0; G.powerUserIdx = 0;
        G.powerPopupIdx = 0; G.powerPopupPw = pw; G.phase = "powerReady";
        announce("You throw away the " + cardLabel(c) + ".", 0, "You threw away the " + cardLabel(c) + ".");
        render(); await wait(800); if (!alive(tok)) return false;
        const pwName = pw === "king" ? "King" : pw === "queen" ? "Queen" : "Jack";
        if (!(await tutorialStep(tok,
          "A discarded " + pwName + " triggers its power. Press Use power — no timer while you learn.",
          "usePower", { kind: "power" }))) return false;
        G.phase = "powerTarget"; G.powerDeadline = null;
        render();
        return true;
      }
      async function tutorialLook(tok, text, p, slot) {
        G.powerStage = "look"; render();
        if (!(await tutorialStep(tok, text, "card", { kind: "card", p, slot }, p, slot))) return false;
        const card = G.players[p].hand[slot];
        if (p === 0) G.players[0].memory.add(card.id); else G.players[0].spy.add(card.id);
        setFx("look", { p, slot }, null, 2800);
        G.revealViewer = 0; G.reveal = new Set([card.id]);
        announce("You look at one of " + G.players[p].name + "'s cards.", 0,
          G.players[p].name + " has the " + cardLabel(card) + ". Remember it.");
        render(); await wait(2600);
        G.reveal = new Set();
        if (alive(tok)) render();
        return alive(tok);
      }
      async function tutorialPowerSwap(tok, text, p1, s1, p2, s2) {
        G.powerStage = "swapFirst"; render();
        if (!(await tutorialStep(tok, text, "card", { kind: "card", p: p1, slot: s1 }, p1, s1))) return false;
        G.powerStage = "swapSecond"; render();
        if (!(await tutorialStep(tok, "Now tap the second card to swap it with.",
          "card", { kind: "card", p: p2, slot: s2 }, p2, s2))) return false;
        swapTwoCards(p1, s1, p2, s2);
        setFx("swap", { p: p1, slot: s1 }, { p: p2, slot: s2 }, 1700);
        announce("Two cards have been swapped.", 0, "Swapped — watch the highlighted pair.");
        render(); await wait(1400);
        G.pendingPower = null; G.powerStage = null; G.powerAwaitIdx = null;
        G.powerPopupIdx = null; G.powerPopupPw = null; G.phase = "idle";
        if (alive(tok)) render();
        return alive(tok);
      }

      function startTutorial() {
        endSession();
        applyAppearance();
        const players = [
          { name: settings.name || "Player", bot: false, conn: null },
          { name: "Maya", bot: true, conn: null },
          { name: "Leo", bot: true, conn: null }
        ];
        session++;
        const tok = session;
        G = {
          players, code: null, mode: "tutorial", tutorial: true, daily: null,
          rngStreams: {}, achDiff: null,
          round: 1, totals: [0, 0, 0], roundWins: [0, 0, 0], turnCounts: [0, 0, 0],
          deck: [], discard: [], turn: 0, starter: 0,
          phase: "peek", drawn: null, drawnFrom: null,
          cambioCaller: null, finalTurns: 0,
          reveal: new Set(), revealAll: false, revealViewer: 0,
          pendingPower: null, powerStage: null, powerAwaitIdx: null,
          powerDeadline: null, powerUserIdx: null, powerTimedOut: false,
          powerPopupIdx: null, powerPopupPw: null,
          snap: null, lastDiscard: null, lastSnapId: null, lastSnapAt: 0,
          justPlacedMap: {}, snapBanner: null, snapBannerSeq: 0, freeSnapPendingGive: null,
          powerButtonLive: false, powerWobble: false, powerPressedEarly: false, powerSkippedEarly: false,
          justReshuffled: false, pubReveal: null, fx: null, fxSeq: 0,
          firstWinner: 0, firstDrawDone: true, firstDraw: null, wheel: null, dealtAt: Date.now(),
          turnOrder: [0, 2, 1], turnPos: 0,
          memoryAid: true,
          pending: null, readySet: new Set(), readyResolve: null,
          statusText: "", prompts: {}, busy: false
        };
        /* The rigged deal. Slots are [top-left, top-right,
           bottom-left, bottom-right]; you peek at the bottom two. */
        const deck = buildDeck();
        const take = (rank, suit) => {
          const at = deck.findIndex(c => c.rank === rank && c.suit === suit);
          return deck.splice(at, 1)[0];
        };
        players[0].hand = [take("9", "♦"), take("7", "♠"), take("9", "♣"), take("8", "♥")];
        players[1].hand = [take("4", "♠"), take("5", "♣"), take("K", "♥"), take("6", "♣")];
        players[2].hand = [take("JOKER", "★"), take("5", "♥"), take("4", "♦"), take("9", "♠")];
        /* Every draw in the script, in order. */
        const draws = [
          take("2", "♥"),   // you draw
          take("10", "♠"),  // Leo throws
          take("3", "♣"),   // Maya throws
          take("5", "♠"),   // Leo throws — wrong-snap lesson
          take("6", "♦"),   // your penalty card
          take("4", "♥"),   // Maya swaps in
          take("Q", "♥"),   // you throw — Queen
          take("5", "♦"),   // Leo throws, Maya takes it openly
          take("J", "♠"),   // you throw — Jack
          take("10", "♥"),  // Leo throws
          take("7", "♦"),   // Maya swaps in
          take("K", "♠"),   // you throw — King
          take("4", "♣"),   // Leo swaps in
          take("2", "♠"),   // Maya swaps in
          take("9", "♥"),   // Leo's final turn
          take("10", "♣")   // Maya's final turn
        ];
        G.deck = deck.concat(draws.reverse());
        players.forEach(p => {
          p.spy = new Set();
          p.memory = new Set([p.hand[2].id, p.hand[3].id]);
          p.out = false;
        });
        $("#tutorial-exit").hidden = false;
        show("game");
        announce("Tutorial: everyone is memorising their two nearest cards.", 0,
          "Memorise your two nearest cards (bottom row).");
        render();
        runTutorial(tok);
      }

      async function runTutorial(tok) {
        /* 1 — peek and values */
        if (!(await tutorialStep(tok,
          "Welcome! Peek at your bottom two cards: 9♣ and 8♥. Lowest score wins — red King is −1, Joker 0, Ace 1, Jack/Queen/black King 10.",
          "ready", { kind: "controls" }))) return;
        G.phase = "idle"; render();

        /* 2 — draw and swap into an UNKNOWN card, then snap your 9 */
        if (!(await tutorialDraw(tok, "Your turn. Tap the draw pile to pick up a face-down card."))) return;
        if (!(await tutorialStep(tok,
          "You drew the 2♥. Swap it into an unknown top card — you learn what it was, and your known 9 and 8 can go later. Tap your top-left card.",
          "card", { kind: "card", p: 0, slot: 0 }, 0, 0))) return;
        doSwap(0, 0); await wait(900); if (!alive(tok)) return;
        G.phase = "snap";
        if (!(await tutorialStep(tok,
          "A 9 landed face up, and you know your bottom-left is a 9. Snap it: tap it twice.",
          "snap", { kind: "card", p: 0, slot: 2 }, 0, 2))) return;
        const snapped = G.players[0].hand[2];
        G.players[0].hand[2] = null;
        G.players[0].memory.delete(snapped.id);
        discardCard(0, snapped); G.lastSnapId = snapped.id;
        setSnapBanner(0, 2);
        announce("You snap your 9♣ — down to three cards.", 0, "Snapped! One card fewer.");
        G.phase = "idle"; render(); await wait(1100); if (!alive(tok)) return;

        /* Leo throws a drawn card; Maya throws the 3♣ */
        if (!(await tutorialBotDrawThrow(tok, 2))) return;
        if (!(await tutorialBotDrawThrow(tok, 1))) return;

        /* 3 — discard pick-up must be swapped in, and is public */
        G.turn = 0; G.phase = "chooseSource";
        announce("Your turn.", 0, "Your turn.");
        render();
        if (!(await tutorialStep(tok,
          "The 3♣ is on the discard pile. Take it — but everyone sees you take it, and it must be swapped in. Tap the discard pile.",
          "drawDiscard", { kind: "discard" }))) return;
        G.drawn = G.discard.pop(); G.drawnFrom = "discard"; G.phase = "chooseSwap";
        announce("You pick up the 3♣ — the whole table saw it.", 0, "You picked up the 3♣. Everyone knows you have it.");
        render(); await wait(700); if (!alive(tok)) return;
        if (!(await tutorialStep(tok,
          "Swap it into your other unknown card, top-right. Whatever was there goes face up.",
          "card", { kind: "card", p: 0, slot: 1 }, 0, 1))) return;
        doSwap(0, 1); await wait(900); if (!alive(tok)) return;

        /* 4 — a deliberate wrong snap and the penalty card */
        if (!(await tutorialBotDrawThrow(tok, 2))) return; // Leo throws the 5♠
        G.phase = "snap";
        if (!(await tutorialStep(tok,
          "See what a wrong snap does: try snapping your 2♥ onto the 5♠. Tap it twice.",
          "snap", { kind: "card", p: 0, slot: 0 }, 0, 0))) return;
        const wrong = G.players[0].hand[0];
        G.pubReveal = { id: wrong.id, until: Date.now() + 2000 };
        G.players[0].spy.delete(wrong.id);
        G.players.forEach(p => { if (p !== G.players[0]) p.spy.add(wrong.id); });
        announce("Wrong snap — the 2♥ goes back, and you take a penalty card.", 0,
          "Wrong: the card is shown to everyone, goes back, and you take a face-down penalty card you may not look at. Seven cards would put you OUT.");
        render(); await wait(1500); if (!alive(tok)) return;
        G.pubReveal = null;
        drawSnapPenalty(0);
        G.phase = "idle"; render(); await wait(1100); if (!alive(tok)) return;

        if (!(await tutorialBotDrawSwap(tok, 1, 0))) return; // Maya swaps in the 4♥

        /* 5 — Queen: throw the drawn card, look at Maya's red King */
        if (!(await tutorialDraw(tok, "Your turn again. Tap the draw pile."))) return;
        if (!(await tutorialThrowAndPower(tok,
          "A Queen is worth 10 — throw it straight onto the discard pile instead of swapping it in.",
          "queen"))) return;
        if (!(await tutorialLook(tok,
          "Queen: look at any one card. Tap Maya's bottom-left card.",
          1, 2))) return;
        G.pendingPower = null; G.powerStage = null; G.powerAwaitIdx = null;
        G.powerPopupIdx = null; G.powerPopupPw = null; G.phase = "idle"; render();

        /* 6 — snap an opponent's card and give a penalty */
        if (!(await tutorialBotDrawThrow(tok, 2))) return; // Leo throws the 5♦
        await tutorialHint("Watch Maya: she takes the 5♦ openly, so everyone knows where it is.");
        if (!alive(tok)) return;
        if (!(await tutorialBotTakeDiscard(tok, 1, 1))) return; // Maya swaps it in, 5♣ lands
        G.phase = "snap";
        if (!(await tutorialStep(tok,
          "A 5 landed, and Maya's new card is a 5. Snap it off her: tap her top-right card twice.",
          "snap", { kind: "card", p: 1, slot: 1 }, 1, 1))) return;
        const mayaFive = G.players[1].hand[1];
        G.players[1].hand[1] = null;
        discardCard(0, mayaFive); G.lastSnapId = mayaFive.id;
        setSnapBanner(1, 1);
        announce("You snap Maya's 5♦.", 0, "Snapped off Maya! Now you give her one of your cards.");
        render(); await wait(900); if (!alive(tok)) return;
        if (!(await tutorialStep(tok,
          "Give Maya your known worst card, the 8♥, bottom-right.",
          "card", { kind: "card", p: 0, slot: 3 }, 0, 3))) return;
        const given = G.players[0].hand[3];
        G.players[0].hand[3] = null;
        G.players[0].memory.delete(given.id);
        G.players[1].hand[1] = given;
        markPlaced(1, 1, given);
        announce("You give Maya the 8♥.", 0, "Maya gets your 8♥. Your hand is getting low.");
        G.phase = "idle"; render(); await wait(1000); if (!alive(tok)) return;

        /* 7 — Jack: swap your unknown penalty card for the red King */
        if (!(await tutorialDraw(tok, "Your turn. Tap the draw pile."))) return;
        if (!(await tutorialThrowAndPower(tok,
          "A Jack is worth 10 too — throw it straight away.",
          "jack"))) return;
        if (!(await tutorialPowerSwap(tok,
          "Jack: swap any two cards. Tap your unknown penalty card, bottom-left — you still don't know what it is.",
          0, 2, 1, 2))) return;

        if (!(await tutorialBotDrawThrow(tok, 2))) return; // Leo throws the 10♥
        if (!(await tutorialBotDrawSwap(tok, 1, 0))) return; // Maya swaps in the 7♦

        /* 8 — King: look, then swap your known worst for the Joker */
        if (!(await tutorialDraw(tok, "Your turn. Tap the draw pile."))) return;
        if (!(await tutorialThrowAndPower(tok,
          "A black King is worth 10 — throw it straight away. (A red King would be −1: never throw that.)",
          "king"))) return;
        if (!(await tutorialLook(tok,
          "King does both: look first. Tap Leo's top-left card.",
          2, 0))) return;
        if (!(await tutorialPowerSwap(tok,
          "Now swap: tap your known worst card, the 3♣, top-right.",
          0, 1, 2, 0))) return;

        if (!(await tutorialBotDrawSwap(tok, 2, 1))) return; // Leo swaps in the 4♣
        if (!(await tutorialBotDrawSwap(tok, 1, 3))) return; // Maya swaps in the 2♠

        /* 9 — call Cambio on 1 */
        G.turn = 0; G.phase = "chooseSource";
        announce("Your turn.", 0, "Your turn.");
        render();
        if (!(await tutorialStep(tok,
          "Your cards are 2, Joker (0) and red King (−1): total 1. Call Cambio instead of picking up.",
          "cambio", { kind: "cambio" }))) return;
        callCambio(0);
        await tutorialHint("Your cards are now immune — nobody can snap, swap or look at them. Everyone else gets one last turn.");
        if (!alive(tok)) return;
        if (!(await tutorialBotDrawThrow(tok, 2))) return;
        if (!(await tutorialBotDrawThrow(tok, 1))) return;

        /* Reveal and finish */
        G.phase = "over"; G.revealAll = true; G.reveal = new Set();
        const scores = G.players.map(p => handSum(p));
        announce("Tutorial complete — you win on " + scores[0] + ".", 0,
          "Lowest score wins. Tied? Most cards remaining wins; still tied, the Cambio caller loses the tie.");
        render(); blip(660);
        saveTutorialState("completed");
        await wait(1600); if (!alive(tok)) return;
        const rows = G.players.map((p, i) =>
          "<tr" + (i === 0 ? " class=\"winner\"" : "") + "><td>" + (i === 0 ? "You" : p.name) + "</td>" +
          "<td class=\"mini-cards\">" + p.hand.filter(Boolean).map(cardLabel).join(" · ") + "</td>" +
          "<td class=\"num\">" + scores[i] + "</td></tr>").join("");
        $("#tutorial-done-body").innerHTML = rows;
        $("#tutorial-done-overlay").classList.add("open");
      }

      function exitTutorial() {
        if (tutorialActive()) saveTutorialState("skipped");
        tutorialExpect = null; tutorialTarget = null; localSnapPick = null;
        $("#tutorial-hint").hidden = true;
        $("#tutorial-exit").hidden = true;
        endSession();
        updateDailyButton();
        show("home");
      }
      $("#tutorial-exit").addEventListener("click", exitTutorial);
      $("#tutorial-hint-ok").addEventListener("click", () => {
        $("#tutorial-hint").hidden = true;
        const r = tutorialHintResolve; tutorialHintResolve = null;
        if (r) r();
      });
      $("#btn-tutorial").addEventListener("click", startTutorial);
      $("#rules-tutorial").addEventListener("click", startTutorial);
      $("#tutorial-play").addEventListener("click", () => {
        $("#tutorial-overlay").classList.remove("open");
        saveTutorialState("dismissed");
        startTutorial();
      });
      $("#tutorial-no").addEventListener("click", () => {
        $("#tutorial-overlay").classList.remove("open");
        saveTutorialState("dismissed");
      });
      $("#tutorial-done-play").addEventListener("click", () => {
        $("#tutorial-done-overlay").classList.remove("open");
        endSession(); $("#btn-play").click();
      });
      $("#tutorial-done-daily").addEventListener("click", () => {
        $("#tutorial-done-overlay").classList.remove("open");
        endSession(); $("#btn-daily").click();
      });
      $("#tutorial-done-home").addEventListener("click", () => {
        $("#tutorial-done-overlay").classList.remove("open");
        endSession(); updateDailyButton(); show("home");
      });
      /* First visit only: offer the tutorial once the cookie
         banner has been dealt with, so the two never fight on a
         phone. Returning players (dismissed, skipped or
         completed, remembered on this device) are not asked. */
      (function maybeOfferTutorial() {
        if (tutorialSavedState()) return;
        let tries = 0;
        const timer = setInterval(() => {
          tries++;
          if (tutorialSavedState() || tries > 300) { clearInterval(timer); return; }
          const banner = $("#cookie-banner");
          if (banner && !banner.hidden) return; // cookie choice first
          if (!$("#view-home").classList.contains("active")) return;
          clearInterval(timer);
          $("#tutorial-overlay").classList.add("open");
        }, 400);
      })();

      /* ============================================================
         ONLINE TABLES — play with friends using a table code.
         How it works, in plain terms: the host's browser runs the
         game (deals, enforces the rules) and guests connect to the
         host's table through the Cambio server (Socket.IO over a
         secure websocket — the same kind of live messaging chat
         apps use). Nothing is stored anywhere: messages pass
         through the server in the moment and are gone. Each guest
         is sent only their own view of the table, so nobody can
         see another player's hidden cards. The host sets the card
         memory aid for the WHOLE table.
         ============================================================ */
      let lobby = null;   // host side: { code, client, size, seats:[{clientId,name,lastSeen}] }
      let C = null;       // guest side: { client, code, clientId, myIdx, view, name, lastScoreRound, lobbySeats, gotLobby }
      function serverUrl() {
        const q = new URLSearchParams(location.search);
        return q.get("server") || window.CAMBIO_SERVER || location.origin;
      }
      const CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
      function makeCode() {
        let c = "";
        for (let i = 0; i < 5; i++) c += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
        return c;
      }
      function makeClientId(prefix) {
        return prefix + "-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e9).toString(36);
      }
      function topic(code, part) { return "cambio/v1/" + code + "/" + part; }
      function socketAvailable() { return typeof window.io !== "undefined" && window.io && typeof window.io.connect === "function"; }
      function connectionAvailable() { return socketAvailable(); }
      function connectBroker(clientId) {
        // Socket.IO adapter with the same interface the host/guest code
        // already uses (publish / subscribe / on / end). Topics keep the
        // canonical "cambio/v1/<CODE>/<part>" shape; the relay server
        // routes by <part>: "join"/"act" go to the host, "lobby" goes to
        // all guests, "to/<clientId>" goes to that one guest.
        return new Promise((resolve, reject) => {
          if (!socketAvailable()) { reject(new Error("lib")); return; }
          let settled = false;
          const socket = window.io(serverUrl(), { transports: ["websocket", "polling"] });
          const handlers = { message: [], close: [], error: [] };
          const client = {
            _socket: socket, _code: null, _clientId: clientId, _role: null, _registered: false,
            subscribe(topics) {
              for (const tpc of topics) {
                const mm = String(tpc).match(/^cambio\/v1\/([A-Z0-9]{5})\/(.+)$/);
                if (!mm) continue;
                client._code = mm[1];
                const role = (mm[2] === "join" || mm[2] === "act") ? "host" : "guest";
                if (!client._registered || client._role !== role) {
                  client._role = role; client._registered = true;
                  socket.emit("register", { code: mm[1], clientId, role });
                }
              }
            },
            publish(topicStr, payload) {
              const mm = String(topicStr).match(/^cambio\/v1\/([A-Z0-9]{5})\/(.+)$/);
              if (!mm) return;
              if (!client._registered) {
                client._code = mm[1]; client._registered = true;
                client._role = (mm[2] === "join" || mm[2] === "act") ? "guest" : "host";
                socket.emit("register", { code: mm[1], clientId, role: client._role });
              }
              socket.emit("relay", { code: mm[1], part: mm[2], payload: String(payload) });
            },
            on(ev, fn) { if (handlers[ev]) handlers[ev].push(fn); },
            end() { try { socket.disconnect(); } catch (e) {} }
          };
          socket.on("connect", () => { if (!settled) { settled = true; resolve(client); } });
          socket.on("relay", msg => {
            const tpc = "cambio/v1/" + msg.code + "/" + msg.part;
            handlers.message.forEach(fn => { try { fn(tpc, msg.payload); } catch (e) {} });
          });
          socket.on("disconnect", () => { handlers.close.forEach(fn => { try { fn(); } catch (e) {} }); });
          socket.on("connect_error", e => {
            if (!settled) { settled = true; reject(e); }
            else handlers.error.forEach(fn => { try { fn(e); } catch (_) {} });
          });
          setTimeout(() => {
            if (!settled) { settled = true; try { socket.disconnect(); } catch (e) {} reject(new Error("timeout")); }
          }, 12000);
        });
      }
      function cleanupOnline() {
        if (lobby && lobby.watchdog) { clearInterval(lobby.watchdog); }
        if (C && C.pingTimer) { clearInterval(C.pingTimer); }
        try { if (lobby && lobby.client) lobby.client.end(true); } catch (e) {}
        try { if (C && C.client) C.client.end(true); } catch (e) {}
      }

      /* ---------- host: personal view for one guest ---------- */
      function buildViewFor(viewerIdx) {
        const viewer = G.players[viewerIdx];
        const pubActive = G.pubReveal && Date.now() < G.pubReveal.until;
        function cardView(ownerIdx, slot, c) {
          if (!c) return null;
          let faceUp = false;
          if (G.revealAll) faceUp = true;
          if (pubActive && G.pubReveal.id === c.id) faceUp = true;
          if ((G.revealViewer || 0) === viewerIdx && G.reveal && G.reveal.has(c.id)) faceUp = true;
          if (G.phase === "peek" && ownerIdx === viewerIdx && (slot === 2 || slot === 3)) faceUp = true;
          let chip = null;
          if (!faceUp && G.memoryAid !== false) {
            if (ownerIdx === viewerIdx && viewer.memory.has(c.id)) chip = cardLabel(c);
            else if (ownerIdx !== viewerIdx && viewer.spy.has(c.id)) chip = cardLabel(c);
          }
          return faceUp ? Object.assign(pubCard(c), { faceUp: true }) : { id: c.id, hidden: true, chip, chipRed: !!(c && c.rank === "K" && c.red) };
        }
        let drawn = null;
        if (G.drawn) {
          const pub = G.drawnFrom === "discard";
          drawn = {
            from: G.drawnFrom, owner: G.turn,
            card: (G.turn === viewerIdx || pub) ? Object.assign(pubCard(G.drawn), { faceUp: true }) : { id: G.drawn.id, hidden: true }
          };
        }
        const fd = null; // draw-a-card removed — the wheel decides the order in every game
        return {
          round: G.round, code: G.code, turn: G.turn, phase: G.phase,
          turnOrder: G.turnOrder ? G.turnOrder.slice() : null, turnPos: G.turnPos || 0,
          powerStage: G.powerStage, pendingPower: G.pendingPower, powerAwaitIdx: (G.powerAwaitIdx === undefined ? null : G.powerAwaitIdx),
          powerButtonLive: !!G.powerButtonLive, powerWobble: !!G.powerWobble,
          justPlaced: Object.keys(G.justPlacedMap || {}).map(k => {
            const rec = G.justPlacedMap[k];
            if (!rec || Date.now() >= rec.until) return null;
            const parts = k.split("-");
            return { p: Number(parts[0]), slot: Number(parts[1]), cardId: rec.cardId };
          }).filter(Boolean),
          snapBanner: (G.snapBanner && Date.now() < G.snapBanner.until) ? { p: G.snapBanner.p, slot: G.snapBanner.slot, seq: G.snapBanner.seq } : null,
          freeSnapPendingGiveMe: !!(G.freeSnapPendingGive && G.freeSnapPendingGive.idx === viewerIdx),
          powerDeadline: G.powerDeadline || null, powerUserIdx: (G.powerUserIdx === undefined ? null : G.powerUserIdx),
          powerPopupIdx: (G.powerPopupIdx === undefined ? null : G.powerPopupIdx), powerPopupPw: G.powerPopupPw || null,
          cambioCaller: G.cambioCaller,
          totals: G.totals.slice(), memoryAid: G.memoryAid !== false,
          status: displayStatusFor(viewerIdx),
          deckCount: G.deck.length,
          discardTop: pubCard(G.discard[G.discard.length - 1]),
          discardId: G.discard.length ? G.discard[G.discard.length - 1].id : null,
          lastSnapId: G.lastSnapId, lastSnapAt: G.lastSnapAt,
          drawn, fx: (G.fx && Date.now() < G.fx.until) ? G.fx : null,
          ready: Array.from(G.readySet || []),
          snapFailedMe: !!(G.snap && G.snap.failed && G.snap.failed.has(viewerIdx)),
          pendingGiveMe: !!(G.snap && G.snap.pendingGive && G.snap.pendingGive.idx === viewerIdx),
          firstDraw: fd,
          wheel: (G.wheel && G.phase === "wheel") ? {
            active: true, spinning: !!G.wheel.spinning, winner: G.wheel.winner, winnerPos: G.wheel.winnerPos,
            rotation: G.wheel.rotation, durationMs: G.wheel.durationMs, startedAt: G.wheel.startedAt,
            remaining: (G.wheel.remaining || []).slice(), order: (G.wheel.order || []).slice(),
            spinForPos: G.wheel.spinForPos, done: !!G.wheel.done, intro: !!G.wheel.intro
          } : null,
          players: G.players.map((p, pi) => ({
            name: p.name, out: !!p.out,
            hand: p.hand.map((c, s) => cardView(pi, s, c))
          })),
          score: (G.phase === "over" && G.lastScore) ? G.lastScore : null
        };
      }
      function broadcastOnline() {
        if (!G || G.mode !== "online" || !lobby || !lobby.client) return;
        G.players.forEach((p, i) => {
          if (p.bot || !p.conn) return;
          try { lobby.client.publish(topic(G.code, "to/" + p.conn), JSON.stringify({ type: "view", view: buildViewFor(i) })); } catch (e) {}
        });
      }
      function publishLobby() {
        if (!lobby || !lobby.client) return;
        const data = {
          type: "lobby", code: lobby.code, size: lobby.size,
          memoryAid: lobby.memoryAid,
          seats: lobby.seats.map(s => ({ name: s.name }))
        };
        try { lobby.client.publish(topic(lobby.code, "lobby"), JSON.stringify(data)); } catch (e) {}
        renderHostLobby();
      }
      function renderHostLobby() {
        if (!lobby) return;
        $("#lobby-code").textContent = lobby.code;
        const ul = $("#lobby-seats"); ul.innerHTML = "";
        for (let i = 0; i < lobby.size; i++) {
          const li = document.createElement("li");
          const a = document.createElement("span");
          const seat = lobby.seats[i];
          a.textContent = seat ? seat.name + (i === 0 ? " (host)" : "") : "Waiting for a player…";
          const t = document.createElement("span"); t.className = "tag";
          t.textContent = seat ? "Joined" : (i === 0 ? "Host" : "Empty — computer fills in");
          li.appendChild(a); li.appendChild(t); ul.appendChild(li);
        }
      }

      /* ---------- host flow ---------- */
      $("#btn-host").addEventListener("click", () => {
        $("#host-size").value = "4";
        $("#host-diff").value = settings.difficulty;
        setToggleValue($("#host-memory"), settings.memoryAid);
        applyAppearance();
        setToggleValue($("#lobby-memory"), settings.memoryAid);
        $("#host-form").hidden = false; $("#host-lobby").hidden = true;
        $("#host-err").textContent = "";
        show("host");
      });
      $("#host-create").addEventListener("click", async () => {
        const err = $("#host-err");
        const nm = await askPlayerName("Hosting a table", "Choose the name your guests will see in your lobby.");
        if (nm === null) return;
        settings.name = nm;
        settings.difficulty = $("#host-diff").value;
        settings.memoryAid = $("#host-memory").value === "on";
        settings.pack = $("#host-pack").value; settings.felt = $("#host-felt").value;
        applyAppearance(); syncSettingsForm();
        if (!socketAvailable()) { err.textContent = "Online play couldn't load its connection tools — check your internet connection and try again. Practice games against the computer still work."; return; }
        err.textContent = "Creating your table…";
        $("#host-create").disabled = true;
        const code = makeCode();
        const clientId = makeClientId("host");
        try {
          const client = await connectBroker(clientId);
          cleanupOnline();
          lobby = { code, client, size: parseInt($("#host-size").value, 10), memoryAid: settings.memoryAid, seats: [{ clientId, name: settings.name, lastSeen: Date.now() }], started: false, watchdog: null };
          client.subscribe([topic(code, "join"), topic(code, "act")]);
          client.on("message", (t, payload) => {
            let msg; try { msg = JSON.parse(payload.toString()); } catch (e) { return; }
            if (!lobby || lobby.code !== code) return;
            if (t === topic(code, "join")) hostOnJoin(msg);
            else if (t === topic(code, "act")) hostOnAction(msg);
          });
          client.on("close", () => { if (lobby && lobby.code === code && lobby.started && G) { /* host connection dropped: the table cannot continue */ } });
          $("#host-form").hidden = true; $("#host-lobby").hidden = false;
          setToggleValue($("#lobby-memory"), lobby.memoryAid);
          $("#lobby-msg").textContent = "";
          err.textContent = "";
          publishLobby();
        } catch (e) {
          err.textContent = "Couldn't connect to the online relay. Check your internet connection and try again — practice games against the computer still work.";
        }
        $("#host-create").disabled = false;
      });
      function hostOnJoin(msg) {
        if (!lobby) return;
        if (msg.kind === "ping") {
          const s = lobby.seats.find(x => x.clientId === msg.clientId);
          if (s) s.lastSeen = Date.now();
          return;
        }
        if (msg.kind === "leave") {
          const i = lobby.seats.findIndex(x => x.clientId === msg.clientId);
          if (i > 0) {
            lobby.seats.splice(i, 1);
            if (lobby.started && G) {
              const gp = G.players.findIndex(p => p.conn === msg.clientId);
              if (gp > 0 && !G.players[gp].bot) {
                G.players[gp].bot = true; G.players[gp].conn = null;
                announce(G.players[gp].name + " has left — a computer player takes over their seat.", null);
                takeover(gp);
                render(); broadcast();
              }
            } else publishLobby();
          }
          return;
        }
        if (msg.kind === "join") {
          if (lobby.started) {
            try { lobby.client.publish(topic(lobby.code, "to/" + msg.clientId), JSON.stringify({ type: "full", reason: "This table's game has already started." })); } catch (e) {}
            return;
          }
          let seat = lobby.seats.find(x => x.clientId === msg.clientId);
          if (!seat) {
            if (lobby.seats.length >= lobby.size) {
              try { lobby.client.publish(topic(lobby.code, "to/" + msg.clientId), JSON.stringify({ type: "full", reason: "That table is full." })); } catch (e) {}
              return;
            }
            seat = { clientId: msg.clientId, name: (msg.name || "Player").slice(0, 16), lastSeen: Date.now() };
            lobby.seats.push(seat);
          }
          seat.lastSeen = Date.now();
          const idx = lobby.seats.indexOf(seat);
          try { lobby.client.publish(topic(lobby.code, "to/" + msg.clientId), JSON.stringify({ type: "welcome", seat: idx, memoryAid: lobby.memoryAid })); } catch (e) {}
          publishLobby();
        }
      }
      function hostOnAction(msg) {
        if (!lobby || !G || G.mode !== "online") return;
        const idx = G.players.findIndex(p => p.conn === msg.clientId);
        if (idx < 0 || !msg.action) return;
        submitAction(idx, msg.action);
      }
      $("#host-play-local").addEventListener("click", () => { $("#btn-play").click(); });
      $("#lobby-memory").addEventListener("change", e => {
        settings.memoryAid = e.target.value === "on";
        setToggleValue($("#host-memory"), settings.memoryAid);
        syncSettingsForm();
        if (lobby && !lobby.started) { lobby.memoryAid = settings.memoryAid; publishLobby(); }
        if (lobby && G) { G.memoryAid = settings.memoryAid; render(); broadcast(); }
      });
      $("#lobby-copy").addEventListener("click", async () => {
        const msg = $("#lobby-msg");
        if (!lobby) { msg.textContent = ""; return; }
        const text = "Join my Cambio game! Open Cambio, tap Join Game and enter this table code: " + lobby.code;
        try { await navigator.clipboard.writeText(text); msg.textContent = "Invite copied — paste it into a message to your friends. The code on its own works too."; }
        catch (e) {
          const ta = document.createElement("textarea");
          ta.value = text; document.body.appendChild(ta); ta.select();
          try { document.execCommand("copy"); msg.textContent = "Invite copied — paste it into a message to your friends."; }
          catch (e2) { msg.textContent = "Your table code is " + lobby.code + " — just send your friends that code."; }
          ta.remove();
        }
      });
      $("#lobby-start").addEventListener("click", () => {
        if (!lobby || lobby.started) return;
        lobby.started = true;
        const players = lobby.seats.map((s, i) => ({ name: s.name, bot: false, conn: i === 0 ? null : s.clientId }));
        pickBotNames(Math.max(0, lobby.size - players.length), players.map(p => p.name)).forEach(name => players.push({ name, bot: true, conn: null }));
        settings.memoryAid = lobby.memoryAid;
        startGameCommon(players, lobby.code, "online");
        // If a guest goes quiet while we're waiting on them, a
        // computer player takes their turn so the table isn't stuck.
        lobby.watchdog = setInterval(() => {
          if (!G || G.mode !== "online" || !G.pending) return;
          const idx = G.pending.idx;
          const p = G.players[idx];
          if (!p || p.bot || !p.conn) return;
          const seat = lobby.seats.find(x => x.clientId === p.conn);
          if (seat && Date.now() - seat.lastSeen > 30000) takeover(idx);
        }, 5000);
      });

      /* ---------- guest flow ---------- */
      $("#btn-join").addEventListener("click", () => {
        $("#join-err").textContent = "";
        show("join");
      });
      $("#join-play-local").addEventListener("click", () => { $("#btn-play").click(); });
      $("#join-go").addEventListener("click", async () => {
        const err = $("#join-err");
        const code = $("#join-code").value.trim().toUpperCase();
        if (code.length !== 5) { err.textContent = "Table codes are 5 letters — check the code your host sent you and try again."; return; }
        const nm = await askPlayerName("Joining table " + code, "Choose the name the other players will see in the lobby.");
        if (nm === null) return;
        const name = nm;
        settings.name = nm;
        if (!socketAvailable()) { err.textContent = "Online play couldn't load its connection tools — check your internet connection and try again."; return; }
        err.textContent = "Connecting to table " + code + "…";
        $("#join-go").disabled = true;
        const clientId = makeClientId("guest");
        try {
          const client = await connectBroker(clientId);
          cleanupOnline();
          C = { client, code, clientId, myIdx: -1, view: null, name, lastScoreRound: 0, gotLobby: false, pingTimer: null };
          client.subscribe([topic(code, "lobby"), topic(code, "to/" + clientId)]);
          client.on("message", (t, payload) => {
            let msg; try { msg = JSON.parse(payload.toString()); } catch (e) { return; }
            if (!C || C.code !== code) return;
            if (t === topic(code, "lobby")) guestOnLobby(msg);
            else guestOnDirect(msg);
          });
          const sendJoin = () => { try { client.publish(topic(code, "join"), JSON.stringify({ kind: "join", clientId, name })); } catch (e) {} };
          sendJoin();
          C.pingTimer = setInterval(() => {
            if (!C) return;
            try { client.publish(topic(code, "join"), JSON.stringify({ kind: "ping", clientId })); } catch (e) {}
            if (C.myIdx < 0 && !C.gotLobby) sendJoin();
          }, 4000);
          setTimeout(() => {
            if (C && C.clientId === clientId && !C.gotLobby) {
              err.textContent = "No table found with the code " + code + ". Check the code, and that the host still has their lobby open, then try again.";
              cleanupOnline(); C = null;
              $("#join-go").disabled = false;
            }
          }, 9000);
        } catch (e) {
          err.textContent = "Couldn't connect to the online relay. Check your internet connection and try again.";
          $("#join-go").disabled = false;
        }
      });
      function guestOnLobby(msg) {
        if (!C) return;
        if (msg.type === "closed") {
          cleanupOnline(); C = null;
          $("#score-overlay").classList.remove("open");
          show("home");
          return;
        }
        if (msg.type !== "lobby") return;
        C.gotLobby = true;
        C.lobbySeats = msg.seats || [];
        C.memoryAid = msg.memoryAid;
        $("#join-go").disabled = false;
        if (!document.querySelector("#view-game.active")) {
          $("#guest-lobby-code").textContent = C.code;
          $("#guest-memory-note").textContent = "Card memory aid: " + (msg.memoryAid ? "On" : "Off") + " — set by the host, the same for every player at this table.";
          const ul = $("#guest-seats"); ul.innerHTML = "";
          (msg.seats || []).forEach((s, i) => {
            const li = document.createElement("li");
            const a = document.createElement("span"); a.textContent = s.name + (i === 0 ? " (host)" : "");
            const t = document.createElement("span"); t.className = "tag"; t.textContent = "Joined";
            li.appendChild(a); li.appendChild(t); ul.appendChild(li);
          });
          show("lobby");
        }
      }
      function guestOnDirect(msg) {
        if (!C) return;
        if (msg.type === "welcome") { C.myIdx = msg.seat; C.memoryAid = msg.memoryAid; return; }
        if (msg.type === "full") {
          $("#join-err").textContent = msg.reason || "That table can't be joined.";
          cleanupOnline(); C = null; show("join");
          return;
        }
        if (msg.type === "view" && msg.view) {
          C.view = msg.view;
          if (C.myIdx < 0) { /* wait for welcome */ }
          if (!document.querySelector("#view-game.active")) show("game");
          renderGuest();
        }
      }
      function guestSend(action) {
        if (!C || !C.client) return;
        try { C.client.publish(topic(C.code, "act"), JSON.stringify({ clientId: C.clientId, action })); } catch (e) {}
      }
      $("#guest-leave").addEventListener("click", () => {
        if (C && C.client) { try { C.client.publish(topic(C.code, "join"), JSON.stringify({ kind: "leave", clientId: C.clientId })); } catch (e) {} }
        endSession(); show("home");
      });

      /* ---------- guest rendering (your seat is C.myIdx) ---------- */
      const animPrevG = { discardId: null, drawnId: null, hands: {} };
      /* The guest-side mirror of the host's anytime-snap rule,
         worked out from the view alone. */
      function guestFreeSnapAvailable(v, me) {
        if (!v.discardTop) return false;
        if (v.phase === "snap") return false;
        const ok = ["chooseSource", "chooseSwap", "bot", "idle", "powerReady", "powerTarget"];
        if (ok.indexOf(v.phase) < 0) return false;
        if (me === v.cambioCaller) return false;
        if (v.players[me] && v.players[me].out) return false;
        if (v.phase === "chooseSwap" && me === v.turn) return false;
        if (v.phase === "powerTarget" && me === v.powerUserIdx) return false;
        return true;
      }
      function guestCanTap(v, pIdx, slot) {
        const me = C.myIdx;
        if (v.freeSnapPendingGiveMe) return pIdx === me;
        if (v.phase === "snap") {
          if (v.pendingGiveMe) return pIdx === me;
          if (v.players[me] && v.players[me].out) return false; // you're out — spectating
          if (me === v.cambioCaller) return false; // you called Cambio: no snapping — sit and wait
          return pIdx !== v.cambioCaller;
        }
        if (guestFreeSnapAvailable(v, me)) return pIdx !== v.cambioCaller;
        if (v.turn !== me) return false;
        if (v.phase === "chooseSwap") return pIdx === me;
        if (v.phase === "powerTarget") {
          if (v.powerStage === "look" || v.powerStage === "swapFirst" || v.powerStage === "swapSecond") return pIdx !== v.cambioCaller && !(v.players[pIdx] && v.players[pIdx].out);
          return false;
        }
        return false;
      }
      /* Guest mirror of localSnapOnlyTap: true when this card is
         tappable ONLY because a snap is possible, so it renders
         with no gold outline and the just-placed gold highlight
         stays the only gold ring on the table. */
      function guestSnapOnlyTap(v, pIdx) {
        if (!guestCanTap(v, pIdx, 0)) return false;
        if (v.freeSnapPendingGiveMe) return false; // choosing a card to give
        if (v.phase === "snap") {
          if (v.pendingGiveMe) return false; // choosing a card to give
          return true;
        }
        return guestFreeSnapAvailable(v, C.myIdx);
      }
      function guestCardAction(v, pIdx, slot) {
        const me = C.myIdx;
        if (v.freeSnapPendingGiveMe && pIdx === me) { guestSend({ type: "give", slot }); return; }
        if (v.phase === "snap") {
          if (v.pendingGiveMe) { guestSend({ type: "give", slot }); return; }
          if (pIdx === v.cambioCaller || me === v.cambioCaller) { guestSend({ type: "snap", p: pIdx, slot }); return; }
          /* Two-tap snap, same as the host's screen: first tap
             lifts/selects, second tap on the same card snaps. */
          const discId = v.discardId || (v.discardTop ? v.discardTop.id : null);
          if (guestSnapPick && guestSnapPick.p === pIdx && guestSnapPick.slot === slot && guestSnapPick.discId === discId) {
            guestSnapPick = null;
            guestSend({ type: "snap", p: pIdx, slot });
          } else {
            guestSnapPick = { p: pIdx, slot, discId };
            guestSend({ type: "snapArm", p: pIdx, slot }); // asks the host to hold the snap window open
            renderGuest();
          }
          return;
        }
        if (guestFreeSnapAvailable(v, me) || (me === v.cambioCaller && ["chooseSource", "chooseSwap", "bot", "idle", "powerReady", "powerTarget"].indexOf(v.phase) >= 0)) {
          /* Anytime snap, two taps as on the host's screen. (If
             you are the Cambio caller, the tap is passed on so
             the host can tell you why not.) */
          if (pIdx === v.cambioCaller || me === v.cambioCaller) { guestSnapPick = null; guestSend({ type: "snap", p: pIdx, slot }); return; }
          const discIdF = v.discardId || (v.discardTop ? v.discardTop.id : null);
          if (guestSnapPick && guestSnapPick.p === pIdx && guestSnapPick.slot === slot && guestSnapPick.discId === discIdF) {
            guestSnapPick = null;
            guestSend({ type: "snap", p: pIdx, slot });
          } else {
            guestSnapPick = { p: pIdx, slot, discId: discIdF };
            guestSend({ type: "snapArm", p: pIdx, slot });
            renderGuest();
          }
          return;
        }
        if (v.phase === "powerReady") return; // must press Use power first — taps do nothing
        if (v.phase === "chooseSwap" && pIdx === C.myIdx) guestSend({ type: "swap", slot });
        else if (v.phase === "powerTarget") guestSend({ type: "target", p: pIdx, slot });
      }
      function guestCardEl(vc, opts) {
        if (!vc) return cardEl(null, opts || {});
        if (vc.hidden) {
          const el = cardEl({ hidden: true }, {});
          if (vc.chip) { const chip = document.createElement("span"); chip.className = "known-chip"; if (vc.chipRed || vc.chip === "K♥" || vc.chip === "K♦") chip.classList.add("red-king"); chip.textContent = vc.chip; el.appendChild(chip); }
          if (opts && opts.tappable) { el.classList.add("tappable"); el.setAttribute("role", "button"); }
          if (opts && opts.snapTappable) { el.classList.add("snap-tappable"); el.setAttribute("role", "button"); }
          if (opts && opts.onClick) el.addEventListener("click", opts.onClick);
          return el;
        }
        const el = cardEl(vc, Object.assign({}, opts, { faceUp: true }));
        return el;
      }
      function renderGuest() {
        if (!C || !C.view) return;
        const v = C.view, me = C.myIdx;
        if (guestSnapPick) {
          const topNowG = v.discardTop;
          if (!topNowG || guestSnapPick.discId !== topNowG.id) guestSnapPick = null;
        }
        const names = v.players.map(p => p.name);
        renderPowerPopup(v.powerPopupIdx, v.powerPopupPw, names);
        buildWheelPanel({
          names: !v.wheel ? [] : ((v.wheel.remaining && v.wheel.remaining.length) ? v.wheel.remaining.map(i => names[i]) : (v.wheel.order || []).map(i => names[i])),
          viewerIdx: !v.wheel || !v.wheel.remaining ? -1 : v.wheel.remaining.indexOf(me),
          wheel: !v.wheel ? null : Object.assign({}, v.wheel, {
            winner: (v.wheel.winnerPos !== undefined && v.wheel.winnerPos >= 0) ? v.wheel.winnerPos : 0,
            orderNames: (v.wheel.order || []).map(i => names[i])
          })
        });
        $("#round-label").textContent = "Round " + v.round + (v.code ? " · Table " + v.code : "");
        $("#memory-chip").textContent = "Memory aid: " + (v.memoryAid ? "On" : "Off") + " (set by host)";
        $("#you-name").textContent = "";
        (function(){
          const ord = (v.turnOrder && v.turnOrder.length) ? v.turnOrder : names.map((nm, i) => i);
          const pos = ord.indexOf(me);
          if (pos >= 0 && v.phase !== "wheel") {
            const ob = document.createElement("span"); ob.className = "order-badge"; ob.textContent = ordinal(pos + 1);
            $("#you-name").appendChild(ob);
          }
          const nt = document.createElement("span"); nt.textContent = (names[me] || "You") + " (you)";
          $("#you-name").appendChild(nt);
        })();
        if (v.turn === me && v.phase !== "over" && v.phase !== "peek") {
          const b = document.createElement("span"); b.className = "turn-badge"; b.textContent = "Your turn";
          $("#you-name").appendChild(b);
        }
        const statusEl = $("#status");
        statusEl.textContent = (v.phase === "snap" && guestSnapPick) ? "Card lifted and selected — tap the same card again to snap it, or tap a different card to change your selection." : (v.status || "");
        statusEl.className = "status";
        const totals = $("#totals"); totals.innerHTML = "";
        const minTotal = Math.min.apply(null, v.totals);
        v.players.forEach((p, i) => {
          const chip = document.createElement("span");
          chip.className = "chip" + (v.totals[i] === minTotal ? " leader" : "");
          chip.textContent = p.name + ": " + v.totals[i];
          totals.appendChild(chip);
        });
        const opps = $("#opponents"); opps.innerHTML = "";
        /* Same clockwise seating as the host's screen: opponents
           left to right in clockwise turn order from you (the
           player after you first, the player before you last),
           each badged with their 1st / 2nd / 3rd … position. */
        const cwOrderG = (v.turnOrder && v.turnOrder.length === v.players.length) ? v.turnOrder : v.players.map((p, i) => i);
        const cwYouPosG = cwOrderG.indexOf(me);
        const cwOpponentsG = [];
        for (let k = 1; k < cwOrderG.length; k++) cwOpponentsG.push(cwOrderG[(cwYouPosG + k) % cwOrderG.length]);
        cwOpponentsG.forEach((i) => {
          const p = v.players[i];
          const zone = document.createElement("div");
          zone.className = "player-zone" + (v.turn === i && v.phase !== "over" ? " active" : "") + (v.cambioCaller === i ? " cambio-immune" : "") + (p.out ? " out-player" : "");
          const name = document.createElement("div"); name.className = "pname";
          if (v.phase !== "wheel") {
            const ob = document.createElement("span"); ob.className = "order-badge"; ob.textContent = ordinal(cwOrderG.indexOf(i) + 1);
            name.appendChild(ob);
          }
          const nt = document.createElement("span"); nt.textContent = p.name;
          name.appendChild(nt);
          if (v.turn === i && v.phase !== "over") { const b = document.createElement("span"); b.className = "turn-badge"; b.textContent = "Turn"; name.appendChild(b); }
          if (v.cambioCaller === i) { const th = document.createElement("span"); th.className = "thinking"; th.textContent = " · called Cambio!"; name.appendChild(th); }
          zone.appendChild(name);
          const hand = document.createElement("div");
          hand.className = "hand" + (p.hand.length > 4 ? " wide" : "");
          p.hand.forEach((vc, s) => {
            const tappable = guestCanTap(v, i, s);
            const snapOnly = tappable && guestSnapOnlyTap(v, i);
            const el = guestCardEl(vc, { tappable: tappable && !snapOnly, snapTappable: snapOnly, onClick: () => guestCardAction(v, i, s) });
            if (guestSnapPick && guestSnapPick.p === i && guestSnapPick.slot === s && vc && guestSnapPick.discId === (v.discardId || (v.discardTop ? v.discardTop.id : null))) el.classList.add("snap-armed");
            if (vc && (v.justPlaced || []).some(j => j.p === i && j.slot === s && j.cardId === vc.id)) el.classList.add("just-placed");
            if (s >= 6) el.classList.add("seventh-card");
            if (v.snapBanner && v.snapBanner.p === i && v.snapBanner.slot === s) el.appendChild(makeSnapBurst(v.snapBanner.seq));
            const fxc = fxClassFor(v.fx, !!v.fx, i, s, fxSeenC, !!(vc && vc.faceUp));
            if (fxc) el.classList.add(fxc);
            if (isLookHit(v.fx, !!v.fx, i, s)) addLookTag(el);
            noteHandAnim(animPrevG, i, s, vc, el);
            maybeFlipAnim(flipSeenC, el, vc, !!(vc && vc.faceUp));
            hand.appendChild(el);
          });
          zone.appendChild(hand);
          if (v.cambioCaller === i) { zone.appendChild(makeCambioStamp(v.round + "-" + i)); zone.appendChild(makeImmuneBadge()); }
          if (p.out) zone.appendChild(makeOutStamp(v.round + "-out-" + i));
          opps.appendChild(zone);
        });
        // Same rule for guests: no piles on screen during the wheel.
        const pilesElG = $("#piles");
        if (pilesElG) pilesElG.style.display = v.phase === "wheel" ? "none" : "";
        // And nothing else below the wheel either — same as the host.
        const wheelOnlyG = v.phase === "wheel";
        ["#opponents", "#you-zone", "#status", "#controls"].forEach(sel => {
          const el = $(sel); if (el) el.style.display = wheelOnlyG ? "none" : "";
        });
        const deckHost = $("#deck-pile"); deckHost.innerHTML = "";
        const deckCard = cardEl(v.deckCount ? { hidden: true } : null, {});
        if (v.turn === me && v.phase === "chooseSource" && v.deckCount) {
          deckCard.classList.add("tappable");
          deckCard.addEventListener("click", () => guestSend({ type: "drawDeck" }));
        }
        deckHost.appendChild(deckCard);
        const discHost = $("#discard-pile"); discHost.innerHTML = "";
        const top = v.discardTop;
        const discEl = cardEl(top || null, { faceUp: !!top, emptyLabel: "Empty" });
        $("#discard-label").textContent = top ? "Discard" : "Discard — empty";
        if (top && top.id !== animPrevG.discardId) discEl.classList.add(top.id === v.lastSnapId ? "anim-snap" : "anim-discard");
        animPrevG.discardId = top ? top.id : null;
        if (v.turn === me && v.phase === "chooseSource" && top) {
          discEl.classList.add("tappable"); discEl.setAttribute("role", "button");
          discEl.addEventListener("click", () => guestSend({ type: "drawDiscard" }));
        }
        if (v.turn === me && v.phase === "chooseSwap" && v.drawn && v.drawn.from === "deck") {
          discEl.classList.add("tappable"); discEl.setAttribute("role", "button");
          discEl.addEventListener("click", () => guestSend({ type: "discard" }));
          $("#discard-label").textContent = "Tap to put drawn card here";
        }
        discHost.appendChild(discEl);
        const spot = $("#drawn-spot"); spot.innerHTML = "";
        if (v.drawn) {
          const lab = document.createElement("div"); lab.className = "dlabel";
          lab.textContent = v.turn === me
            ? (v.drawn.from === "discard" ? "You took from discard" : "You drew")
            : names[v.turn] + (v.drawn.from === "discard" ? " took from discard" : " drew");
          spot.appendChild(lab);
          const drawnEl = guestCardEl(v.drawn.card, {});
          if (v.drawn.card && v.drawn.card.id !== animPrevG.drawnId) drawnEl.classList.add(v.drawn.from === "discard" ? "anim-draw-discard" : "anim-draw-deck");
          spot.appendChild(drawnEl);
        }
        animPrevG.drawnId = v.drawn && v.drawn.card ? v.drawn.card.id : null;
        const youZone = $("#you-zone");
        youZone.className = "player-zone you-zone" + (v.turn === me && v.phase !== "over" ? " active" : "") + (v.cambioCaller === me ? " cambio-immune" : "") + ((v.players[me] && v.players[me].out) ? " out-player" : "");
        const yh = $("#you-hand"); yh.innerHTML = "";
        const myHand = (v.players[me] && v.players[me].hand) || [];
        yh.className = "hand you" + (myHand.length > 4 ? " wide" : "");
        myHand.forEach((vc, s) => {
          const tappable = guestCanTap(v, me, s);
          const snapOnly = tappable && guestSnapOnlyTap(v, me);
          const el = guestCardEl(vc, { tappable: tappable && !snapOnly, snapTappable: snapOnly, onClick: () => guestCardAction(v, me, s) });
          if (guestSnapPick && guestSnapPick.p === me && guestSnapPick.slot === s && vc && guestSnapPick.discId === (v.discardId || (v.discardTop ? v.discardTop.id : null))) el.classList.add("snap-armed");
          if (vc && (v.justPlaced || []).some(j => j.p === me && j.slot === s && j.cardId === vc.id)) el.classList.add("just-placed");
          if (s >= 6) el.classList.add("seventh-card");
          if (v.snapBanner && v.snapBanner.p === me && v.snapBanner.slot === s) el.appendChild(makeSnapBurst(v.snapBanner.seq));
          const fxc = fxClassFor(v.fx, !!v.fx, me, s, fxSeenC, !!(vc && vc.faceUp));
          if (fxc) el.classList.add(fxc);
          if (isLookHit(v.fx, !!v.fx, me, s)) addLookTag(el);
          noteHandAnim(animPrevG, me, s, vc, el);
          maybeFlipAnim(flipSeenC, el, vc, !!(vc && vc.faceUp));
          yh.appendChild(el);
        });
        youZone.querySelectorAll(".cambio-stamp, .immune-badge, .out-stamp").forEach(el => el.remove());
        if (v.cambioCaller === me) { youZone.appendChild(makeCambioStamp(v.round + "-" + me)); youZone.appendChild(makeImmuneBadge()); }
        if (v.players[me] && v.players[me].out) youZone.appendChild(makeOutStamp(v.round + "-out-" + me));
        /* Side buttons beside your cards, same as the host's
           screen — never beneath them. LEFT: Call Cambio, gold
           only on your turn when you can call it, greyed out at
           every other time. RIGHT: Use power, gold only when you
           have just put down a Jack / Queen / King, greyed out
           otherwise, and showing the host's real 10-second
           countdown once pressed. Both always sit in their fixed
           slots, so nothing ever moves. */
        (function(){
          const left = $("#you-left");
          if (left) {
            left.innerHTML = "";
            const canCambio = v.turn === me && v.phase === "chooseSource" && (v.cambioCaller === null || v.cambioCaller === undefined);
            left.appendChild(makeCambioButton({ active: canCambio, onClick: () => guestSend({ type: "cambio" }) }));
          }
          const right = $("#you-right");
          if (right) {
            right.innerHTML = "";
            if (v.phase === "snap" && v.powerButtonLive && v.powerAwaitIdx === me) {
              /* Power card just landed, snap window running —
                 Use power is already pressable for its owner. */
              right.appendChild(makePowerReadyButtons({
                optional: !!(v.players && v.players.length === 2),
                onUse: () => guestSend({ type: "usePower" }),
                onSkip: () => guestSend({ type: "skipPower" })
              }));
            } else if (v.phase === "powerReady" && v.powerAwaitIdx === me) {
              /* 3+ players: Use power only (mandatory). 1v1: the
                 Use / Do not use pair (optional) — player count
                 comes from the view's own player list. Wobbling
                 while it waits to press itself. */
              right.appendChild(makePowerReadyButtons({
                optional: !!(v.players && v.players.length === 2),
                wobble: !!v.powerWobble,
                onUse: () => guestSend({ type: "usePower" }),
                onSkip: () => guestSend({ type: "skipPower" })
              }));
            } else if (v.phase === "powerTarget" && v.powerUserIdx === me && v.powerDeadline) {
              right.appendChild(makeUsePowerButton({ deadline: v.powerDeadline, total: 10000 }));
            } else {
              right.appendChild(makeUsePowerButton({ unavailable: true }));
            }
          }
        })();
        const btns = [];
        if (v.phase === "peek") {
          if ((v.ready || []).indexOf(me) >= 0) btns.push({ label: "Waiting for the other players…", disabled: true });
          else btns.push({ label: "Got it — start round " + v.round, cls: "gold", fn: () => guestSend({ type: "ready" }) });
        } else if (v.turn === me && v.phase === "chooseSwap") {
          if (v.drawn && v.drawn.from === "deck" && myHand.filter(Boolean).length === 0) {
            /* 0 cards, draw-pile pickup: same keep-or-discard
               choice as the host's screen. */
            btns.push({ label: "Keep it as your only card", cls: "gold", fn: () => guestSend({ type: "keepOnly" }) });
            btns.push({ label: "Put it straight on the discard pile", fn: () => guestSend({ type: "discard" }) });
          } else if (v.drawn && v.drawn.from === "deck") btns.push({ label: "Put it straight on the discard pile", cls: "gold", fn: () => guestSend({ type: "discard" }) });
        }
        setControls(btns);
        if (v.phase === "over" && v.score && C.lastScoreRound !== v.round) {
          C.lastScoreRound = v.round;
          showScoreModal(v.score, false);
        }
        if (v.phase !== "over") $("#score-overlay").classList.remove("open");
      }

      renderRules();
    
      /* ============================================================
         COOKIE CONSENT + ADSENSE GATE
         - The banner shows on a first visit only; the visitor's
           choice (accepted / declined) is remembered in this
           browser so they are not asked again.
         - Advertising is BLOCKED until consent is given: the
           AdSense library is not in the static HTML at all, and
           the .ad-slot placeholders stay empty.
         - The ONLY place the AdSense library may be started is
           loadAdsAfterConsent() below, which injects it into the
           head. It runs only when the stored choice is
           "accepted". No ad units are filled until Google
           approves the site.
         ============================================================ */
      (function () {
        "use strict";
        var KEY = "cambio-cookie-consent";
        var memoryChoice = null;
        function readChoice() {
          try { return window.localStorage.getItem(KEY) || memoryChoice; }
          catch (e) { return memoryChoice; }
        }
        function saveChoice(choice) {
          memoryChoice = choice;
          try { window.localStorage.setItem(KEY, choice); } catch (e) { /* choice kept for this visit */ }
          try {
            document.cookie = KEY + "=" + choice + "; max-age=" + (60 * 60 * 24 * 180) + "; path=/; SameSite=Lax";
          } catch (e) { /* cookie is a backup only */ }
        }
        /* AdSense entry point — the ONLY place the AdSense
           library is loaded, and only after cookie consent.
           Injects the exact AdSense tag into <head>:
           async, src with client=ca-pub-4558445760095016,
           crossorigin="anonymous". Guarded so it loads once.
           No ad units are filled here, so no live ads show
           until Google approves the site. */
        var adsenseLoaded = false;
        function loadAdsAfterConsent() {
          window.__cambioAdsConsent = true;
          if (adsenseLoaded) return;
          if (document.querySelector('script[src^="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')) { adsenseLoaded = true; return; }
          adsenseLoaded = true;
          var s = document.createElement("script");
          s.async = true;
          s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4558445760095016";
          s.crossOrigin = "anonymous";
          document.head.appendChild(s);
        }
        window.__cambioAdsConsent = false;
        var banner = document.getElementById("cookie-banner");
        function hideBanner() { if (banner) banner.hidden = true; }
        function showBanner() { if (banner) banner.hidden = false; }
        var choice = readChoice();
        if (choice === "accepted") {
          loadAdsAfterConsent();
          hideBanner();
        } else if (choice === "declined") {
          hideBanner();
        } else {
          showBanner();
        }
        var accept = document.getElementById("cookie-accept");
        var decline = document.getElementById("cookie-decline");
        if (accept) accept.addEventListener("click", function () {
          saveChoice("accepted");
          loadAdsAfterConsent();
          hideBanner();
        });
        if (decline) decline.addEventListener("click", function () {
          saveChoice("declined");
          window.__cambioAdsConsent = false;
          hideBanner();
        });
        /* Footer "Cookie Settings" re-opens the banner so the
           visitor can change their choice at any time. */
        var settingsLink = document.getElementById("footer-cookies");
        if (settingsLink) settingsLink.addEventListener("click", showBanner);
      })();
    