import React from 'react';
import { Link } from 'react-router-dom';
export default function Home(){
  return (<div style={{padding:20}}><h1>Freelance Job Platform</h1><p><Link to='/signup'>Sign up</Link> or <Link to='/signin'>Sign in</Link></p></div>);
}
