import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import Login from './components/Login'
import DashBoard from './components/DashBoard'
import Todo from './components/Todo'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom';
import Board from './view/ticTacToe/Board.jsx';
import Login from './view/Login/Login.jsx';
import TodoList from './view/todo/TodoList.jsx';

function App() {

  return (
    <div className="App"> 
    <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<DashBoard />} />
        <Route path="/todo" element={<Todo />} />
        <Route path="/tictactoe" element={<Board />} />
        <Route path="/todolist" element={<TodoList />} />
      </Routes> 
    </div>
  )
}

export default App
