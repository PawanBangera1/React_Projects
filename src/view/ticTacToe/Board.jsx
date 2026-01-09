import React from 'react'
import Squre from './Squre.jsx';
import { useNavigate } from 'react-router-dom';

const Board = () => {
    const [board, setBoard] = React.useState(Array(9).fill(null));
    const [isXNext, setIsXNext] = React.useState(true);
    const navigate = useNavigate();

    const handleClick = (index) => {
        if (board[index] !== null) { return; }
        board[index] = isXNext ? 'X' : 'O';
        setBoard(board);
        setIsXNext(!isXNext);
    }

    const handleWinner = () => {
        const lines = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6],
        ];
        for (let i = 0; i < lines.length; i++) {
            const [a, b, c] = lines[i];
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return board[a];
            }
        }
        return false;
    }
    const winner = handleWinner();  

  return (
    <div className='justify-between items-center mx-auto mt-10 p-4 bg-white shadow-xl rounded-xl w-96'>
    <div className=''>
        <h2 className='text-center font-bold text-xl'>Board Component{winner ? ` - Winner: ${winner}` : ''}</h2>
    </div>
    <div className='flex justify-center items-center gap-2 mt-8'>
        <div className='space-y-2'>
            <Squre value={board[0]} onClick={() => {handleClick(0)}} disable={winner || board[0] !== null} />
            <Squre value={board[1]} onClick={() => {handleClick(1)}} disable={winner || board[1] !== null} />
            <Squre value={board[2]} onClick={() => {handleClick(2)}} disable={winner || board[2] !== null} />
        </div>
         <div className='space-y-2'>
            <Squre value={board[3]} onClick={() => {handleClick(3)}} disable={winner || board[3] !== null} />
            <Squre value={board[4]} onClick={() => {handleClick(4)}} disable={winner || board[4] !== null} />
            <Squre value={board[5]} onClick={() => {handleClick(5)}} disable={winner || board[5] !== null} />
        </div>
         <div className='space-y-2'>
            <Squre value={board[6]} onClick={() => {handleClick(6)}} disable={winner || board[6] !== null} />
            <Squre value={board[7]} onClick={() => {handleClick(7)}} disable={winner || board[7] !== null} />
            <Squre value={board[8]} onClick={() => {handleClick(8)}} disable={winner || board[8] !== null} />
        </div>
    </div> 
    <div className='flex justify-center items-center'>
        <button className='mt-4 p-2 bg-blue-500 text-white rounded' onClick={() => {setBoard(Array(9).fill(null)); setIsXNext(true);}}>Reset Board</button>   
        <button className='mt-4 ml-4 p-2 bg-green-500 text-white rounded' onClick={() => {navigate('/');}}>Logout</button>
        <button className='mt-4 ml-4 p-2 bg-yellow-500 text-white rounded' onClick={() => {navigate('/todolist');}}>Go to TodoList</button>
    </div>
    </div>
  )
}

export default Board