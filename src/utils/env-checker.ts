import "dotenv/config";

const checkEnvVariables = () => {
    const requiredEnvVariables = {
        PORT: process.env.PORT,
        FRONTEND_URL: process.env.FRONTEND_URL,
        DATABASE_URL: process.env.DATABASE_URL,
        JWT_SECRET: process.env.JWT_SECRET,
    };

    const missingEnvVariables = Object.entries(requiredEnvVariables)
        .reduce((acc, [key, value]) => {
            if (!value) return [...acc, key];

            return acc;
        }, [] as string[]);

    if (!!missingEnvVariables.length) {
        throw new Error(`Missing required environment variables: ${missingEnvVariables.join(", ")}`);
        process.exit(1);
    }
};

checkEnvVariables();
