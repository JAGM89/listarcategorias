import { useState, useEffect } from "react";
import axios from "axios";


const useCategoria = () => {
    const [users, setUsers] = useState([]);
    const [userToEdit, setUserToEdit] = useState(null);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        
    });
    const API_URL = 'https://api.escuelajs.co/api/v1/categories';

   const fetchUsers = async () => {
        setLoading(true);
        try {
            const response = await axios.get(API_URL);
            setUsers(response.data);
        } catch (err) {
            errorAlert('No se puedieron cargar las categorias. Por favor, intente de nuevo más tarde.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchUsers();
    }, []);


    return {
        users,
        userToEdit,
        setUserToEdit,
        loading,
        formData,
        setFormData,
 
    }
}

export default useCategoria;