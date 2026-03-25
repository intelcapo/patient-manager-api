export default () => ({
  port: parseInt(process.env.PORT || '', 10) || 3000,
  firebase: {
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/gm, '\n'),
  },
  database: {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT?.toString() || '5433', 10) || 5433,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    name: process.env.DB_NAME,
  },
});
