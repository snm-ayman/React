function LandingPage() {
  return (
    <>
      <h1>Find Your Furry Friend!</h1>
      <p>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,
        sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.
        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At
      </p>
      <section aria-labelledby="about-us">
        <h2 id="about-us">About Us</h2>
        <p>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,
          sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At
        </p>
      </section>
      <section className="gallery">
        <div className="images--container">
          <figure className="figure">
            <img
              src="https://placedog.net/600/400"
              className="img"
              height=""
              width=""
              alt="Dog-image"
            />
          </figure>
          <figure className="figure">
            <img
              src="https://placedog.net/600/400"
              className="img"
              height=""
              width=""
              alt="Dog-image"
            />
          </figure>
          <figure className="figure">
            <img
              src="https://placedog.net/600/400"
              className="img"
              height=""
              width=""
              alt="Dog-image"
            />
          </figure>
          <figure className="figure">
            <img
              src="https://placedog.net/600/400"
              className="img"
              height=""
              width=""
              alt="Dog-image"
            />
          </figure>
        </div>
      </section>
      <section aria-label="Why Adopt From Us">
        <h2>Why Adopt From Us?</h2>
        <ul className="list--items">
          <li className="list--item">Comprehensive Veterinary Checks</li>
          <li className="list--item">Behavioral Training for All Dogs</li>
          <li className="list--item"> ..... </li>
        </ul>
      </section>
    </>
  );
}

export default LandingPage;
