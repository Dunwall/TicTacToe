const gameBoard = (()=>{
    const board = ['','','','','','','','',''];

    const getBoard = () => board;

    const addMarker = (column,player) => {
        if(board[column]===''){
            board[column] = player; 
        }
        else return;
    }

    const printBoard = () =>{
        console.log(board);
        for(let i in board){
            console.log(board[i]);
        }
    }

    return{
        getBoard,
        addMarker,
        printBoard,
    }
})();

const gameController = ((playerOneName = 'Player One',playerTwoName='Player Two') =>{
    const getBoard = gameBoard.getBoard();
    const board = gameBoard;
    const winCondition = [
        // Horizontal
        [0,1,2],
        [3,4,5],
        [6,7,8],
        // Vertical
        [0,3,6],
        [1,4,7],
        [2,5,8],
        // Diagonals
        [0,4,8],
        [2,4,6],
    ];

    const players = [
        {
            name:playerOneName,
            marker:'X',
        },
        {
            name:playerTwoName,
            marker:'O',
        }
    ];

    let activePlayer = players[0];

    const switchPlayer = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    };
    
    const getActivePlayer = () => activePlayer;

    // PRINT BOARD AFTER A PLAYER IS DONE 
    const printNewBoard = () => {
        board.printBoard();
        console.log(`${getActivePlayer().name}'s turn...`);
    }

    // LOGIC TO LET PERSON PLAY ON CONSOLE
    const playRound = (column) => {
        board.addMarker(column,getActivePlayer().marker);
        // WIN LOGIC
        for(let i=0;i<winCondition.length;i++){
            const condition = winCondition[i];
            const cellA = getBoard[condition[0]];
            const cellB = getBoard[condition[1]];
            const cellC = getBoard[condition[2]];
            if(cellA === '' && cellB === '' && cellC === ''){
                continue;
            }
            else if(cellA===cellB && cellB===cellC && cellC===cellA){
                console.log(`${getActivePlayer().name} wins`);
                break;
            }
        }

        switchPlayer();
        printNewBoard();
    }

    return{
        playRound,
    }   
})();

const game = gameController;