import dotenv from 'dotenv';
dotenv.config({
    override: true,
    quiet: true
})

export const config = {
    BOT_TOKEN: process.env.BOT_TOKEN || '',
    MONGO_URL: process.env.URL_DB || '',
}