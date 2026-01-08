const quiz = [
    {
        question: "Who wrote the poem Animals?",
        options: [
            " Walt Whitman  ",
            "  Emily Dickinson",     
            "Robert Frost ",
            " William Wordsworth "               
        ],
        answer: 0
    },
    {
        question: "  Which bird is unable to fly ?",
        options: [" Crow ", " Ostrich", "  Kingfisher  ", " Peacock"],
        answer: 1
    }, 
    {
        question: "    What is the study of birds called    ?",
        options: ["Ornithology  ", "  Ichthyology ", " Herpetology ", " Entomology  "],
        answer: 0           
    },
    {
        question: " Which bird has webbed feet for swimming ?",
         options: [" Parrot  ", " Woodpecker", " Duck ", "Eagle "],
        answer: 2

    }
];

let index = 0;
let score =0;
let answered = false; 


const question = document.getElementById("question");
const options = document.getElementsByClassName("option");
const result = document.getElementById("result");



function loadQuestion() {

    answered = false;   // reset
    question.innerText = quiz[index].question;
    result.innerText = "";

    for (let i = 0; i < options.length; i++) {
        options[i].innerText = quiz[index].options[i];
        options[i].style.background = "#f1f1f1";
        options[i].disabled = false;


    }
}

function checkAnswer(ans) {

     if (answered) return;   //  one time only
    answered = true;

    for (let i = 0; i < options.length; i++) {
        options[i].disabled = true;
    }

    if (ans === quiz[index].answer) {
        options[ans].style.background = "lightgreen";
          score++;   //  score only once


    } else {
        options[ans].style.background = "red";
        options[quiz[index].answer].style.background = "lightgreen";
    }
}

function nextQuestion() {

       if (!answered) {
        alert("Please select an answer first!");
        return;
    }


       if (index < quiz.length - 1) {
        index++;
        loadQuestion();

    } else {
        alert("Quiz Complete ");
        result.innerText = "Your Score: " + score + " / " + quiz.length;

        for (let i = 0; i < options.length; i++) {
            options[i].style.display = "none";
        }
    }
}

loadQuestion();
