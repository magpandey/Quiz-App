document.addEventListener('DOMContentLoaded',function(){
    const quiz = [
        {
    question: "Who wrote the play 'Hamlet'?",
    options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
    answer: "William Shakespeare"
  },
  {
    question: "Which programming language is known as the language of the web?",
    options: ["Python", "C++", "Java", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "Who wrote the novel 'Crime and Punishment'?",
    options: ["Leo Tolstoy", "Fyodor Dostoevsky", "Anton Chekhov", "Nikolai Gogol"],
    answer: "Fyodor Dostoevsky"
  },
  {
    question: "What does CSS stand for?",
    options: ["Computer Style Sheets", "Creative Style System", "Cascading Style Sheets", "Colorful Style Sheets"],
    answer: "Cascading Style Sheets"
  },
  {
    question: "Which of these is NOT a JavaScript data type?",
    options: ["String", "Boolean", "Float", "Object"],
    answer: "Float"
  },
  {
    question: "Who wrote 'The Brothers Karamazov'?",
    options: ["Fyodor Dostoevsky", "Franz Kafka", "Albert Camus", "Victor Hugo"],
    answer: "Fyodor Dostoevsky"
  },
  {
    question: "Which HTML tag is used to include JavaScript code?",
    options: ["js", "javascript", "script", "code"],
    answer: "script"
  },
  {
    question: "What is the correct way to declare a JavaScript variable?",
    options: ["var name;", "variable name;", "v name;", "int name;"],
    answer: "var name;"
  },
  {
    question: "Which novel is written by Fyodor Dostoevsky?",
    options: ["War and Peace", "The Idiot", "Pride and Prejudice", "The Great Gatsby"],
    answer: "The Idiot"
  },
  {
    question: "Which One of the following is writer of novel Metamorphisese",
    options: ["Albert Camus", "Jack Perkinson", "Franz Khafka", "Jean Mallorov"],
    answer: "Franz Khafka"
  }
];
const startContainer = document.querySelector('.start-container')
const question = document.querySelector(".question-container")
const optionS  = document.querySelector(".option-container")
const resultDisplay = document.querySelector(".show-result")
const nextQ = document.getElementById("next-quest")
const starQuizBtn = document.getElementById('start-quiz')
const optionsList = document.getElementById('option-list')
const questionText = document.getElementById("question-text")
const submitBtn = document.getElementById('submit-quiz')
const resultText = document.getElementById('result-text')
let questionIndex = 0
let countScore = 0
starQuizBtn.addEventListener('click',function(){
    questionIndex = 0;
    countScore = 0;
    renderQuestion()
})
nextQ.addEventListener('click',function(){
  if(!checkAnswer()){return}
  questionIndex++;
  renderQuestion()
})
function renderQuestion(){
  optionsList.textContent = ''
  questionText.textContent = ''
  questionText.innerHTML = quiz[questionIndex].question
  quiz[questionIndex].options.forEach(placeholder =>{
    const li = document.createElement("li")
    li.innerHTML = placeholder
    optionsList.appendChild(li)
  })
   startContainer.classList.add("hidden")
    question.classList.remove("hidden")
    optionS.classList.remove("hidden")
    nextQ.classList.remove("hidden")
    if(questionIndex == 9){
      nextQ.classList.add("hidden")
      submitBtn.classList.remove("hidden")
    }
}
optionsList.addEventListener('click',function(e){
  if(e.target.tagName !== "LI") return
  document.querySelectorAll("#option-list li").forEach(li =>{
    li.classList.remove("selected")
  })
  e.target.classList.add("selected")
})
submitBtn.addEventListener('click',function(){
  if(!checkAnswer()) return
  resultDisplay.classList.remove('hidden')
  resultText.innerHTML = `Your score is ${countScore} out of 10 `
  question.classList.add('hidden')
  submitBtn.classList.add('hidden')
  optionS.classList.add('hidden')
})
function checkAnswer(){
   const liSelected = document.querySelector("#option-list li.selected")
   if(!liSelected) return false
   if(liSelected.innerHTML === quiz[questionIndex].answer){
    countScore++;
   }
   return true
}
})