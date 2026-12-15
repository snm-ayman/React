import {useParams} from "react-router";

function CourseDetails() {
    const {id} = useParams();
    return (
        <>
            <h1> this Course has ID {id}</h1>
        </>

    )
}
export default CourseDetails