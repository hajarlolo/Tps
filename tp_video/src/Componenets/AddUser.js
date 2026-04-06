import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addUserAction } from '../Config/actions';
import { useNavigate } from 'react-router-dom';

function AddUser() {
    const count = useSelector(data => data.users.length)
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(addUserAction({ id: count + 1, name: name, email: email }))
        navigate('/')
    }

    return (
        <form onSubmit={handleSubmit}>
            <label>Name</label>
            <input type='text' name='name' value={name} onChange={(e) => setName(e.target.value)} />
            <br />
            <label>Email</label>
            <input type='email' name='email' value={email} onChange={(e) => setEmail(e.target.value)} />
            <br />
            <button type='submit'>Add User</button>
        </form>
    )
}
export default AddUser