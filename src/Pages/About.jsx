function About() {
    return (
            <>
                <h1 className="text-3xl font-bold  text-blue-600">About us</h1>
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
                <div className="image__container">
                    <figure className="figure one">
                        <img
                            src="https://placedog.net/600/400"
                            className="img"
                            height=""
                            width=""
                            alt="Dog-image"
                        />
                    </figure>
                    <figure className="figure two">
                        <img
                            src="https://placedog.net/600/400"
                            className="img"
                            height=""
                            width=""
                            alt="Dog-image"
                        />
                    </figure>
                    <figure className="figure three">
                        <img
                            src="https://placedog.net/600/400"
                            className="img"
                            height=""
                            width=""
                            alt="Dog-image"
                        />
                    </figure>
                    <figure className="figure four">
                        <img
                            src="https://placedog.net/600/400"
                            className="img"
                            height=""
                            width=""
                            alt="Dog-image"
                        />
                    </figure>
                </div>
            </>
        )
}

export default About;