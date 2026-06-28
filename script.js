const grid2 = document.getElementById("grid2");
const letter1 = document.getElementById("letter1");

const leftTap = document.getElementById("leftTap");
const rightTap = document.getElementById("rightTap");

let stage = 0;

// NEXT
rightTap.addEventListener("click", () => {

    if(stage === 0){

        // Show red cover
        grid2.style.left = "0";
        stage = 1;

    }

    else if(stage === 1){

        // Show letter
        letter1.style.left = "0";
        stage = 2;

    }

});

// BACK
leftTap.addEventListener("click", () => {

    if(stage === 2){

        // Hide letter
        letter1.style.left = "-100%";
        stage = 1;

    }

    else if(stage === 1){

        // Hide red cover
        grid2.style.left = "-100%";
        stage = 0;

    }

});