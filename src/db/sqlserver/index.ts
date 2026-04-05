import sql from 'mssql';

const sqlConfig = {
    user: process.env.SQL_USER || 'sa',
    password: process.env.SQL_PASSWORD || 'your_password',
    database: process.env.SQL_DATABASE || 'panchayati_ai_db',
    server: process.env.SQL_SERVER || 'localhost',
    pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 30000
    },
    options: {
        encrypt: true, // for azure
        trustServerCertificate: true // change to true for local dev / self-signed certs
    }
};

let poolPromise: Promise<sql.ConnectionPool>;

// Attempt to maintain a singleton pool
if (!(global as any).sqlPoolPromise) {
    (global as any).sqlPoolPromise = new sql.ConnectionPool(sqlConfig)
        .connect()
        .then(pool => {
            console.log('Connected to SQL Server successfully');
            return pool;
        })
        .catch(err => {
            console.error('Database Connection Failed! Bad Config: ', err);
            // throw err; // optional depending on error handling strategy
        });
}

poolPromise = (global as any).sqlPoolPromise;

export const executeQuery = async (query: string, params?: { name: string, type: any, value: any }[]) => {
    try {
        const pool = await poolPromise;
        const request = pool.request();
        if (params) {
            params.forEach(p => {
                request.input(p.name, p.type, p.value);
            });
        }
        const result = await request.query(query);
        return result;
    } catch (err) {
        console.error('SQL Execution Error: ', err);
        throw err;
    }
}
