function Register() {

  return (
    <>
      <h1 id="register-title">Register</h1>
      <section id="register">
        <form className="register-form" aria-labelledby="register-title">
          <div className="form-group">
            <label className="form-label" htmlFor="name">
              Fullname
            </label>
            <div className="input">
              <input type="text" id="name" className="form-control" required />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="mail">
              E-mail
            </label>
            <div className="input">
              <input type="email" id="mail" className="form-control" required />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="phone">
              phone
            </label>
            <div className="input">
              <input
                type="number"
                id="phone"
                className="form-control"
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="branch">
              Branch
            </label>
            <div className="input">
              <select className="select" id="branch">
                <option value="ai-softwaredevelopment">
                  AI - Softwaredevelopment
                </option>
                <option value="fullstak">Fullstack Developer</option>
                <option value="typo3">Typo3 Developer</option>
              </select>
            </div>
          </div>
          <div className="actions">
            <div className="btn-toolbar" role="toolbar">
              <span className="btn-group next submit">
                <button className="btn btn-primary" type="submit">
                  Register
                </button>
              </span>
            </div>
          </div>
        </form>
      </section>
    </>
  );
}

export default Register;
