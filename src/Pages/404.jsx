import {Link} from "react-router";

function PageNotFound() {
    return (
        <>
            <h1> Page not found - 404</h1>
            <Link to="/">Home</Link>
        </>
    )
}
export default PageNotFound;