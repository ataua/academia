import axios from "axios";
import { join } from "path";
import { env } from "process";

export const api = axios.create( {
    baseURL: join( env.NEXTAUTH_URL || '', '/api/v1' )
} );
