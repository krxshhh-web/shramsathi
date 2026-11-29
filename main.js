/* ==========================================================
   Shramsathi - main.js
   Everything here runs in the browser only (no server).
   1. Worker data (used by the profile page)
   2. Find Workers page : search, city filter, sorting
   3. Worker profile page : fills the page for the chosen worker
   4. Forms : simple validation and a thank-you message
   ========================================================== */

// ---------- 1. worker data ----------
var WORKERS = {
  ramesh: { name: "Parmar Ramesh", skill: "Electrician", city: "Jamnagar", years: 8, rating: 4.8, reviews: 126, rate: 750, img: "electrician.jpg",
    about: "Ramesh has 8 years of experience in house wiring, fan and light fitting, MCB panel work and inverter connections. He has completed more than 400 jobs on Shramsathi and is known for reaching on time.",
    skills: [["House wiring", 95], ["Fan and light fitting", 90], ["Inverter and panel work", 80]] },
  mahesh: { name: "Mahesh Chauhan", skill: "Plumber", city: "Jamnagar", years: 6, rating: 4.6, reviews: 88, rate: 700, img: "plumber.jpg",
    about: "Mahesh repairs leaking taps and pipes, fits bathroom sets and cleans water tanks. He carries his own tools and gives a 7 day guarantee on repair work.",
    skills: [["Leakage repair", 92], ["Bathroom fittings", 88], ["Water tank cleaning", 75]] },
  kishan: { name: "Kishan Vora", skill: "Carpenter", city: "Rajkot", years: 10, rating: 4.9, reviews: 142, rate: 850, img: "carpenter.jpg",
    about: "Kishan has 10 years of experience in furniture repair, door and window fitting and made-to-order wooden work for homes and shops.",
    skills: [["Furniture repair", 95], ["Door and window fitting", 90], ["Custom wooden work", 85]] },
  suresh: { name: "Suresh Makwana", skill: "Painter", city: "Jamnagar", years: 5, rating: 4.5, reviews: 64, rate: 650, img: "painter.jpg",
    about: "Suresh paints interior and exterior walls with neat edges. He also does wall putty, primer and waterproof coating before festivals.",
    skills: [["Interior painting", 90], ["Exterior painting", 80], ["Putty and primer", 85]] },
  bhavesh: { name: "Bhavesh Rathod", skill: "Mason", city: "Morbi", years: 12, rating: 4.7, reviews: 110, rate: 800, img: "mason.jpg",
    about: "Bhavesh has 12 years of experience in brick work, plastering and tile fitting. He leads a small team for house repair and boundary wall jobs.",
    skills: [["Brick work", 95], ["Plastering", 90], ["Tile fitting", 85]] },
  sunita: { name: "Sunita Devi", skill: "House Cleaner", city: "Rajkot", years: 4, rating: 4.6, reviews: 73, rate: 450, img: "cleaner.jpg",
    about: "Sunita does deep cleaning of rooms, kitchens and bathrooms. She brings her own cleaning material on request.",
    skills: [["Kitchen cleaning", 92], ["Bathroom cleaning", 90], ["Full house cleaning", 85]] },
  imran: { name: "Imran Shaikh", skill: "Welder", city: "Morbi", years: 9, rating: 4.7, reviews: 95, rate: 900, img: "welder.jpg",
    about: "Imran makes and repairs gates, grills, shed frames and stair railings. He works with arc welding and gas cutting.",
    skills: [["Gate and grill work", 94], ["Shed and frame work", 88], ["Repair welding", 90]] },
  vijay: { name: "Vijay Jadeja", skill: "Driver and Loader", city: "Jamnagar", years: 7, rating: 4.4, reviews: 52, rate: 600, img: "driver.jpg",
    about: "Vijay drives a small goods vehicle and helps with loading and unloading for house shifting and material delivery within the city.",
    skills: [["Local goods delivery", 90], ["House shifting", 85], ["Loading and unloading", 88]] }
};

// small helper: read ?name=value from the page address
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

// ---------- 2. Find Workers page ----------
function setupWorkerList() {
  var list = document.getElementById("workerList");
  if (!list) return;

  var search = document.getElementById("q");
  var city   = document.getElementById("city");
  var sort   = document.getElementById("sort");
  var count  = document.getElementById("resultCount");
  var none   = document.getElementById("noResults");
  var cols   = Array.prototype.slice.call(list.children);

  // the home page service tiles open this page as workers.html?skill=Plumber
  var skill = getParam("skill");
  if (skill) search.value = skill;

  function update() {
    var text = search.value.trim().toLowerCase();
    var shown = [];

    cols.forEach(function (col) {
      var card = col.firstElementChild;
      var words = (card.dataset.name + " " + card.dataset.skill).toLowerCase();
      var okText = words.indexOf(text) !== -1;
      var okCity = city.value === "all" || card.dataset.city === city.value;
      col.style.display = (okText && okCity) ? "" : "none";
      if (okText && okCity) shown.push(col);
    });

    // sorting
    shown.sort(function (a, b) {
      var A = a.firstElementChild.dataset, B = b.firstElementChild.dataset;
      if (sort.value === "wage")   return A.rate - B.rate;
      if (sort.value === "rating") return B.rating - A.rating;
      return 0;
    });
    shown.forEach(function (col) { list.appendChild(col); });

    count.textContent = "Showing " + shown.length + " of " + cols.length + " workers";
    none.classList.toggle("d-none", shown.length !== 0);
  }

  search.addEventListener("input", update);
  city.addEventListener("change", update);
  sort.addEventListener("change", update);
  document.getElementById("filterForm").addEventListener("submit", function (e) { e.preventDefault(); update(); });
  update();
}

// ---------- 3. Worker profile page ----------
function setupProfile() {
  var box = document.getElementById("profilePage");
  if (!box) return;

  var w = WORKERS[getParam("w")] || WORKERS.ramesh;

  document.title = "Shramsathi | " + w.name;
  document.getElementById("pCrumb").textContent = w.name;
  document.getElementById("pName").textContent = w.name;
  document.getElementById("pRole").textContent = w.skill + " \u00B7 " + w.city;
  document.getElementById("pImg").src = "../images/" + w.img;
  document.getElementById("pImg").alt = w.name;
  document.getElementById("pRating").textContent = w.rating + " (" + w.reviews + " reviews)";
  document.getElementById("pRate").textContent = "\u20B9 " + w.rate;
  document.getElementById("pAbout").textContent = w.about;
  document.getElementById("pHire").href = "post-job.html?worker=" + encodeURIComponent(w.name) + "&skill=" + encodeURIComponent(w.skill);
  document.getElementById("callName").textContent = w.name.split(" ")[0];

  var html = "";
  w.skills.forEach(function (s) {
    html += '<div class="mb-3"><div class="d-flex justify-content-between small"><span>' + s[0] + '</span><span>' + s[1] + '%</span></div>' +
            '<div class="progress"><div class="progress-bar" style="width:' + s[1] + '%"></div></div></div>';
  });
  document.getElementById("pSkills").innerHTML = html;

  // rates are worked out from the daily wage
  var half = Math.round(w.rate * 0.6 / 10) * 10;
  var ot   = Math.round(w.rate / 8 / 10) * 10 + 20;
  document.getElementById("pRates").innerHTML =
    "<tr><td>Full day (8 hours)</td><td>\u20B9 " + w.rate + "</td></tr>" +
    "<tr><td>Half day (4 hours)</td><td>\u20B9 " + half + "</td></tr>" +
    "<tr><td>Overtime per hour</td><td>\u20B9 " + ot + "</td></tr>";

  document.getElementById("callConfirm").addEventListener("click", function () {
    document.getElementById("callMsg").classList.remove("d-none");
  });
}

// ---------- 4. forms ----------
function setupForms() {
  var forms = document.querySelectorAll(".js-form");
  forms.forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      form.classList.add("was-validated");
      if (!form.checkValidity()) return;

      var nameField = form.querySelector("[data-name]");
      var who = nameField && nameField.value ? ", " + nameField.value.split(" ")[0] : "";
      var msg = document.getElementById(form.dataset.msg);
      msg.textContent = form.dataset.text.replace("{name}", who);
      msg.classList.remove("d-none");
      msg.scrollIntoView({ behavior: "smooth", block: "center" });
      form.reset();
      form.classList.remove("was-validated");
    });
  });

  // post-job page: fill the type of work when we arrive from a worker or a service tile
  var type = document.getElementById("workType");
  if (type) {
    var s = getParam("skill");
    if (s) {
      for (var i = 0; i < type.options.length; i++) {
        if (type.options[i].text === s) type.selectedIndex = i;
      }
    }
    var wk = getParam("worker");
    if (wk) {
      var note = document.getElementById("workerNote");
      note.textContent = "Requested worker : " + wk;
      note.classList.remove("d-none");
    }
  }
}

setupWorkerList();
setupProfile();
setupForms();
