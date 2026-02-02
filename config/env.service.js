import dotenv from 'dotenv';
dotenv.config({path: './config/.env'});

let env = {
    PORT: process.env.PORT,
    MONGO_URI: process.env.MONGO_URI,
}
export default env;