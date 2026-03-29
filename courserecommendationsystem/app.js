// ================= AUTH =================
function register(){
    localStorage.setItem(regUser.value, regPass.value);
    alert("Registered!");
}

function login(){
    let u = loginUser.value;
    let p = loginPass.value;

    if(localStorage.getItem(u) === p){
        localStorage.setItem("user", u);
        window.location = "dashboard.html";
    } else alert("Invalid login");
}

function logout(){
    localStorage.removeItem("user");
    window.location = "index.html";
}

function showRegister(){
    registerBox.style.display = "block";
    loginBox.style.display = "none";
}

function showLogin(){
    registerBox.style.display = "none";
    loginBox.style.display = "block";
}

// ================= RECOMMEND =================
let map = {
    java:["Java Basics","DSA"],
    python:["Python"],
    mongodb:["MongoDB"],
    html:["HTML Basics"],
    dbms:["SQL","MongoDB"],
    c:["C Basics"]
};

function recommend(){
    let input = skills.value.toLowerCase().split(",");
    let result = [];

    input.forEach(s=>{
        if(map[s.trim()]){
            result = result.concat(map[s.trim()]);
        }
    });

    let html="";
    result.forEach(c=>{
        html += `<button class="primary" onclick="openCourse('${c}')">${c}</button>`;
    });

    courses.innerHTML = html;
}

function openCourse(c){
    localStorage.setItem("course", c);
    window.location = "course.html";
}

// ================= COURSE =================
if(document.getElementById("courseTitle")){
    let c = localStorage.getItem("course");

    let content = {
        "Java Basics":"Java is an OOP language used in backend systems.",
        "HTML Basics":"HTML is used to structure web pages.",
        "MongoDB":"MongoDB is a NoSQL database.",
        "SQL":"SQL is used to manage relational databases.",
        "C Basics":"C is a foundational programming language.",
        "DSA":"Data Structures improve problem solving."
    };

    courseTitle.innerText = c;
    courseContent.innerText = content[c];
}

function startQuizPage(){
    window.location = "quiz.html";
}

// ================= QUIZ =================
let quizData = {
    "Java Basics":[
        {q:"Java is?",options:["Compiled","Interpreted","Both","None"],a:"Both"},
        {q:"Java is platform?",options:["Dependent","Independent","Both","None"],a:"Independent"},
        {q:"Which prints?",options:["System.out.println()","print()","echo()"],a:"System.out.println()"},
        {q:"Java supports?",options:["OOP","POP","None"],a:"OOP"},
        {q:"Extension?",options:[".java",".py",".c"],a:".java"},
        {q:"JVM?",options:["Java Virtual Machine","Java VM","None"],a:"Java Virtual Machine"},
        {q:"Keyword?",options:["class","define","object"],a:"class"}
    ],

    "HTML Basics":[
        {q:"HTML stands for?",options:["HyperText Markup Language","HighText","None"],a:"HyperText Markup Language"},
        {q:"Link tag?",options:["a","link","url"],a:"a"},
        {q:"Image tag?",options:["img","pic","src"],a:"img"},
        {q:"HTML is?",options:["Markup","Programming"],a:"Markup"},
        {q:"Structure?",options:["html","head","body","All"],a:"All"},
        {q:"Form tag?",options:["form","input"],a:"form"},
        {q:"Heading?",options:["h1","p"],a:"h1"}
    ],

    "MongoDB":[
        {q:"MongoDB is?",options:["NoSQL","SQL"],a:"NoSQL"},
        {q:"Stores?",options:["Documents","Tables"],a:"Documents"},
        {q:"Collection?",options:["Table","Row"],a:"Table"},
        {q:"Format?",options:["JSON","XML"],a:"JSON"},
        {q:"Find?",options:["find()","get()"],a:"find()"},
        {q:"Insert?",options:["insertOne()","add()"],a:"insertOne()"},
        {q:"Update?",options:["updateOne()","change()"],a:"updateOne()"}
    ],

    "SQL":[
        {q:"SQL stands?",options:["Structured Query Language","Simple"],a:"Structured Query Language"},
        {q:"Select?",options:["SELECT","GET"],a:"SELECT"},
        {q:"Delete?",options:["DELETE","REMOVE"],a:"DELETE"},
        {q:"Primary key?",options:["Unique","Duplicate"],a:"Unique"},
        {q:"Join?",options:["Tables","Rows"],a:"Tables"},
        {q:"Insert?",options:["INSERT","ADD"],a:"INSERT"},
        {q:"Update?",options:["UPDATE","MODIFY"],a:"UPDATE"}
    ],

    "C Basics":[
        {q:"C is?",options:["Low","High","Both"],a:"Both"},
        {q:"Loop?",options:["for","loop"],a:"for"},
        {q:"Pointer?",options:["Address","Value"],a:"Address"},
        {q:"Extension?",options:[".c",".java"],a:".c"},
        {q:"Print?",options:["printf","print"],a:"printf"},
        {q:"Header?",options:["stdio.h","main.h"],a:"stdio.h"},
        {q:"Return?",options:["return","back"],a:"return"}
    ],

    "DSA":[
        {q:"Stack?",options:["LIFO","FIFO"],a:"LIFO"},
        {q:"Queue?",options:["FIFO","LIFO"],a:"FIFO"},
        {q:"Tree children?",options:["2","3"],a:"2"},
        {q:"Index starts?",options:["0","1"],a:"0"},
        {q:"Root?",options:["Top","Bottom"],a:"Top"},
        {q:"Linked list?",options:["Nodes","Arrays"],a:"Nodes"},
        {q:"Search?",options:["Binary","Linear","Both"],a:"Both"}
    ]
};

let course = localStorage.getItem("course");
let qIndex = 0;
let answers = [];
let time = 60;
let timer;

if(document.getElementById("question")){
    loadQ();
    startTimer();
}

function loadQ(){
    let q = quizData[course][qIndex];
    question.innerText = q.q;

    let opt="";
    q.options.forEach(o=>{
        opt += `<label><input type="radio" name="opt" value="${o}"> ${o}</label><br>`;
    });

    options.innerHTML = opt;
}

function nextQuestion(){
    save();
    if(qIndex < quizData[course].length-1){
        qIndex++;
        loadQ();
    } else submitQuiz();
}

function prevQuestion(){
    if(qIndex > 0){
        qIndex--;
        loadQ();
    }
}

function save(){
    let s = document.querySelector('input[name="opt"]:checked');
    if(s) answers[qIndex] = s.value;
}

function startTimer(){
    timer = setInterval(()=>{
        time--;
        timer.innerText = "Time: " + time;
        if(time <= 0){
            clearInterval(timer);
            submitQuiz();
        }
    },1000);
}

function submitQuiz(){
    clearInterval(timer);

    let correct = 0;

    quizData[course].forEach((q,i)=>{
        if(answers[i] === q.a) correct++;
    });

    let wrong = quizData[course].length - correct;

    result.innerHTML = `<h2>Score: ${correct}</h2>`;

    new Chart(document.getElementById("chart"),{
        type:"pie",
        data:{
            labels:["Correct","Wrong"],
            datasets:[{
                data:[correct,wrong],
                backgroundColor:["#00ff99","#ff4d4d"]
            }]
        }
    });
}