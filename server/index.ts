import { createDatabase } from './database.ts';
import { seedIfEmpty } from './seed-content.ts';
import { createApp } from './app.ts';
import { serverConfig } from './config.ts';

const db = createDatabase(serverConfig.database);

seedIfEmpty(db, serverConfig.content);

const app = createApp(db, {
  staticDirectory: serverConfig.staticDirectory,
  pageSize: serverConfig.pageSize,
  admin: serverConfig.admin,
  uploadsDirectory: serverConfig.uploadsDirectory,
});

const server = app.listen(serverConfig.port, serverConfig.host, () => {
  console.log(`Portfolio API: http://${serverConfig.host}:${serverConfig.port}`);
});

function shutdown() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);

process.on('SIGTERM', shutdown);
