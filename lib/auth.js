  import fs from 'fs';
  import path from 'path';

  const dataPath = path.join(process.cwd(), 'data', 'users.json');

  export function findUserByCpfAndBirth(cpf, birth) {
    try {
      const raw = fs.readFileSync(dataPath, 'utf-8');
      const users = JSON.parse(raw);
      return users.find(u => u.cpf === cpf && u.birth === birth);
    } catch (e) {
      return null;
    }
  }
