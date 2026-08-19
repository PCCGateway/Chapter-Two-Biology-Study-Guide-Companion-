const chapter1Retrieval = [
  {
    q: "Chapter 1 retrieval: Which type of reasoning moves from a general principle to a specific conclusion?",
    a: ["Inductive reasoning", "Deductive reasoning", "Spontaneous generation", "Biogenesis"],
    c: 1,
    topic: "Ch. 1: deductive vs. inductive reasoning",
    why: "Supplemental study support: deductive reasoning applies a general rule or principle to a specific case."
  },
  {
    q: "Chapter 1 retrieval: Which scientist is associated with the swan-neck flask experiment?",
    a: ["Robert Hooke", "Anton van Leeuwenhoek", "Louis Pasteur", "None of these"],
    c: 2,
    topic: "Ch. 1: Pasteur",
    why: "Supplemental study support: Louis Pasteur's swan-neck flask experiment helped challenge spontaneous generation."
  },
  {
    q: "Chapter 1 retrieval: In an experiment, what is the factor deliberately changed by the researcher commonly called?",
    a: ["Dependent variable", "Independent variable", "Standardized variable", "Control"],
    c: 1,
    topic: "Ch. 1: experimental variables",
    why: "Supplemental study support: the independent variable is the factor the researcher deliberately changes."
  },
  {
    q: "Chapter 1 retrieval: The Chapter 1 study guide asks students to know how many steps of the scientific method?",
    a: ["4", "6", "8", "10"],
    c: 2,
    topic: "Ch. 1: scientific method",
    why: "Source-derived: the uploaded Chapter 1 review sheet specifies eight steps."
  }
];

const sections = [
  {
    id:"A", title:"Atoms, Elements & Ions",
    targets:[
      "Define matter, atoms, elements",
      "Describe the structure of an atom",
      "Know the 3 subatomic particles, charges, mass, and location",
      "Explain why atoms are electrically neutral",
      "Define atomic number and atomic mass",
      "Know symbols for C, H, O, N, K, Na, Fe, Cu",
      "Determine protons, neutrons, and electrons from notation",
      "Define ion, cation, anion",
      "Determine protons, neutrons, and electrons in ions",
      "Define isotope and what is unique about isotopes"
    ],
    notes:[
      ["Source target","The study guide expects you to define matter, atoms, and elements and describe the structure of an atom.","source-only"],
      ["Supplemental study support","Protons are positive, neutrons are neutral, and electrons are negative. Protons and neutrons are in the nucleus; electrons occupy regions around the nucleus.","supplemental"],
      ["Supplemental study support","Atomic number = number of protons. For a neutral atom, electrons = protons. Neutrons are commonly found by mass number − atomic number.","supplemental"],
      ["Source target","Practice chemical symbols for carbon, hydrogen, oxygen, nitrogen, potassium, sodium, iron, and copper.","source-only"],
      ["Supplemental study support","A cation has a net positive charge; an anion has a net negative charge. Isotopes are atoms of the same element that differ in neutron number.","supplemental"]
    ],
    questions:[
      {q:"Which subatomic particle has a positive charge?",a:["Electron","Proton","Neutron","Isotope"],c:1,topic:"subatomic particles",why:"Supplemental study support: protons carry a positive charge."},
      {q:"Which subatomic particle has no electrical charge?",a:["Proton","Electron","Neutron","Cation"],c:2,topic:"subatomic particles",why:"Supplemental study support: neutrons are electrically neutral."},
      {q:"What does atomic number indicate?",a:["Number of protons","Number of compounds","Number of shells only","Number of isotopes"],c:0,topic:"atomic number",why:"Supplemental study support: atomic number is defined by the number of protons."},
      {q:"Which symbol is used for sodium?",a:["S","So","Na","N"],c:2,topic:"chemical symbols",why:"Supplemental study support: sodium's chemical symbol is Na."},
      {q:"A positively charged ion is called a:",a:["Anion","Cation","Isotope","Neutron"],c:1,topic:"ions",why:"Supplemental study support: a cation is positively charged."}
    ]
  },
  {
    id:"B", title:"Electron Shells & Configuration",
    targets:[
      "Where electrons are found",
      "Energy electron shells and maximum electrons in shells 1, 2, and 3",
      "Relationship between electron shells and energy",
      "Determine electrons in each shell for an element",
      "Define orbit and electron configuration",
      "Diagram an element's electron configuration"
    ],
    notes:[
      ["Source target","The study guide asks where electrons are found and how electron shells relate to energy.","source-only"],
      ["Supplemental study support","Electrons occupy regions around the nucleus. In simple introductory shell models, the first shell holds up to 2 electrons and the second up to 8. Use your instructor's worksheet for the exact shell-3 convention expected in this course.","supplemental"],
      ["Source target","You should be able to place electrons into shells and diagram an element's electron configuration.","source-only"]
    ],
    questions:[
      {q:"According to the Chapter 2 review sheet, which skill belongs in Section B?",a:["Naming polysaccharides","Diagramming electron configuration","Defining pH","Explaining Pasteur"],c:1,topic:"electron configuration",why:"Source-derived: Section B asks students to diagram electron configurations."},
      {q:"In a simple introductory shell model, how many electrons can the first shell hold?",a:["1","2","4","8"],c:1,topic:"electron shells",why:"Supplemental study support: the first shell holds up to 2 electrons."},
      {q:"Electron configuration describes:",a:["How electrons are arranged","How cells reproduce","How water evaporates","How pH is measured"],c:0,topic:"electron configuration",why:"Supplemental study support: electron configuration describes how electrons are arranged in available energy levels/orbitals."}
    ]
  },
  {
    id:"C", title:"Valence Electrons & Chemical Bonds",
    targets:[
      "Define valence electrons and valence shell",
      "Define octet rule",
      "Identify inert/noble gases",
      "Use periodic-table position to determine valence electrons",
      "List the 4 major elements in living organisms",
      "Define molecules and compounds",
      "Interpret chemical formulas",
      "Define chemical bond and list 3 basic types",
      "Nonpolar and polar covalent bonds",
      "Ionic bonds",
      "Electronegativity and bond prediction",
      "Hydrogen bonds"
    ],
    notes:[
      ["Source target","Section C centers on valence electrons, the octet rule, molecules/compounds, chemical formulas, and chemical bonding.","source-only"],
      ["Supplemental study support","Valence electrons are electrons in the outermost occupied shell and are especially important in bonding.","supplemental"],
      ["Supplemental study support","The four major elements commonly emphasized in living organisms are carbon, hydrogen, oxygen, and nitrogen (CHON).","supplemental"],
      ["Supplemental study support","A covalent bond involves electron sharing; an ionic bond reflects attraction between oppositely charged ions. Hydrogen bonds are weaker attractions involving partial charges.","supplemental"]
    ],
    questions:[
      {q:"Valence electrons are located in the:",a:["Nucleus","Outermost occupied electron shell","Neutron","Atomic mass"],c:1,topic:"valence electrons",why:"Supplemental study support: valence electrons are in the outermost occupied shell."},
      {q:"Which set contains the four major elements commonly emphasized in living organisms?",a:["C, H, O, N","Fe, Cu, K, Na","He, Ne, Ar, Kr","Ca, Mg, Cl, F"],c:0,topic:"major elements in living organisms",why:"Supplemental study support: carbon, hydrogen, oxygen, and nitrogen are commonly summarized as CHON."},
      {q:"Which type of bond involves sharing electrons?",a:["Covalent bond","Ionic bond only","Atomic number","pH bond"],c:0,topic:"chemical bonds",why:"Supplemental study support: covalent bonds involve electron sharing."},
      {q:"The Chapter 2 review sheet asks students to use electronegativity to help determine:",a:["Which scientist did an experiment","Which bond may form","Which cell is alive","Which pH scale to use"],c:1,topic:"electronegativity",why:"Source-derived: Section C asks students to determine bond type based on electronegativities."}
    ]
  },
  {
    id:"D", title:"Chemical Reactions & Water",
    targets:[
      "Define chemical reaction, reactants, products",
      "Define exergonic, endergonic, exothermic, endothermic, synthesis, decomposition, reversible reactions",
      "List 7 unique properties of water",
      "Define cohesion, adhesion, specific heat, heat of vaporization, solvent, solute",
      "Determine what types of compounds dissolve or do not dissolve in water",
      "Define hydrophilic and hydrophobic"
    ],
    notes:[
      ["Source target","Section D requires reaction vocabulary plus seven unique properties of water.","source-only"],
      ["Supplemental study support","Reactants are starting substances and products are substances formed by a chemical reaction.","supplemental"],
      ["Supplemental study support","Cohesion is attraction among like molecules; adhesion is attraction between unlike substances. Hydrophilic substances interact readily with water; hydrophobic substances do not.","supplemental"],
      ["Important source gap","The uploaded review sheet says to list seven unique properties of water but does not list those seven. Use your class notes/worksheet for the exact list expected by your instructor.","source-only"]
    ],
    questions:[
      {q:"In a chemical reaction, the starting substances are called:",a:["Products","Reactants","Buffers","Solvents only"],c:1,topic:"reactants and products",why:"Supplemental study support: reactants are the starting substances."},
      {q:"Attraction between molecules of the same substance is commonly called:",a:["Adhesion","Cohesion","Ionization","Decomposition"],c:1,topic:"cohesion and adhesion",why:"Supplemental study support: cohesion is attraction among like molecules."},
      {q:"A substance that interacts readily with water is described as:",a:["Hydrophobic","Hydrophilic","Inert","Exergonic"],c:1,topic:"hydrophilic vs hydrophobic",why:"Supplemental study support: hydrophilic means water-attracting/interacting readily with water."},
      {q:"How many unique properties of water does the Chapter 2 study guide ask you to list?",a:["3","5","7","10"],c:2,topic:"properties of water",why:"Source-derived: Section D explicitly asks for seven unique properties of water."}
    ]
  },
  {
    id:"E", title:"Acids, Bases, Buffers & pH",
    targets:[
      "Define acids, bases, buffer, and pH",
      "Describe the pH scale",
      "Classify solutions using pH",
      "Compare H+ concentration between two pH values"
    ],
    notes:[
      ["Source target","Section E focuses on acids, bases, buffers, pH, and comparing H+ between two solutions.","source-only"],
      ["Supplemental study support","On the conventional pH scale, values below 7 are acidic, 7 is neutral, and values above 7 are basic/alkaline.","supplemental"],
      ["Supplemental study support","The pH scale is logarithmic: a difference of 1 pH unit corresponds to a tenfold difference in hydrogen-ion concentration.","supplemental"]
    ],
    questions:[
      {q:"On the conventional pH scale, a solution with pH 3 is:",a:["Acidic","Neutral","Basic","Always buffered"],c:0,topic:"pH scale",why:"Supplemental study support: pH values below 7 are acidic."},
      {q:"A difference of 1 pH unit corresponds to approximately what difference in H+ concentration?",a:["2×","5×","10×","100×"],c:2,topic:"pH comparisons",why:"Supplemental study support: the pH scale is logarithmic; one unit represents a tenfold difference in H+ concentration."},
      {q:"Which topic is explicitly listed in Chapter 2 Section E?",a:["Cell theory","pH scale","Carbon skeletons","Scientific method"],c:1,topic:"pH scale",why:"Source-derived: Section E asks students to describe the pH scale."}
    ]
  }
];

const state = JSON.parse(localStorage.getItem("bioCh2State") || '{"xp":0,"bestStreak":0,"completed":[],"trouble":{}}');
let streak = 0;

const $ = id => document.getElementById(id);
function save(){ localStorage.setItem("bioCh2State",JSON.stringify(state)); update(); }
function shuffle(arr){ return [...arr].sort(()=>Math.random()-.5); }

function update(){
  $("xp").textContent=state.xp;
  $("bestStreak").textContent=state.bestStreak;
  $("mastery").textContent=Math.round(state.completed.length/sections.length*100)+"%";
  $("progressText").textContent=`${state.completed.length} / ${sections.length}`;
  $("progressBar").style.width=(state.completed.length/sections.length*100)+"%";
  renderCards(); renderTrouble();
}

function renderCards(){
  $("sectionCards").innerHTML="";
  sections.forEach(s=>{
    const btn=document.createElement("button");
    const done=state.completed.includes(s.id);
    btn.className="section-card"+(done?" complete":"");
    btn.innerHTML=`<span class="status">${done?"Checkpoint cleared":"Ready to study"}</span>
      <div class="section-code">SECTION ${s.id}</div><h3>${s.title}</h3>
      <p>${s.targets.slice(0,3).join(" • ")}</p>`;
    btn.onclick=()=>openSection(s);
    $("sectionCards").appendChild(btn);
  });
}

function openSection(s){
  $("studyPanel").classList.remove("hidden");
  $("panelEyebrow").textContent=`CHAPTER 2 • SECTION ${s.id}`;
  $("panelTitle").textContent=s.title;
  $("notesArea").innerHTML=`
    <div class="notes">
      ${s.notes.map(([t,x,cls])=>`<article class="note ${cls}"><h3>${t}</h3><p>${x}</p></article>`).join("")}
    </div>
    <p><strong>Review-sheet targets:</strong> ${s.targets.join(" • ")}</p>`;
  const qs=[...s.questions];
  if(s.id!=="A") qs.push(shuffle(chapter1Retrieval)[0]);
  startQuiz(qs,$("quizArea"),{
    title:`Section ${s.id} Checkpoint`,
    onFinish:(score,total)=>{
      if(score/total>=.7 && !state.completed.includes(s.id)){state.completed.push(s.id);state.xp+=50}
      save();
    }
  });
  $("studyPanel").scrollIntoView({behavior:"smooth"});
}

function allCh2(){ return sections.flatMap(s=>s.questions); }

function startQuiz(set,container,opts={}){
  const questions=[...set]; let i=0,score=0,missed=[];
  container.innerHTML=`<div class="quiz-box"><h3>${opts.title||"Quiz"}</h3><div id="${container.id}Inner"></div></div>`;
  const inner=$(container.id+"Inner");

  function show(){
    const q=questions[i];
    inner.innerHTML=`<p class="qcount">Question ${i+1} of ${questions.length}</p>
      <h3>${q.q}</h3>
      <div class="answers">${q.a.map((a,n)=>`<button class="answer" data-i="${n}">${a}</button>`).join("")}</div>
      <div class="feedback hidden"></div>
      <button class="primary next hidden">${i===questions.length-1?"See Results":"Next Question"}</button>`;
    let locked=false;
    const feedback=inner.querySelector(".feedback"), next=inner.querySelector(".next");
    inner.querySelectorAll(".answer").forEach(btn=>btn.onclick=()=>{
      if(locked)return; locked=true;
      const pick=Number(btn.dataset.i);
      inner.querySelectorAll(".answer").forEach((b,n)=>{b.disabled=true;if(n===q.c)b.classList.add("correct")});
      if(pick===q.c){
        score++; streak++; state.xp+=10; state.bestStreak=Math.max(state.bestStreak,streak);
        feedback.className="feedback correct"; feedback.textContent="Correct! "+q.why;
      }else{
        streak=0; missed.push(q.topic); state.trouble[q.topic]=(state.trouble[q.topic]||0)+1;
        btn.classList.add("incorrect"); feedback.className="feedback incorrect"; feedback.textContent="Not quite. "+q.why;
      }
      next.classList.remove("hidden"); save();
    };
    next.onclick=()=>{i++; i<questions.length?show():finish()};
  }
  function finish(){
    const pct=Math.round(score/questions.length*100);
    inner.innerHTML=`<div class="summary"><h3>${pct>=80?"Quest cleared!":pct>=60?"Almost there!":"Keep practicing!"}</h3>
      <p><strong>${score}/${questions.length} correct (${pct}%)</strong></p>
      <p>${missed.length?"Revisit: "+[...new Set(missed)].join(", "):"No missed topics this round."}</p></div>
      <button class="primary retry">Try Again</button>`;
    inner.querySelector(".retry").onclick=()=>startQuiz(set,container,opts);
    if(opts.onFinish)opts.onFinish(score,questions.length,missed);
  }
  show();
}

function renderTrouble(){
  const items=Object.entries(state.trouble).sort((a,b)=>b[1]-a[1]);
  $("troubleSpots").innerHTML=items.length
    ?items.map(([t,c])=>`<span class="tag">${t} • missed ${c}x</span>`).join("")
    :`<p class="empty">No trouble spots yet. Complete a section or mixed review to begin tracking.</p>`;
}

$("startWarmup").onclick=()=>startQuiz(shuffle(chapter1Retrieval).slice(0,3),$("warmupQuiz"),{title:"Chapter 1 Retrieval Warm-Up"});
$("startMixed").onclick=()=>{
  const ch2=shuffle(allCh2()).slice(0,4), old=shuffle(chapter1Retrieval).slice(0,1);
  startQuiz(shuffle([...ch2,...old]),$("mixedQuiz"),{title:"5-Minute Mixed Review"});
};
$("startBoss").onclick=()=>{
  const qs=shuffle([...allCh2(),...chapter1Retrieval]).slice(0,12);
  startQuiz(qs,$("bossQuiz"),{title:"Chapter 2 Boss Battle",onFinish:(s,t)=>{if(s/t>=.8)state.xp+=100;save()}});
};
$("closePanel").onclick=()=>$("studyPanel").classList.add("hidden");
$("resetBtn").onclick=()=>{if(confirm("Reset Chapter 2 XP, mastery, streaks, and trouble spots?")){localStorage.removeItem("bioCh2State");location.reload()}};
update();