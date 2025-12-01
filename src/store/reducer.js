const initialState = {
    todos: []
};

export const todoReducer = (state = initialState, { type, payload }) => {
    switch (type) {
        case "GET_TODOS":
            return {
                ...state,
                todos: payload
            };
        case "ADD_TODO":
            return {
                ...state,
                todos: [...state.todos, payload]
            };

        case "DELETE_TODO":
            return {
                ...state,
                todos: state.todos.filter((todo) => todo.id !== payload)
            };


        case "TOGGLE_TODO":
            return {
                ...state,
                todos: state.todos.map(todo =>
                    todo.id === payload ? { ...todo, completed: !todo.completed } : todo
                )
            };

        default:
            return state;
    }
};
