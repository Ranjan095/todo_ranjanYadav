// api.js

function delay(ms) {
    return new Promise(res => setTimeout(res, ms));
}

export const api = {
    async fetch(endpoint, options = {}) {
        await delay(400);

        switch (endpoint) {
            case "/todos":
                return [
                    { id: 1, title: "Hello", completed: false },
                    { id: 2, title: "Ranjan", completed: true }
                ];

            case "/add-todo":
                return {
                    success: true,
                    todo: JSON.parse(options.body)
                };
            case "TOGGLE_TODO":
                return {
                    ...state,
                    todos: state.todos.map((todo) =>
                        todo.id === payload ? { ...todo, completed: !todo.completed } : todo
                    ),
                };


            case "/delete-todo":
                return {
                    success: true,
                    id: JSON.parse(options.body).id
                };

            default:
                throw new Error("Unknown endpoint: " + endpoint);
        }
    }
};
