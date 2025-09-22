import useUser from "../hooks/useCategory";

import UserList from "./CategoriaList";

const GestorCategorias = () => {
    const {
        users,
        loading,
        handleDelete,
        handleEdit
    } = useUser();

    return (
        <div className="container mx-auto maw-w-7xl">
            

            <UserList 
                users={users}
                handleEdit={handleEdit}
                handleDelete={handleDelete}
                loading={loading}
            />
        </div>
    );
}

export default GestorCategorias;