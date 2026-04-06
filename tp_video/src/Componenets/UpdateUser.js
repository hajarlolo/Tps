import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateUserAction } from '../Config/actions';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';

function UpdateUser() {
    const { id } = useParams();
    const user = useSelector(data => data.users.find(u => String(u.id) === String(id)));
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            setName(user.name);
            setEmail(user.email);
        }
    }, [user]);

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(updateUserAction({ id, name, email }));
        navigate('/');
    };

    if (!user) {
        return <h2>User not found</h2>;
    }

    return (
        <form onSubmit={handleSubmit}>
            <label>Name</label>
            <input type='text' name='name' value={name} onChange={(e) => setName(e.target.value)} />
            <br />
            <label>Email</label>
            <input type='email' name='email' value={email} onChange={(e) => setEmail(e.target.value)} />
            <br />
            <button type='submit'>Update User</button>
        </form>
    );
}
export default UpdateUser