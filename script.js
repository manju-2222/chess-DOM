const headerDiv = document.createElement('div');
headerDiv.textContent = "Chess Board";
headerDiv.className = "w-full h-auto p-3 shadow-md text-center text-xl font-bold";
body.append(headerDiv);

const container = document.createElement('div');
container.className = "w-full h-auto flex justify-center items-center";
body.append(container);

const boardDiv = document.createElement('div');
boardDiv.className = "grid grid-rows-8 grid-cols-8 border border-black";
container.appendChild(boardDiv);

const cells = [];
for (let i = 0; i < 8; i++) {
    cells[i] = [];
    for (let j = 0; j < 8; j++) {
        const indDiv = document.createElement('div');
        indDiv.textContent = "";

        cells[i][j] = indDiv;
        indDiv.addEventListener('click', () => {
            clearHighlights();
            indDiv.style.backgroundColor = "red";
            incrementHighlightBox(i, j);
            decrementHighlightBox(i,j);
            iincrementHightlightBox(i,j);
            jincrementHightlightBox(i,j);
        })
        if ((i + j) % 2 === 0) {
            indDiv.className = "bg-gray-200 w-[100px] h-[100px]";
        }
        else {
            indDiv.className = "bg-black w-[100px] h-[100px]";
        }
        boardDiv.append(indDiv);
    }
}

function clearHighlights(){
    for(let i=0;i<8;i++){
        for(let j=0;j<8;j++){
            cells[i][j].style.backgroundColor="";
        }
    }
}

function incrementHighlightBox(i, j) {
    let x = i + 1;
    let y = j + 1;

    while (x < 8 && y < 8) {
        cells[x][y].classList.add("bg-red");
        cells[x][y].style.backgroundColor = "red";
        x++;
        y++;
    }
}

function decrementHighlightBox(i,j){
    let x = i - 1;
    let y = j - 1;

    while (x >= 0 && y >= 0) {
        cells[x][y].classList.add("bg-red");
        cells[x][y].style.backgroundColor = "red";
        x--;
        y--;
    }
}

function iincrementHightlightBox(i,j){
    let x=i+1;
    let y=j-1;
    while(x<8 && y>=0){
        cells[x][y].style.backgroundColor = "red";
        x++;
        y--;
    }
}

function jincrementHightlightBox(i,j){
    let x=i-1;
    let y=j+1;
    while(x>=0 && y <8){
        cells[x][y].style.backgroundColor = "red";
        x--;
        y++;
    }
}

