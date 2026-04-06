const initialState = {
    users: [
        {
            id: "1", nom: "Allaoui", prenom: "Mohaemd", ville: "Rabat"
        },
        {
            id: "2", nom: "Benani", prenom: "Hind", ville: "Agadir"
        },
        {
            id: "3", nom: "hamada", prenom: "ali", ville: "Casablanca"
        }
    ]
};

const reducer = (state = initialState, action) => {
    switch (action.type) {
        case "Add_User":
            return {
                ...state,
                users: [...state.users, action.payload]
            };

        case "Update_User":
            return {
                ...state,
                users: state.users.map((user) =>
                    String(user.id) === String(action.payload.id)
                        ? { ...user, ...action.payload, id: user.id }
                        : user
                )
            };

        case "Delete_User":
            return {
                ...state,
                users: state.users.filter((user) => String(user.id) !== String(action.payload.id))
            };
        default:
            return state;
    }
};
export default reducer;