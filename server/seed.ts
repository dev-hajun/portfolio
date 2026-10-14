import { createDatabase } from './database.ts';
import { readSeed, seedDatabase } from './seed-content.ts';
import { serverConfig } from './config.ts';

const db = createDatabase(serverConfig.database);

try {
  seedDatabase(db, readSeed(serverConfig.content));
  console.log('SQLite 콘텐츠를 업데이트했습니다.');
} finally {
  db.close();
}
