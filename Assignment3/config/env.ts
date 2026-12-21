import dotenv from 'dotenv';

import path from 'node:path';


// Supported environments
const supportedEnvironments = [
    'dev',
    'sit',
    'uat'
] as const;

type Environment =
    typeof supportedEnvironments[number];


// Read environment from command
const selectedEnvironment = (process.env.TEST_ENV || 'dev').toLowerCase();


// Validate environment
if (
    !supportedEnvironments.includes(
        selectedEnvironment as Environment
    )
) {
    throw new Error(
        `Invalid environment: ${selectedEnvironment}`
    );
}


// Find environment file
const envPath = path.resolve(
    process.cwd(),
    `.env.${selectedEnvironment}`
);


// Load selected .env file
const result = dotenv.config({
    path: envPath
});

if (result.error) {
    throw new Error(
        `Unable to load environment file: ${envPath}`
    );
}


// Validate required configuration
function requiredEnv(key: string): string {

    const value = process.env[key];

    if (!value) {
        throw new Error(
            `Missing required environment variable: ${key}`
        );
    }

    return value;

}


// Export configuration
export const env = {

    name: selectedEnvironment as Environment,

    baseURL: requiredEnv('BASE_URL'),

    apiURL: requiredEnv('API_URL'),

    username: process.env.USERNAME,

    password: process.env.PASSWORD

};