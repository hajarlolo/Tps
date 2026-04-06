import { useSelector ,useDispatch} from 'react-redux';
import { Link } from 'react-router-dom';
import { deleteUserAction } from '../Config/actions'; 

function ListUser() {
    const users = useSelector(data => data.users)
    const dispatch = useDispatch()
    const handleDelete = (id) => {
        dispatch(deleteUserAction({ id }))
    }

    return (
        <div className='user-list'>
            <p>
                <Link to='/add-user'>
                    <button className='btn btn-primary'>Add User</button>
                </Link>
            </p>
            <table className='user-table'>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user, index) => (
                        <tr key={index}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>
                                <Link to={`/update-user/${user.id}`}>
                                    <button className='btn btn-edit'>Edit</button>
                                </Link>
                                <button className='btn btn-delete' onClick={() => handleDelete(user.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default ListUser