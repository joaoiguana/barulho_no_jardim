import React from 'react';
import '../styles/landing.css';

function Landing() {
  console.log('am I here?')
  return (
    <div className="landing-container">
      <div className="album-content">
        <img
          src="https://res.cloudinary.com/doa9kh79y/image/upload/v1770735868/bnjdi/000051_kporfl.jpg"
          alt="Barulho No Jardim de Inverno Album Cover"
          className="album-cover"
        />
        <h1 className="album-title">Barulho No Jardim de Inverno!</h1>
      </div>
    </div>
  );
}

export default Landing;
