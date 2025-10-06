var quiz = {
  // (A) PROPERTIES
  // (A1) QUESTIONS & ANSWERS
  // Q = QUESTION, O = OPTIONS, A = CORRECT ANSWER
  data: [
  {
    q : "Cu cat mergea prima persoana care a luat o amaneda de viteza?",
    o : [
      "50 km/h",
      "12 km/h",
      "100 km/h",
      "120 km/h",
    ],
    a : 1
  },
  {
    q : "Gruen transfer este denumirea pentru...",
    o : [
      "Senzatia ca te pierzi intr-un mall",
      "Frica de culoarea verde",
      "O companie de trenuri",
      "O companie de avioane",
    ],
    a : 0
  },
  {
    q : "Cel mai fierbinte loc de pe planeta este in tara...",
    o : [
      "Libia",
      "Nigeria",
      "Brazilia",
      "Rusia",
    ],
    a : 0
  },
  {
    q : "Singurul mamifer pe langa oameni caruia ii place gustul spicy este... ",
    o : [
      "Liliacul",
      "Broasca de Galapagos",
      "Veverita zburatoare",
      "Scandentia",
    ],
    a : 3
  },
  {
    q : "... este singura persoana care a castigat doua premii Nobel in doua stiinte diferite",
    o : [
      "Marie Curie",
      "Albert Enstein",
      "Isaac Newton",
      "Emil Racovita",
    ],
    a : 0
  },
  {
    q : "Porumbeii au fost antrenati sa poata distinge intre operele lui Pablo Picasso si...",
    o : [
      "Rembrandt van Rijn",
      "Claude Monet",
      "Michelangelo",
      "Van Eyck",
    ],
    a : 1
  },
  {
    q : "Primul calculator a fost inventat in...",
    o : [
      "1990",
      "1947",
      "1946",
      "1959",
    ],
    a : 2
  },
  {
    q : "Spatiul cosmic miroase a...",
    o : [
      "Baterii arse",
      "Capsuni",
      "Portocale",
      "Friptura/metal fierbinte",
    ],
    a : 3
  },
  {
    q : "Cel mai sanatos loc de trai este in...",
    o : [
      "Panama",
      "Elvetia",
      "Germania",
      "SUA",
    ],
    a : 0
  },
  {
    q : "Unii oameni au un os in plus in genunchi numit...",
    o : [
      "clavicula",
      "fabela",
      "pneu",
      "laringe",
    ],
    a : 1
  },
  {
    q : "Catelul care a fost decorat erou de razboi se numea...",
    o : [
      "Rags",
      "Spot",
      "Azorel",
      "Costelus",
    ],
    a : 0
  },
  {
    q : "In 1800 pastilele de gat pentru copii contineau...",
    o : [
      "Heroina",
      "Zahar",
      "Penicilina",
      "Morfina",
    ],
    a : 3
  },
  {
    q : "O doza de ... de nucsoara poate induce halucinatii",
    o : [
      "2-3 lingurite",
      "1 kilograme",
      "3-4 lingurite",
      "1 lingura",
    ],
    a : 3
  },
  {
    q : "Un adult sanatos are in organism destul fier pt fabricarea unui cui lung de...",
    o : [
      "7 cm",
      "2 cm",
      "4 cm",
      "8 cm",
    ],
    a : 0
  },

  ],

  // (A2) HTML ELEMENTS
  hWrap: null, // HTML quiz container
  hQn: null, // HTML question wrapper
  hAns: null, // HTML answers wrapper

  // (A3) GAME FLAGS
  now: 0, // current question
  score: 0, // current score

  // (B) INIT QUIZ HTML
  init: function(){
    // (B1) WRAPPER
    quiz.hWrap = document.getElementById("quizWrap");

    // (B2) QUESTIONS SECTION
    quiz.hQn = document.createElement("div");
    quiz.hQn.id = "quizQn";
    quiz.hWrap.appendChild(quiz.hQn);

    // (B3) ANSWERS SECTION
    quiz.hAns = document.createElement("div");
    quiz.hAns.id = "quizAns";
    quiz.hWrap.appendChild(quiz.hAns);

    // (B4) GO!
    quiz.draw();
  },

  // (C) DRAW QUESTION
  draw: function(){
    // (C1) QUESTION
    quiz.hQn.innerHTML = quiz.data[quiz.now].q;

    // (C2) OPTIONS
    quiz.hAns.innerHTML = "";
    for (let i in quiz.data[quiz.now].o) {
      let radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "quiz";
      radio.id = "quizo" + i;
      quiz.hAns.appendChild(radio);
      let label = document.createElement("label");
      label.innerHTML = quiz.data[quiz.now].o[i];
      label.setAttribute("for", "quizo" + i);
      label.dataset.idx = i;
      label.addEventListener("click", quiz.select);
      quiz.hAns.appendChild(label);
    }
  },

  // (D) OPTION SELECTED
  select: function(){
    // (D1) DETACH ALL ONCLICK
    let all = quiz.hAns.getElementsByTagName("label");
    for (let label of all) {
      label.removeEventListener("click", quiz.select);
    }

    // (D2) CHECK IF CORRECT
    let correct = this.dataset.idx == quiz.data[quiz.now].a;
    if (correct) {
      quiz.score++;
      this.classList.add("correct");
    } else {
      this.classList.add("wrong");
    }

    // (D3) NEXT QUESTION OR END GAME
    quiz.now++;
    setTimeout(function(){
      if (quiz.now < quiz.data.length) { quiz.draw(); }
      else {
        quiz.hQn.innerHTML = `Ai raspuns corect la ${quiz.score} din ${quiz.data.length} intrebari.`;
        quiz.hAns.innerHTML = "";
      }
    }, 1000);
  },

  // (E) RESTART QUIZ
  reset : function () {
    quiz.now = 0;
    quiz.score = 0;
    quiz.draw();
  }
};
window.addEventListener("load", quiz.init);
