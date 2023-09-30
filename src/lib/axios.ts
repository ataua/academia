import axios from "axios";
import { env } from "process";

const api = axios.create( {
    baseURL: env.API_URL || ''
} );

export default api;
