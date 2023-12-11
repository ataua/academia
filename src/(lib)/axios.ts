import axios from "axios";
import { GetServerSidePropsContext, PreviewData } from "next";
import { ParsedUrlQuery } from "querystring";

const server = ( context: GetServerSidePropsContext<ParsedUrlQuery, PreviewData> ) => axios.create( {
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: context.req.headers,
    withCredentials: true,
} )

const client = axios.create( {
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    withCredentials: true,
} )

const api = {
    server,
    client
}

export default api
