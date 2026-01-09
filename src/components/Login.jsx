import React from 'react'
import axios from 'axios'
import axiosClient from '../axios/axioxClint';
import * as endpoint from '/src/axios/endpoint.config.js';
import userStore from '../store/userStore';

const Login = () => {
    const [email, setEmail] = React.useState('superadmin@gmail.com')
    const [password, setPassword] = React.useState('1234')
    const setUser = userStore((state) => state.setUser);
        const handleSubmit = async (e) => {
        e.preventDefault();
                    try {
                        const response = await axiosClient.post(endpoint.login, {
                email,
                password
            });
            const respData = response.data;
            const token = respData?.token;
            const userData = respData?.user;
            setUser(userData);
            console.log('User data set in store:', userData);
            if (token) {
              localStorage.setItem('token', token);
            }
        } catch (error) {
            console.error('Login failed:', error);
        } };
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
                className="w-full px-3 py-2 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2" htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
                className="w-full px-3 py-2 border rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition duration-200"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login