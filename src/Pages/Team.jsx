import users from "../data/users.jsx"
export function Users()  {

    return (
        <>
            <h1>Users</h1>
            {
                users.map((user) =>(
                    <div key={user.id}>
                        <h2>{user.firstName}</h2>
                        <p>Age: {user.age}</p>
                    </div>
                ))
            }
        </>
    )
}