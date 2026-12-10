import { readFileSync, openSync, writeFileSync, fsyncSync, closeSync, linkSync, unlinkSync, statSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { dirname, join, basename } from 'node:path';
import { TextDecoder } from 'node:util';
import { passport } from './passport.mjs';

function read(path) {
  // Do not echo user data from malformed JSON or invalid UTF-8 errors.
  try {
    const raw = readFileSync(path);
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(raw));
  } catch {
    throw new Error('Fichier illisible ou JSON UTF-8 invalide');
  }
}

function write(path, value) {
  const json = passport.serialize(value);
  const temp = join(dirname(path), '.cinemind-' + randomUUID() + '.tmp');
  let fd, owned = false, published = false, identity;
  try {
    fd = openSync(temp, 'wx', 0o600);
    owned = true;
    writeFileSync(fd, json, 'utf8');
    fsyncSync(fd);
    closeSync(fd);
    fd = undefined;
    const reread = read(temp);
    passport.validate(reread);
    if (passport.serialize(reread) !== json) throw new Error('Relecture différente');
    identity = statSync(temp);
    // An exclusive hard link publishes a complete, verified file without replacing an existing path.
    // If the filesystem does not support hard links, fail closed rather than overwriting.
    linkSync(temp, path);
    published = true;
    const final = read(path);
    passport.validate(final);
    if (passport.serialize(final) !== json) throw new Error('Relecture finale différente');
  } catch (error) {
    if (published) {
      try {
        const current = statSync(path);
        if (current.dev === identity.dev && current.ino === identity.ino) unlinkSync(path);
      } catch { /* Do not report success if cleanup fails. */ }
    }
    throw new Error(error.code === 'EEXIST' ? 'Destination existante : aucun écrasement' : 'Export impossible ou relecture non conforme');
  } finally {
    if (fd !== undefined) closeSync(fd);
    if (owned) unlinkSync(temp);
  }
  console.log('Passeport vérifié et créé : ' + basename(path));
}

const usage = 'Usage : create sortie.json | validate fichier.json | update ancien.json changement.json sortie.json | import fichier.json [dernier-connu.json] | migrate ancien.json sortie.json [dernier-connu.json]';
try {
  const [cmd, ...args] = process.argv.slice(2);
  const now = () => new Date().toISOString();
  if (cmd === 'create' && args.length === 1) {
    write(args[0], passport.create(randomUUID(), now()));
  } else if (cmd === 'validate' && args.length === 1) {
    passport.validate(read(args[0]));
    console.log('Structure publique valide');
  } else if (cmd === 'update' && args.length === 3) {
    write(args[2], passport.update(read(args[0]), read(args[1]), now()));
  } else if (cmd === 'import' && (args.length === 1 || args.length === 2)) {
    passport.assertImport(read(args[0]), args[1] ? read(args[1]) : undefined);
    console.log('Import validé (aucun fichier modifié)');
  } else if (cmd === 'migrate' && (args.length === 2 || args.length === 3)) {
    // Calling migrate explicitly authorizes this conversion; the source is never modified.
    write(args[1], passport.migrate(read(args[0]), now(), args[2] ? read(args[2]) : undefined));
  } else {
    throw new Error(usage);
  }
} catch (error) {
  console.error('Échec : ' + error.message);
  process.exitCode = 1;
}
