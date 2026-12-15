function Contact() {
  return (
    <>
      <h1 id="contact-title">Contact Form</h1>
      <section aria-describedby="contact-title">
        <form className="contact--form" id="form">
          <div className="form-group">
            <label className="form-label" htmlFor="name">
              Name
            </label>
            <div className="input">
              <input type="text" id="name" className="form-control" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="mail">
              E-mail
            </label>
            <div className="input">
              <input type="text" id="mail" className="form-control" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="phone">
              phone
            </label>
            <div className="input">
              <input type="text" id="phone" className="form-control" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="message">
              message
            </label>
            <div className="input">
              <textarea id="message" className="form-control"></textarea>
            </div>
          </div>
          <div className="actions">
            <div className="btn-toolbar" role="toolbar">
              <span className="btn-group next submit">
                <button className="btn btn-primary" type="submit">
                  Senden
                </button>
              </span>
            </div>
          </div>
        </form>
      </section>
    </>
  );
}

export default Contact;
