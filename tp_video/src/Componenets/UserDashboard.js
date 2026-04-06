import React, { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addUserAction, deleteUserAction, updateUserAction } from '../Config/actions';
import { selectUsers } from '../Config/selectors';

const cityOptions = ['Casablanca', 'Rabat', 'Agadir'];

const emptyForm = {
    id: '',
    nom: '',
    prenom: '',
    ville: cityOptions[0]
};

function UserDashboard() {
    const users = useSelector(selectUsers);
    const dispatch = useDispatch();
    const [formValues, setFormValues] = useState(emptyForm);
    const [selectedVille, setSelectedVille] = useState('');
    const [appliedVille, setAppliedVille] = useState('');

    const isEditing = Boolean(formValues.id);

    const nextId = useMemo(() => {
        return users.reduce((maxId, user) => Math.max(maxId, Number(user.id) || 0), 0) + 1;
    }, [users]);

    const displayedUsers = appliedVille
        ? users.filter((user) => user.ville === appliedVille)
        : users;

    const updateField = (field, value) => {
        setFormValues((current) => ({
            ...current,
            [field]: value
        }));
    };

    const resetForm = () => {
        setFormValues(emptyForm);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const payload = {
            id: isEditing ? formValues.id : String(nextId),
            nom: formValues.nom.trim(),
            prenom: formValues.prenom.trim(),
            ville: formValues.ville
        };

        if (isEditing) {
            dispatch(updateUserAction(payload));
        } else {
            dispatch(addUserAction(payload));
        }

        resetForm();
    };

    const handleEdit = (user) => {
        setFormValues({
            id: String(user.id),
            nom: user.nom,
            prenom: user.prenom,
            ville: user.ville
        });
    };

    const handleDelete = (id) => {
        dispatch(deleteUserAction({ id }));

        if (String(formValues.id) === String(id)) {
            resetForm();
        }
    };

    const handleFilter = () => {
        setAppliedVille(selectedVille);
    };

    const handleClearFilter = () => {
        setSelectedVille('');
        setAppliedVille('');
    };

    return (
        <main className="dashboard">
            <section className="dashboard-card hero-card">
                <p className="eyebrow">CRUD React-Redux Example 2</p>
                <h1>Gestion des utilisateurs</h1>
                <p className="subtitle">Formulaire, filtrage par ville et tableau CRUD sur une seule page.</p>
            </section>

            <section className="dashboard-card form-card">
                <div className="section-head">
                    <h2>{isEditing ? 'Modifier un utilisateur' : 'Ajouter un utilisateur'}</h2>
                    {isEditing ? (
                        <button type="button" className="btn btn-secondary" onClick={resetForm}>
                            Clear
                        </button>
                    ) : null}
                </div>

                <form className="user-form" onSubmit={handleSubmit}>
                    <label>
                        Nom
                        <input
                            type="text"
                            value={formValues.nom}
                            onChange={(event) => updateField('nom', event.target.value)}
                            required
                        />
                    </label>

                    <label>
                        Prénom
                        <input
                            type="text"
                            value={formValues.prenom}
                            onChange={(event) => updateField('prenom', event.target.value)}
                            required
                        />
                    </label>

                    <label>
                        Ville
                        <select
                            value={formValues.ville}
                            onChange={(event) => updateField('ville', event.target.value)}
                        >
                            {cityOptions.map((city) => (
                                <option key={city} value={city}>
                                    {city}
                                </option>
                            ))}
                        </select>
                    </label>

                    <div className="form-actions">
                        <button type="submit" className="btn btn-primary">
                            {isEditing ? 'Modifier' : 'Ajouter'}
                        </button>
                    </div>
                </form>
            </section>

            <section className="dashboard-card filter-card">
                <div className="section-head">
                    <h2>Filtrer par ville</h2>
                </div>

                <div className="filter-bar">
                    <select value={selectedVille} onChange={(event) => setSelectedVille(event.target.value)}>
                        <option value="">Toutes les villes</option>
                        {cityOptions.map((city) => (
                            <option key={city} value={city}>
                                {city}
                            </option>
                        ))}
                    </select>

                    <button type="button" className="btn btn-primary" onClick={handleFilter}>
                        Filtrer
                    </button>

                    <button type="button" className="btn btn-secondary" onClick={handleClearFilter}>
                        Clear
                    </button>
                </div>
            </section>

            <section className="dashboard-card table-card">
                <div className="section-head">
                    <h2>Liste des utilisateurs</h2>
                    <span className="result-count">{displayedUsers.length} utilisateur(s)</span>
                </div>

                <div className="table-wrap">
                    <table className="user-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nom</th>
                                <th>Prénom</th>
                                <th>Ville</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {displayedUsers.length > 0 ? (
                                displayedUsers.map((user) => (
                                    <tr key={user.id}>
                                        <td>{user.id}</td>
                                        <td>{user.nom}</td>
                                        <td>{user.prenom}</td>
                                        <td>{user.ville}</td>
                                        <td>
                                            <div className="table-actions">
                                                <button
                                                    type="button"
                                                    className="btn btn-warning"
                                                    onClick={() => handleEdit(user)}
                                                >
                                                    Modifier
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-danger"
                                                    onClick={() => handleDelete(user.id)}
                                                >
                                                    Supprimer
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="empty-state">
                                        Aucun utilisateur ne correspond à ce filtre.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    );
}

export default UserDashboard;