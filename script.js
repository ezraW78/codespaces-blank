let textBox = document.querySelector('.textBox');
let charName = document.getElementById("charName");
let speech = document.getElementById("speech");
let arloFront = document.querySelector('.arloFront');
let mariFront = document.querySelector('.mariFront');
let yes1 = document.querySelector('.yes');
let no1 = document.querySelector('.no');

// Get actual starting position
let mPX = mariFront.offsetLeft;
let mPY = mariFront.offsetTop;
let cPositionX = arloFront.offsetLeft;
let cPositionY = arloFront.offsetTop;
let pW = arloFront.offsetWidth;
let pH = arloFront.offsetHeight;
// Display dialogue box
no1.style.display = "none";
yes1.style.display = "none";

textBox.style.display = "block";
charName.style.display = "block";
speech.style.display = "block";

charName.innerHTML = "Arlo";
speech.innerHTML = "talk talk talk";

// Dialogue click event

yes1.addEventListener('click', function () {
    charName.innerHTML = "Arlo";
    speech.innerHTML = "Are you lost or something? You've just been standing here.";
    no1.style.display = "none";
yes1.style.display = "none";
});

no1.addEventListener('click', function () {
    charName.innerHTML = "Arlo";
    speech.innerHTML = "*ignore*";
    no1.style.display = "none";
yes1.style.display = "none";
});
// Movement controls

document.addEventListener('keydown', function(event) {
    let key = event.key.toLowerCase();

    if (key === 'w') {
        if(cPositionY>=190){
        cPositionY -= 10;
        pW -= 10;
        pH -= 10;
        }else{
            cPositionY=191;
            pW += 10;
        pH += 10;
        }
    } else if (key === 's') {
        if(cPositionY>=190){
        cPositionY += 10;
        pW += 10;
        pH += 10;
        }else{
            cPositionY=191;
            pW -= 10;
        pH -= 10;
        }
    } else if (key === 'a') {
        cPositionX -= 10;
    } else if (key === 'd') {
        cPositionX += 10;
    } else {
        return;
    }

    if(cPositionY<=mPY+40&&cPositionY>=mPY-40&&cPositionX>=mPX-40&&cPositionX<=mPX+40){
    charName.innerHTML = "Arlo";
    speech.innerHTML = "Should we talk to Mari?";
no1.style.display = "block";
yes1.style.display = "block";
    }else{
        charName.innerHTML = "Arlo";
        no1.style.display = "none";
yes1.style.display = "none";
    speech.innerHTML = "talk talk talk talk";
    }




    // Keep Arlo inside the screen
    cPositionX = Math.max(0, Math.min(window.innerWidth - arloFront.offsetWidth, cPositionX));

    cPositionY = Math.max(0, Math.min(window.innerHeight - arloFront.offsetHeight, cPositionY));

    arloFront.style.left = cPositionX + "px";
    arloFront.style.top = cPositionY + "px";
    arloFront.style.width = pW + "px";
    arloFront.style.height = pH + "px"; 


});
   