import { data } from "react-router-dom";
import api from "../assets/api/Axios";

export const loginServices = async (data) => {
    const response = await api.post('/auth/login', data);
    return response;
}