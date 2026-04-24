const questions=[ 
    { 
        question:"How many government in syria?",
        answers:[{text:"12",correct:false},
            {text:"13",correct:false},
            {text:"14",correct:true},
            {text:"11",correct:false}
        ] 
        
    },
    { 
        question:" Who is largest government?",
        answers:[{text:"homs",correct:true},
            {text:"hama",correct:false},
            {text:"aleppo",correct:false},
            {text:"damascus",correct:false}
        ] 
        
    }
  ];
  const questionElement = document.getElementById("question");
  const answerButton = document.getElementById("answer_buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex=0;
let score=0;
 function startQuiz(){
    currentQuestionIndex=0
    score=0
    nextButton.innerHTML="NEXT"
    showQuestion();  
 }
function showQuestion(){
    resetstate();
    let currentQuestion= questions[currentQuestionIndex];
    let questionNo=currentQuestionIndex+1;
    questionElement.innerHTML=questionNo+"."+currentQuestion.question;
    currentQuestion.answers.forEach(answer => {
        const button=document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn")
        answerButton.appendChild(button);
        if(answer.correct){
          button.dataset.correct = answer.correct;  
        }
        button.addEventListener("click",selectAnswer)
        
    });
     function resetstate(){
       nextButton.style.display="none";
       while(answerButton.firstChild ){
        answerButton.removeChild(answerButton.firstChild);  
       }
    }
    function selectAnswer(e){
        const selectedBtn = e.target;
        const isCorrect=selectedBtn.dataset.correct==="true";
        if(isCorrect){
            selectedBtn.classList.add("correct");
            score++;   }
        else{
           selectedBtn.classList.add("incorrect"); 
        }
     Array.from(answerButton.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
     });
     nextButton.style.display ="block";

    }
    function showScore(){
        resetstate();
        questionElement.innerHTML = `YOU SCORED ${score} OUT OF ${questions.length}!`;
        nextButton.innerHTML ="play again";
        nextButton.style.display ="block";
    }
    function handleNextButton(){
        currentQuestionIndex++;
        if(currentQuestionIndex < questions.length){
            showQuestion();
        }else{
            showScore();
        }
    }
    nextButton.addEventListener("click", ()=>{
        if(currentQuestionIndex < questions.length){
            handleNextButton();
        }
        else{

        }
    })
} 
startQuiz();