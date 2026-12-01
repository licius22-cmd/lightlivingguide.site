/* -- Countdown timer (20 min, session-persistent) ----------------------- */
(function () {
  var KEY = "hb_back2_countdown_end", DURATION = 20 * 60 * 1000;
  var end = sessionStorage.getItem(KEY);
  if (!end) { end = Date.now() + DURATION; sessionStorage.setItem(KEY, end); }
  end = parseInt(end);
  var el = document.getElementById("countdown");
  function tick() {
    var left = end - Date.now();
    if (left <= 0) { if (el) el.textContent = "00:00"; return; }
    var m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000);
    if (el) el.textContent = String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }
  tick();
  setInterval(tick, 1000);
})();

/* -- Social-proof purchase popup ---------------------------------------- */
(function () {
  var INTERVAL_BETWEEN = 10, VISIBLE_TIME = 6;
  var IMAGES = {
    2: "images/sodapeak-2b.webpp",
    3: "images/sodapeak-3b.webp",
    6: "images/sodapeak-6b.webp"
  };
  var PEOPLE = ["Benjamin","Michael","James","William","Daniel","Christopher","David","Henry","John","Robert","Thomas","Joseph","Matthew","Anthony","Mark","Richard","Charles","Paul","Steven","Andrew"];
  var CITIES = ["St. Louis, MO","Austin, TX","Denver, CO","Tampa, FL","Columbus, OH","Portland, OR","Tulsa, OK","Phoenix, AZ","Dallas, TX","Miami, FL"];
  var QTYS = [2, 3, 6];
  var pop = document.getElementById("ndPop");
  if (!pop) return;
  var imgEl = document.getElementById("ndPopImg"),
      nameEl = document.getElementById("ndPopName"),
      titleEl = document.getElementById("ndPopTitle"),
      timeEl = document.getElementById("ndPopTime");
  function rand(a) { return a[Math.floor(Math.random() * a.length)]; }
  function show() {
    var qty = rand(QTYS);
    nameEl.textContent = rand(PEOPLE) + " from " + rand(CITIES);
    titleEl.textContent = "Just Bought " + qty + " Bottles";
    timeEl.textContent = Math.floor(Math.random() * 58 + 2) + " min ago";
    imgEl.src = IMAGES[qty];
    pop.classList.remove("hide");
    pop.classList.add("show");
    setTimeout(function () {
      pop.classList.add("hide");
      setTimeout(function () { pop.classList.remove("show"); }, 400);
    }, VISIBLE_TIME * 1000);
  }
  window.ndClosePop = function () {
    pop.classList.add("hide");
    setTimeout(function () { pop.classList.remove("show"); }, 400);
  };
  setTimeout(show, 3000);
  setInterval(show, (VISIBLE_TIME + INTERVAL_BETWEEN) * 1000);
})();
