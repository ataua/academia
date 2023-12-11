import axios from "axios";
import { GetServerSidePropsContext, PreviewData } from "next";
import { ParsedUrlQuery } from "querystring";

const ssaxios = ( context: GetServerSidePropsContext<ParsedUrlQuery, PreviewData> ) => axios.create( {
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: context.req.headers,
    withCredentials: true,
} )

const api = {
    server: ssaxios,
    client: axios.create( {
        baseURL: process.env.NEXT_PUBLIC_API_URL,
        withCredentials: true,
    } )
}

export default api
