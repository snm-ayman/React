function About() {
    return (
            <>
                <h1> About us </h1>
                <div className="window">
                    <div className="border"><span>Kernel Panic</span></div>
                    <div className="window__content">
                        <div className="window__info">
                            <img src="https://i.postimg.cc/wTQJ3hgb/error.png" width="20" height="20" alt=""/>
                            <p> Please Shut down your computer, and go for a walk.</p>
                        </div>
                        <div className="window__action">
                            <button className="btn btn-secondary">Cancel</button>
                        </div>
                    </div>
                </div>
            </>
        )
}

export default About;