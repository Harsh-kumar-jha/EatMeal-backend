import { execSync } from "child_process";
import path from "path";

const [action, host, port, user, pass, db, migrationName] = process.argv.slice(2);

if (!action || !host || !port || !user || !pass || !db) {
  console.error(
    "Usage: migration:generate -- <host> <port> <user> <pass> <db> <MigrationName>\n" +
    "       migration:<run|revert|status> -- <host> <port> <user> <pass> <db>"
  );
  process.exit(1);
}

if (action === "generate" && !migrationName) {
  console.error("Error: migration name is required for generate command.\n" +
    "Usage: pnpm migration:generate -- <host> <port> <user> <pass> <db> <MigrationName>");
  process.exit(1);
}

// Inject credentials as env vars — picked up by migrationGeneration.ts
const env: NodeJS.ProcessEnv = {
  ...process.env,
  DATABASE_HOST: host,
  DATABASE_PORT: port,
  DATABASE_USERNAME: user,
  DATABASE_PASSWORD: pass,
  DATABASE_NAME: db,
};

const dataSourcePath = path.resolve(process.cwd(), "src/database/migrationGeneration.ts");
const typeormCli = path.resolve(process.cwd(), "node_modules/typeorm/cli.js");
const tsNode = `ts-node -r tsconfig-paths/register`;

const commands: Record<string, string> = {
  // TypeORM prefixes the file with a Unix timestamp automatically
  generate: `${ tsNode } ${ typeormCli } migration:generate src/database/migrations/${ migrationName } -d ${ dataSourcePath }`,
  run: `${ tsNode } ${ typeormCli } migration:run -d ${ dataSourcePath }`,
  revert: `${ tsNode } ${ typeormCli } migration:revert -d ${ dataSourcePath }`,
  status: `${ tsNode } ${ typeormCli } migration:show -d ${ dataSourcePath }`,
};

const cmd = commands[action];

if (!cmd) {
  console.error(`Unknown action: "${ action }". Valid actions: generate | run | revert | status`);
  process.exit(1);
}

console.log(`\n[migration:${ action }] Running...\n`);

execSync(cmd, { stdio: "inherit", env });
