import React, {useState} from 'react';
import axios from 'axios';
export default function Signup(){
  const [name,setName]=useState(''), [email,setEmail]=useState(''), [password,setPassword]=useState(''), [role,setRole]=useState('user');
  const submit = async e => {
    e.preventDefault();
    try{
      const res = await axios.post(import.meta.env.VITE_API_URL + '/api/auth/signup', { name, email, password, role });
      localStorage.setItem('token', res.data.token);
      alert('Signed up');
    }catch(err){ alert(err.response?.data?.message || err.message); }
  };
  return (<div style={{padding:20}}><h2>Sign up</h2>
    <form onSubmit={submit}>
      <input placeholder='Name' value={name} onChange={e=>setName(e.target.value)} /><br/>
      <input placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} /><br/>
      <input placeholder='Password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /><br/>
      <select value={role} onChange={e=>setRole(e.target.value)}><option value='user'>User</option><option value='seller'>Seller</option></select><br/>
      <button>Sign up</button>
    </form></div>);
}
