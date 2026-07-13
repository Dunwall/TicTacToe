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
    const board = gameBoard;
    const win = [
        // Horizontal
        [1,2,3],
        [4,5,6],
        [7,8,9],
        // Vertical
        [1,4,7],
        [2,5,8],
        [3,6,9],
        // Diagonals
        [1,5,9],
        [2,5,8],
        [3,5,7],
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

    const printNewBoard = () => {
        board.printBoard();
        console.log(`${getActivePlayer().name}'s turn...`);
    }

    const playRound = (column) => {
        board.addMarker(column,getActivePlayer().marker);
        switchPlayer();
        printNewBoard();
    }

    return{
        playRound,
    }   
})();

const game = gameController;