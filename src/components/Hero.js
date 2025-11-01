const Hero = ({ text, subtitle, backdrop }) => {

  return (
    <div className="hero">
      <div className="hero-backdrop" style={{ backgroundImage: `url(${backdrop})` }}></div>
      <h1 className="hero-title">{text}</h1>
      <p className="hero-subtitle">{subtitle}</p>
    </div>
  )
}

export default Hero;
