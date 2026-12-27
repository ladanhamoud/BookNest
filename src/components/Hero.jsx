const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="welcome">Welcome to BookNest</p>

        <h1>Discover Your Next Favorite Book</h1>

        <p className="description">
          Explore a world of knowledge, imagination, and endless possibilities.
        </p>

        <a href="#books" className="hero-btn">
          Explore Books
        </a>
      </div>

      <div className="hero-image">
        <img src="/hero-books.png" alt="A collection of books" />
      </div>
    </section>
  );
};

export default Hero;
