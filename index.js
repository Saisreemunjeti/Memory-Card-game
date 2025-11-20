let startgamecontainer=document.querySelector(".startgame")
startgamecard=document.querySelectorAll(".startgame .card")
startgamebutton=document.querySelector(".startgame button")
playground=document.querySelector(".playground")
farepeat=document.querySelector(".fa-repeat")

let levels=2,columns=2,rows=2,matched=0,cardOne,cardTwo,isPreventclick=true;

startgamecard.forEach(ele => {
    ele.addEventListener("click",(e)=>{
        startgamecard.forEach(el=>{
            el.classList.remove("active")
        })
    e.target.parentElement.classList.add("active")
    levels=e.target.parentElement.getAttribute("level")
    columns=e.target.parentElement.getAttribute("column")
    rows=e.target.parentElement.getAttribute("row")
    console.log(levels, columns, rows)
    })
});
startgamebutton.addEventListener("click",(e)=>{
    startgamecontainer.style.display="none";
    playground.style.display="grid";
    playground.style.gridTemplateColumns=`repeat(${columns},100px)`
    playground.style.gridTemplateRows=`repeat(${rows},100px)`
    createCard()
});
function createCard(){
    const cardArr=[
        "house",
        "bomb",
        "poo",
        "gift",
        "egg",
        "dragon",
        "person-biking",
        "jet-fighter-up"
    ];
    shuffleArray(cardArr)
    shuffleCard([...cardArr.slice(0,levels),...cardArr.slice(0,levels)])
}

const shuffleArray=(array)=>{
    for(let i=array.length-1;i>0;i--){
        const j=Math.floor(Math.random() * (i+1))
        const temp=array[i]
        array[i]=array[j]
        array[j]=temp
    }
}

function shuffleCard(cards){
    playground.innerHTML=""
    shuffleArray(cards)
    for(let i=0;i<cards.length;i++){
        playground.innerHTML+=`
        <div class="card" onclick="flipcard(this)">
        <div class="front"></div>
        <div class="back"><i class="fa-solid fa-${cards[i]}"></i></div>
        </div>`
    }
    farepeat.style.display="block"
}
function flipcard(card){
    if(cardOne!=card && isPreventclick){
        card.classList.add("flip")
    
    if(!cardOne){
        cardOne=card
        return
    }
    cardTwo=card
    isPreventclick=false
    let cardOnevalue=cardOne.querySelector(".back").innerHTML,
        cardTwovalue=cardTwo.querySelector(".back").innerHTML
    matchcard(cardOnevalue,cardTwovalue)
    }
}

function matchcard(cardOnevalue,cardTwovalue){
    if(cardOnevalue==cardTwovalue){
        matched++
        if(matched==levels){
        setTimeout(()=>{
        alert("Congrtulation You Won..")
    },500)
        }
        cardOne.classList.add("match")
        cardTwo.classList.add("match")
        
        cardOne.removeAttribute("onclick")
        cardTwo.removeAttribute("onclick")

        cardOne="",cardTwo=""
        isPreventclick=true
        return
    }
    setTimeout(()=>{
        cardOne.classList.add("shake")
        cardTwo.classList.add("shake")
    },500)
    setTimeout(()=>{
        cardOne.classList.remove("shake", "flip")
        cardTwo.classList.remove("shake", "flip")
        cardOne="",cardTwo=""
        isPreventclick=true
    },1200)
}

farepeat.addEventListener("click",()=>{
    startgamecontainer.style.display="grid"
    playground.style.display="none"
    farepeat.style.display="none"
    matched=0,cardOne="",cardTwo="",isPreventclick=true
})