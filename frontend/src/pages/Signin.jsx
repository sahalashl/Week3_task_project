import React, {useState} from 'react';
import axios from 'axios';
export default function Signin(){
  const [email,setEmail]=useState(''), [password,setPassword]=useState('');
  const submit = async e => {
    e.preventDefault();
    try{
      const res = await axios.post(import.meta.env.VITE_API_URL + '/api/auth/signin', { email, password });
      localStorage.setItem('token', res.data.token);
      alert('Signed in');
    }catch(err){ alert(err.response?.data?.message || err.message); }
  };
  return (<div style={{padding:20}}>
    <h2>Sign in</h2>
    <form onSubmit={submit}>
      <input placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} /><br/>
      <input placeholder='Password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /><br/>
      <button>Sign in</button>
    </form>
  </div>);
}
