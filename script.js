const questions = [
    // 🌍 Dagaalkii Labaad ee Adduunka
    {
        question: ["Dagaalkii labaad wuxuu bilaabmay sanadkee?"],
        answer: [
            { text: "1939", correct: true },
            { text: "1945", correct: false },
            { text: "1914", correct: false },
            { text: "1920", correct: false }
        ]
    },
    {
        question: ["Dagaalkii labaad wuxuu dhammaaday sanadkee?"],
        answer: [
            { text: "1945", correct: true },
            { text: "1939", correct: false },
            { text: "1950", correct: false },
            { text: "1941", correct: false }
        ]
    },
    {
        question: ["Waa kuma hogaamiyihii Nazi Germany?"],
        answer: [
             { text: "Roosevelt", correct: false },
            { text: "Adolf Hitler", correct: true },
            { text: "Stalin", correct: false },
           
            { text: "Churchill", correct: false }
        ]
    },
    {
        question: ["Waa tee dalalkii Axis Powers?"],
        answer: [
            { text: "Germany, Japan, Italy", correct: true },
            { text: "France, UK, USA", correct: false },
            { text: "Russia, USA, China", correct: false },
            { text: "Spain, Portugal, Germany", correct: false }
        ]
    },
    {
        question: ["Midkee lagu riday bambada nuclear ugu horreysay?"],
        answer: [
            
            { text: "Berlin", correct: false },
            { text: "Hiroshima", correct: true },
            { text: "London", correct: false },
            { text: "Tokyo", correct: false }
        ]
    },
    {
        question: ["Dalkee lagu qabtay shirkii Yalta?"],
        answer: [
            
            { text: "Germany", correct: false },
            { text: "USA", correct: false },
            { text: "Japan", correct: false },
            { text: "USSR", correct: true }
        ]
    },
    {
        question: ["Waa kuma Madaxweynaha Maraykanka intii uu socday WW2?"],
        answer: [
           
            { text: "Donald Trump", correct: false },
            { text: "George Bush", correct: false },
             { text: "Franklin D. Roosevelt", correct: true },
            { text: "Joe Biden", correct: false }
        ]
    },

    // 🕌 Su'aalo Diini ah
    {
        question: ["Quraanka muxuu ku soo degay?"],
        answer: [
            { text: "Jibriil", correct: true },
            { text: "Israfil", correct: false },
            { text: "Mika'il", correct: false },
            { text: "Nebi Maxamed", correct: false }
        ]
    },
    {
        question: ["Soomaaliyeed bisha barakeysan waa tee?"],
        answer: [
           
            { text: "Dhul-Xijjah", correct: false },
             { text: "Ramadaan", correct: true },
            { text: "Shacbaan", correct: false },
            { text: "Safar", correct: false }
        ]
    },
    {
        question: ["Salaadaha faralka ah waa imisa?"],
        answer: [
            { text: "5", correct: true },
            { text: "3", correct: false },
            { text: "6", correct: false },
            { text: "2", correct: false }
        ]
    },
    {
        question: ["Xajku wuxuu waajib ku yahay qofkee?"],
        answer: [
            { text: "Qof awoodi kara", correct: true },
            { text: "Qof kasta", correct: false },
            { text: "Carruurta", correct: false },
            { text: "Qofka tukada", correct: false }
        ]
    },
    {
        question: ["Waa kuma rasuulka ugu dambeeyay?"],
        answer: [
           
            { text: "Nebi Ciise", correct: false },
            { text: "Nebi Muuse", correct: false },
             { text: "Nebi Maxamed (SCW)", correct: true },
            { text: "Nebi Ibraahim", correct: false }
        ]
    },
    {
        question: ["Waa imisa tiirarka Islaamka?"],
        answer: [
            
            { text: "6", correct: false },
            { text: "3", correct: false },
            { text: "4", correct: false },
            { text: "5", correct: true }
        ]
    },
    {
        question: ["Kutubta samada ka soo dagtay waa imisa?"],
        answer: [
          
            { text: "5", correct: false },
            { text: "3", correct: false },
            { text: "4", correct: true },
            { text: "2", correct: false }
        ]
    },

    // 🇸🇴 Su’aalo ku saabsan Dowladda Soomaaliya
    {
        question: ["Waa tee caasimadda Soomaaliya?"],
        answer: [
            { text: "Muqdisho", correct: true },
            { text: "Hargeysa", correct: false },
            { text: "Kismaayo", correct: false },
            { text: "Baydhabo", correct: false }
        ]
    },
    {
        question: ["Soomaaliya xoriyadeeda waxay heshay goorma?"],
        answer: [
            { text: "1970", correct: false },
            { text: "1950", correct: false },
            { text: "1960", correct: true },

            { text: "1980", correct: false }
        ]
    },
    {
        question: ["Dastuurka cusub ee Soomaaliya waxaa la ansixiyay goorma?"],
        answer: [
            
            { text: "2004", correct: false },
            { text: "2000", correct: false },
            { text: "2012", correct: true },
            { text: "2020", correct: false }
        ]
    },
    {
        question: ["Waa maxay magaca baarlamaanka Soomaaliya?"],
        answer: [
            { text: "Baarlamaanka Federaalka", correct: true },
            { text: "Golaha shacabka", correct: false },
            { text: "Golaha wasiirada", correct: false },
            { text: "Wasaaradda siyaasadda", correct: false }
        ]
    },
    {
        question: ["Waa kuma Ra'iisul Wasaaraha Soomaaliya 2025?"],
        answer: [
            { text: "Hamza Abdi Barre", correct: true },
            { text: "Farmaajo", correct: false },
            { text: "Shariif Xasan", correct: false },
            { text: "Hassan Ali Kheyre", correct: false }
        ]
    },
    {
        question: ["Dalkee ayaa xuduud la leh Soomaaliya?"],
        answer: [
            
            { text: "Kenya", correct: false },
            { text: "Ethiopia", correct: true },
            { text: "Djibouti", correct: false },
            { text: "Uganda", correct: false }
        ]
    },
    {
        question: ["Waa tee afafka rasmiga ah ee Soomaaliya?"],
        answer: [
            
            { text: "Somali & English", correct: false },
            { text: "Somali & French", correct: false },
            { text: "Arabic & English", correct: false },
            { text: "Somali & Arabic", correct: true }
        ]
    },
    
    // 🗺️ Su'aalo Caasimado ah
    {
        question: ["Waa tee caasimada Kenya?"],
        answer: [
            
            { text: "Mombasa", correct: false },
            { text: "Eldoret", correct: false },
            { text: "Nairobi", correct: true },
            { text: "Kisumu", correct: false }
        ]
    },
    {
        question: ["Waa tee caasimadda Itoobiya?"],
        answer: [
           
            { text: "Mekelle", correct: false },
            { text: "Addis Ababa", correct: true },
            { text: "Dire Dawa", correct: false },
            { text: "Gondar", correct: false }
        ]
    },
    {
        question: ["Waa tee caasimada Koonfur Afrika?"],
        answer: [
            
            { text: "Pretoria", correct: false },
            { text: "Johannesburg", correct: false },
            { text: "Cape Town", correct: true },
            { text: "Durban", correct: false }
        ]
    },
    {
        question: ["Waa tee caasimada Nigeria?"],
        answer: [
           
            { text: "Lagos", correct: false },
            { text: "Kano", correct: false },
            { text: "Kaduna", correct: false },
            { text: "Abuja", correct: true }
        ]
    },
    {
        question: ["Waa tee caasimadda Masar?"],
        answer: [
            
            { text: "Alexandria", correct: false },
            { text: "Qaahira", correct: true },
            { text: "Luxor", correct: false },
            { text: "Aswan", correct: false }
        ]
    },
    {
        question: ["Waa tee caasimadda Senegal?"],
        answer: [
           
            { text: "Touba", correct: false },
             { text: "Dakar", correct: true },
            { text: "Thies", correct: false },
            { text: "Saint-Louis", correct: false }
        ]
    },
    {
        question: ["Waa tee caasimadda Canada?"],
        answer: [
            
            { text: "Toronto", correct: false },
            { text: "Vancouver", correct: false },
            { text: "Ottawa", correct: true },
            { text: "Montreal", correct: false }
        ]
    },
    {
        question: ["Waa tee caasimadda Brazil?"],
        answer: [
            
            { text: "Rio de Janeiro", correct: false },
            { text: "São Paulo", correct: false },
            { text: "Brasilia", correct: true },
            { text: "Salvador", correct: false }
        ]
    }
];



// const questionElement = document.querySelector('#question');
// const answerbtns = document.querySelector('#answer-btns');
// const nextbtn = document.querySelector('#next');

// let currentQuestionIndex = 0
// let score = 0

// let startQuiz= ()=>{
//     currentQuestionIndex=0
//     score=0
//     wrong=0

//    showQustion()
// }

// let wrong =0

// let showQustion =()=>{
//     resetState()
//     let currentQuestion = questions[currentQuestionIndex]
//     let questionNo = currentQuestionIndex+1
//     questionElement.innerHTML=`${questionNo} ${currentQuestion.question}`

//     currentQuestion.answer.map((ans,index)=>{
//         let button = document.createElement('button')
//         answerbtns.appendChild(button)
//         button.classList.add('btn')
//         button.innerHTML=`${index+1} ${ans.text}`

//         if(ans.correct){
//             button.dataset.correct = ans.correct
//         }

//         button.addEventListener('click',SelectBtn)

//     })

//      truckQuestions()

// }



// let resetState=()=>{
//     nextbtn.style.display='none'

//     while(answerbtns.firstChild){
//         answerbtns.removeChild(answerbtns.firstChild)
//     }
// }

// let  showNextQuestion = ()=>{
//     currentQuestionIndex ++
//     if(currentQuestionIndex<questions.length){
//         showQustion()
//     }else{
//         showScore()
//     }
    
// }
// let playagain =()=>{
//     let btnag = document.createElement('button')
//     btnag.innerHTML='Playagain'
//     answerbtns.appendChild(btnag)
//     nextbtn.replaceWith(btnag)
//     btnag.classList.add('btn')
//     btnag.addEventListener('click',()=>{
//         btnag.replaceWith(nextbtn)
//         startQuiz()
//     })
// }

// let  SelectBtn = (e)=>{
//     let selected = e.target
//     let isCorrect = selected.dataset.correct === "true"

//     if(isCorrect){
//         selected.classList.add('correct')
//         score++
        
//     }else{
//         selected.classList.add('inCorrect')
//         wrong++
//     }

//     Array.from(answerbtns.children).forEach(buton=>{
//         if(buton.dataset.correct==="true"){
//             buton.classList.add('correct')
//         }
//             buton.disabled=true;
//             nextbtn.style.display='block'
//     })
   
// }

// nextbtn.addEventListener('click',()=>{
//     if(currentQuestionIndex<questions.length){
//         showNextQuestion()
//     }
//     else{
//         startQuiz()
//     }
// })
// function truckQuestions (){
// let truckQuestion= document.createElement('p')
// let quizNo = score+wrong
// truckQuestion.classList.add('truck')
// truckQuestion.innerHTML=`${questions.length-quizNo} / ${questions.length}`
// answerbtns.appendChild(truckQuestion)
// }


// let showScore=()=>{
//     resetState()
//     questionElement.innerHTML=`wu dhamaday Qizkii ka koobnaa ${questions.length} su'alood`
//     answerbtns.innerHTML=`waxaad saxday ${score} su,aal waxaad khaladay ${wrong}`
//     nextbtn.innerHTML='Play_again'
//     nextbtn.style.display='block'
    
// }

// startQuiz()















let wrongVoice =new Audio('Wrong.wav')
let correctVoice =new Audio('Correct.wav')


const questionElement = document.querySelector('#question');
const answerbtns = document.querySelector('#answer-btns');
const nextbtn = document.querySelector('#next');



let currentQuestionIndex = 0
let score = 0
let wrong=0

let startQuiz = () =>{
    currentQuestionIndex = 0
    score=0
    wrong=0
    showQuestion()
}
let showQuestion=()=>{
    resetState()
    let currentQuestion = questions[currentQuestionIndex]
    let questionNo = currentQuestionIndex+1

    questionElement.innerHTML=`${questionNo +"➡️ "+currentQuestion.question}`

    currentQuestion.answer.map((ans)=>{
        let button = document.createElement('button')
        answerbtns.appendChild(button)
        button.classList.add('btn')
        button.innerHTML=` ${ans.text}`

        if(ans.correct){
            button.dataset.correct = ans.correct
        }
          button.addEventListener('click',
            selectBtn)
            nextbtn.innerHTML='Next'
    })


    

}

let selectBtn =(e)=>{
    let selected = e.target
    let isCorrect = selected.dataset.correct==='true'
    if(isCorrect){
        selected.classList.add('correct')
        score++
        correctVoice.play()
    }else{
        selected.classList.add('inCorrect')
        wrong++
        wrongVoice.play()

    }

    Array.from(answerbtns.children).forEach((thebtn)=>{
       
        if(thebtn.dataset.correct === "true"){
            thebtn.classList.add('correct')
        }
        thebtn.disabled=true
        
    })


    nextbtn.style.display='block'
}

let showNextQuestion= ()=>{
    currentQuestionIndex ++
    if(currentQuestionIndex<questions.length){
        showQuestion()
    }else{
        showScore()
    }



}

let pased = new Audio('passed.wav')
let failed = new Audio('failed.wav')

let showScore=()=>{
    resetState()
    nextbtn.style.display='block'
    nextbtn.innerHTML='Playagain'
    answerbtns.innerHTML=`waxad saxday ${score}🎊 waxaad khladay${wrong}👎🏽 `

    if(score>=15){
        pased.play()
        questionElement.innerHTML='waad baastey 🎊🎊💵'

    }else{
        failed.play()
        questionElement.innerHTML='waa hartay 👎🏽😪'


    }
}

nextbtn.addEventListener('click',()=>{
    if(currentQuestionIndex<questions.length){
        showNextQuestion()
    }else{
        startQuiz()
    }
})





let resetState = ()=>{
    nextbtn.style.display='none'
    while (answerbtns.firstChild) {
        answerbtns.removeChild(answerbtns.firstChild)
    }
}

startQuiz()