import React from 'react';
import './login.css';

const Page = () => {
  return (
    <div className='container'>
      <div className='loginForm'>
        <form className='formContent'>
          <div className='formGroup'>
            <label htmlFor='email'>Email</label>
            <input id='email' type='email' placeholder='Enter your email' />
          </div>

          <div className='formGroup'>
            <label htmlFor='password'>Mot de passe</label>
            <input id='password' type='password' placeholder='Enter your password' />
          </div>

          <button type='submit' className='submitButton'>Se connecter</button>
        </form>
      </div>
    </div>
  );
};

export default Page;
