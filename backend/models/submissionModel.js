import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import path from 'node:path';

export function createSubmissionModel(dataDir) {
  const pendingWrites = new Map();

  function save(collection, values) {
    const previous = pendingWrites.get(collection) ?? Promise.resolve();
    const write = async () => {
      await mkdir(dataDir, { recursive: true });
      const file = path.join(dataDir, `${collection}.json`);
      let records;
      try {
        records = JSON.parse(await readFile(file, 'utf8'));
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
        records = [];
      }
      if (!Array.isArray(records)) throw new Error(`Invalid data in ${collection}.json`);
      const record = { id: randomUUID(), ...values, createdAt: new Date().toISOString() };
      records.push(record);
      const temporaryFile = `${file}.${randomUUID()}.tmp`;
      await writeFile(temporaryFile, `${JSON.stringify(records, null, 2)}\n`, 'utf8');
      await rename(temporaryFile, file);
      return record;
    };
    const next = previous.then(write, write);
    pendingWrites.set(collection, next);
    return next;
  }

  return { save };
}
