import { config } from "dotenv";
import path from "node:path";
config({quiet:true,path:path.join(__dirname,`../../.env.${process.env.NODE_ENV}`)})

const {PORT,NODE_ENV,DB_HOST,DB_USERNAME,DB_PASSWORD,DB_NAME,DB_PORT}=process.env

export const Config={
    PORT,NODE_ENV,DB_HOST,DB_USERNAME,DB_PASSWORD,DB_NAME,DB_PORT
}