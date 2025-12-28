const dotenv = require('dotenv');
const path = require('path');
const Joi = require('joi');

// 1. Load the .env file
dotenv.config({ path: path.join(__dirname, '../../.env') });

// 2. Define the validation schema
const envVarsSchema = Joi.object()
    .keys({
        NODE_ENV: Joi.string().valid('production', 'development', 'test').required(),
        PORT: Joi.number().default(3000),

        // Validate DB Type
        DB_TYPE: Joi.string().valid('sql', 'nosql').required().description('Type of database connection'),

        // NoSQL Rules: Required only if DB_TYPE is nosql
        MONGODB_URL: Joi.string().when('DB_TYPE', {
            is: 'nosql',
            then: Joi.required(),
            otherwise: Joi.optional().allow(''),
        }).description('Mongo DB url'),

        // SQL Rules: Required only if DB_TYPE is sql
        SQL_HOST: Joi.string().when('DB_TYPE', {
            is: 'sql',
            then: Joi.required(),
            otherwise: Joi.optional().allow(''),
        }),
        SQL_USER: Joi.string().when('DB_TYPE', {
            is: 'sql',
            then: Joi.required(),
            otherwise: Joi.optional().allow(''),
        }),
        SQL_PASSWORD: Joi.string().when('DB_TYPE', {
            is: 'sql',
            then: Joi.required(),
            otherwise: Joi.optional().allow(''),
        }),
        SQL_DB_NAME: Joi.string().when('DB_TYPE', {
            is: 'sql',
            then: Joi.required(),
            otherwise: Joi.optional().allow(''),
        }),
        SQL_DIALECT: Joi.string().valid('mysql', 'postgres', 'mariadb').when('DB_TYPE', {
            is: 'sql',
            then: Joi.required(),
            otherwise: Joi.optional().allow(''),
        }),
    })
    .unknown(); // Allow other variables in .env that we haven't explicitly defined

// 3. Validate the environment
const { value: envVars, error } = envVarsSchema.prefs({ errors: { label: 'key' } }).validate(process.env);

if (error) {
    throw new Error(`Config validation error: ${error.message}`);
}

// 4. Export the clean config object
module.exports = {
    env: envVars.NODE_ENV,
    port: envVars.PORT,
    db: {
        type: envVars.DB_TYPE, // 'sql' or 'nosql'
        mongoose: {
            url: envVars.MONGODB_URL + (envVars.NODE_ENV === 'test' ? '-test' : ''),
            options: {
                // Mongoose options can go here if needed in newer versions
            },
        },
        sequelize: {
            host: envVars.SQL_HOST,
            port: envVars.SQL_PORT,
            user: envVars.SQL_USER,
            password: envVars.SQL_PASSWORD,
            name: envVars.SQL_DB_NAME,
            dialect: envVars.SQL_DIALECT,
        }
    },
};