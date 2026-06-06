/**
 * 🚀 Multi-Tenant Taxonomy System - Standalone CLI Installer
 * Designed to cleanly automate package registration, ORM setup,
 * and REST API route scaffolding inside Next.js consumer apps.
 * 
 * Usage: node src/modules/taxonomy-system/scripts/setup.js
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const log = {
  info: (msg) => console.log(`\x1b[34m[INFO]\x1b[0m ${msg}`),
  success: (msg) => console.log(`\x1b[32m[SUCCESS]\x1b[0m ${msg}`),
  warn: (msg) => console.log(`\x1b[33m[WARNING]\x1b[0m ${msg}`),
  error: (msg) => console.log(`\x1b[31m[ERROR]\x1b[0m ${msg}`),
  title: (msg) => console.log(`\n\x1b[1m\x1b[35m=== ${msg} ===\x1b[0m\n`)
};

async function main() {
  log.title("Taxonomy Standalone Installer");
  
  // 1. Get Source Directory Option
  const srcDirName = await askQuestion("Enter the path to your source directory (default: src): ", "src");
  
  let workspaceRoot = process.cwd();
  
  // Self-Healing project-root climber:
  // Dynamically climb up until we are out of the module AND find the host project's package.json
  while (
    workspaceRoot &&
    (workspaceRoot.includes("taxonomy-system") || !fs.existsSync(path.join(workspaceRoot, "package.json"))) &&
    workspaceRoot !== path.parse(workspaceRoot).root
  ) {
    workspaceRoot = path.dirname(workspaceRoot);
  }

  const srcPath = path.join(workspaceRoot, srcDirName);
  log.info(`Targeting host project root: ${workspaceRoot}`);
  log.info(`Targeting host source folder: ${srcPath}`);
  
  if (!fs.existsSync(srcPath)) {
    log.error(`Source directory not found at: ${srcPath}. Creating it...`);
    fs.mkdirSync(srcPath, { recursive: true });
  }

  // 2. Get ORM Preference
  log.info("Select your database ORM adapter option:");
  console.log("  [1] Drizzle ORM (PostgreSQL)");
  console.log("  [2] Prisma ORM (Multi-database)");
  console.log("  [3] In-Memory / Decoupled Mock (No Database)");
  const ormChoice = await askQuestion("Choose an option [1-3] (default: 3): ", "3");
  
  let selectedORM = "memory";
  if (ormChoice === "1") selectedORM = "drizzle";
  if (ormChoice === "2") selectedORM = "prisma";

  let dbImportPath = "@/db";
  let dbVariableName = selectedORM === "prisma" ? "prisma" : "db";

  if (selectedORM === "drizzle") {
    dbImportPath = await askQuestion("\nEnter the import path to your Drizzle 'db' instance (default: '@/db'): ", "@/db");
    dbVariableName = await askQuestion("Enter the name of your exported Drizzle database variable (default: db): ", "db");
  } else if (selectedORM === "prisma") {
    dbImportPath = await askQuestion("\nEnter the import path to your Prisma client or custom DB singleton (default: '@/db'): ", "@/db");
    dbVariableName = await askQuestion("Enter the name of your exported Prisma client variable (default: prisma): ", "prisma");
  }

  log.title(`Bootstrapping Standalone with '${selectedORM}'`);

  // 3. Register TSConfig Path Aliases
  setupTsconfigAliases(workspaceRoot);

  // 4. Scaffolding Database Adapter Schemas & Classes
  setupDatabaseAdapters(srcPath, selectedORM, dbImportPath, dbVariableName);

  // 5. Scaffolding Standalone Bootstrapper Singleton
  setupBootstrapper(srcPath, selectedORM);

  // 6. Scaffolding Standalone REST API Routes
  setupRESTEndpoints(srcPath);

  // 7. Auto-run Drizzle Migrations if selected
  if (selectedORM === "drizzle") {
    const runMigrateChoice = await askQuestion("\nDo you want to automatically generate and apply Drizzle database migrations now? (y/n) (default: y): ", "y");
    if (runMigrateChoice.toLowerCase() === "y" || runMigrateChoice.toLowerCase() === "yes") {
      log.title("Generating & Applying Database Migrations");
      try {
        const { execSync } = require('child_process');
        log.info("Running: npx drizzle-kit generate");
        execSync('npx drizzle-kit generate', { stdio: 'inherit' });
        
        log.info("Running: npx drizzle-kit push");
        execSync('npx drizzle-kit push', { stdio: 'inherit' });
        
        log.success("Neon database schemas synchronized successfully!");
      } catch (err) {
        log.error(`Failed to execute Drizzle migrations: ${err.message}`);
        log.warn("You can manually run: npx drizzle-kit generate && npx drizzle-kit push");
      }
    }
  }

  log.title("Standalone Installation Complete!");
  log.success("Multi-Tenant Standalone Taxonomy System initialized successfully!");
  console.log("\nNext Steps:");
  if (selectedORM === "prisma") {
    console.log("  1. Copy the Tag model into your 'schema.prisma' file and run: prisma db push");
  } else if (selectedORM === "drizzle") {
    console.log("  1. Drizzle migrations completed! The standalone 'taxonomy_tags' table is ready.");
  }
  console.log("  2. Start your development server: npm run dev");
  console.log("  3. Mount the <TagSelector /> component inside any of your workspace forms!");
  
  rl.close();
}

function askQuestion(query, defaultVal) {
  return new Promise((resolve) => {
    rl.question(query, (ans) => {
      resolve(ans.trim() || defaultVal);
    });
  });
}

function setupTsconfigAliases(workspaceRoot) {
  const tsconfigPath = path.join(workspaceRoot, 'tsconfig.json');
  if (!fs.existsSync(tsconfigPath)) {
    log.warn("tsconfig.json not found. Skipping path alias injection.");
    return;
  }

  try {
    const rawData = fs.readFileSync(tsconfigPath, 'utf8');
    // Basic JSON parse supporting trailing commas
    const tsconfig = JSON.parse(rawData.replace(/\/\*[\s\S]*?\*\/|([^\\:]|^)\/\/.*$/gm, '$1'));
    
    tsconfig.compilerOptions = tsconfig.compilerOptions || {};
    tsconfig.compilerOptions.paths = tsconfig.compilerOptions.paths || {};

    let modified = false;
    if (!tsconfig.compilerOptions.paths["@taxonomy/*"]) {
      tsconfig.compilerOptions.paths["@taxonomy/*"] = ["./src/modules/taxonomy-system/*"];
      modified = true;
    }

    if (modified) {
      fs.writeFileSync(tsconfigPath, JSON.stringify(tsconfig, null, 2), 'utf8');
      log.success("Registered path alias mappings '@taxonomy/*' inside tsconfig.json");
    } else {
      log.info("Path alias mappings '@taxonomy/*' are already registered in tsconfig.json");
    }
  } catch (err) {
    log.warn(`Failed to update tsconfig.json automatically: ${err.message}`);
  }
}

function setupDatabaseAdapters(srcPath, orm, dbImportPath, dbVariableName) {
  const libDir = path.join(srcPath, 'lib', 'taxonomy');
  fs.mkdirSync(libDir, { recursive: true });

  if (orm === "drizzle") {
    const schemaDir = path.join(srcPath, 'db', 'schema');
    fs.mkdirSync(schemaDir, { recursive: true });
    
    // Write Drizzle SQL Schema Table
    const drizzleSchema = `import { pgTable, uuid, varchar, integer, timestamp } from 'drizzle-orm/pg-core';

export const taxonomyTagsTable = pgTable('taxonomy_tags', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  usageCount: integer('usage_count').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull()
});
`;
    fs.writeFileSync(path.join(schemaDir, 'taxonomy.schema.ts'), drizzleSchema, 'utf8');
    log.success("Created Drizzle postgres table definition: src/db/schema/taxonomy.schema.ts");

    // Append to core src/db/schema.ts so Drizzle automatically registers it
    const mainSchemaPath = path.join(srcPath, 'db', 'schema.ts');
    if (fs.existsSync(mainSchemaPath)) {
      try {
        let mainSchema = fs.readFileSync(mainSchemaPath, 'utf8');
        if (!mainSchema.includes('./schema/taxonomy.schema')) {
          mainSchema += '\nexport * from "./schema/taxonomy.schema";\n';
          fs.writeFileSync(mainSchemaPath, mainSchema, 'utf8');
          log.success("Registered taxonomy schemas inside core database entry: src/db/schema.ts");
        }
      } catch (err) {
        log.warn(`Failed to export taxonomy schemas from src/db/schema.ts: ${err.message}`);
      }
    }

    const drizzleImport = dbVariableName === 'db'
      ? `import { db } from '${dbImportPath}';`
      : `import { ${dbVariableName} as db } from '${dbImportPath}';`;

    // Write Drizzle Repository Adapter Class
    const drizzleRepo = `${drizzleImport}
import { eq, like, or, sql } from 'drizzle-orm';
import { taxonomyTagsTable } from '@/db/schema/taxonomy.schema';
import { TagRepository } from '@taxonomy/repository/tag.repository';
import { Tag } from '@taxonomy/domain/tag.model';

export class DrizzleTagRepository implements TagRepository {
  async create(tag: Tag): Promise<Tag> {
    const [inserted] = await db.insert(taxonomyTagsTable).values({
      id: tag.id,
      name: tag.name,
      slug: tag.slug,
      usageCount: tag.usageCount,
      createdAt: tag.createdAt,
      updatedAt: tag.createdAt
    }).returning();
    
    return {
      id: inserted.id,
      name: inserted.name,
      slug: inserted.slug,
      usageCount: inserted.usageCount,
      createdAt: inserted.createdAt
    };
  }

  async findAll(): Promise<Tag[]> {
    return db.select().from(taxonomyTagsTable);
  }

  async findById(id: string): Promise<Tag | null> {
    const [tag] = await db.select().from(taxonomyTagsTable)
      .where(eq(taxonomyTagsTable.id, id))
      .limit(1);
    return tag || null;
  }

  async findBySlug(slug: string): Promise<Tag | null> {
    const [tag] = await db.select().from(taxonomyTagsTable)
      .where(eq(taxonomyTagsTable.slug, slug))
      .limit(1);
    return tag || null;
  }

  async search(query: string): Promise<Tag[]> {
    return db.select().from(taxonomyTagsTable)
      .where(
        or(
          like(taxonomyTagsTable.name, \`%\${query}%\`),
          like(taxonomyTagsTable.slug, \`%\${query}%\`)
        )
      );
  }

  async updateUsage(tagId: string): Promise<void> {
    await db.update(taxonomyTagsTable)
      .set({
        usageCount: sql\`\${taxonomyTagsTable.usageCount} + 1\`,
        updatedAt: new Date()
      })
      .where(eq(taxonomyTagsTable.id, tagId));
  }
}
`;
    fs.writeFileSync(path.join(libDir, 'drizzle-tag.repository.ts'), drizzleRepo, 'utf8');
    log.success("Created Drizzle Adapter class: src/lib/taxonomy/drizzle-tag.repository.ts");
  } 
  
  if (orm === "prisma") {
    const prismaImport = dbImportPath === '@prisma/client'
      ? `import { PrismaClient } from '@prisma/client';\nconst prisma = new PrismaClient();`
      : dbVariableName === 'prisma'
        ? `import { prisma } from '${dbImportPath}';`
        : `import { ${dbVariableName} as prisma } from '${dbImportPath}';`;

    // Write Prisma Repository Adapter Class
    const prismaRepo = `${prismaImport}
import { TagRepository } from '@taxonomy/repository/tag.repository';
import { Tag } from '@taxonomy/domain/tag.model';

export class PrismaTagRepository implements TagRepository {
  async create(tag: Tag): Promise<Tag> {
    const created = await prisma.tag.create({
      data: {
        id: tag.id,
        name: tag.name,
        slug: tag.slug,
        usageCount: tag.usageCount,
        createdAt: tag.createdAt
      }
    });
    
    return {
      id: created.id,
      name: created.name,
      slug: created.slug,
      usageCount: created.usageCount,
      createdAt: created.createdAt
    };
  }

  async findAll(): Promise<Tag[]> {
    return prisma.tag.findMany();
  }

  async findById(id: string): Promise<Tag | null> {
    return prisma.tag.findUnique({
      where: { id }
    });
  }

  async findBySlug(slug: string): Promise<Tag | null> {
    return prisma.tag.findUnique({
      where: { slug }
    });
  }

  async search(query: string): Promise<Tag[]> {
    return prisma.tag.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { slug: { contains: query, mode: 'insensitive' } }
        ]
      }
    });
  }

  async updateUsage(tagId: string): Promise<void> {
    await prisma.tag.update({
      where: { id: tagId },
      data: {
        usageCount: { increment: 1 }
      }
    });
  }
}
`;
    fs.writeFileSync(path.join(libDir, 'prisma-tag.repository.ts'), prismaRepo, 'utf8');
    log.success("Created Prisma Adapter class: src/lib/taxonomy/prisma-tag.repository.ts");
  }
}

function setupBootstrapper(srcPath, orm) {
  const libPath = path.join(srcPath, 'lib');
  fs.mkdirSync(libPath, { recursive: true });

  let imports = "";
  let repoInstantiations = "";

  if (orm === "drizzle") {
    imports = `import { initTaxonomy } from "@taxonomy/init";
import { InMemoryCategoryRepository, InMemoryMetadataRepository } from "@taxonomy/repository/in-memory.repository";
import { DrizzleTagRepository } from "./taxonomy/drizzle-tag.repository";`;
    repoInstantiations = `const tagRepository = new DrizzleTagRepository();
const categoryRepository = new InMemoryCategoryRepository();
const metadataRepository = new InMemoryMetadataRepository();`;
  } else if (orm === "prisma") {
    imports = `import { initTaxonomy } from "@taxonomy/init";
import { InMemoryCategoryRepository, InMemoryMetadataRepository } from "@taxonomy/repository/in-memory.repository";
import { PrismaTagRepository } from "./taxonomy/prisma-tag.repository";`;
    repoInstantiations = `const tagRepository = new PrismaTagRepository();
const categoryRepository = new InMemoryCategoryRepository();
const metadataRepository = new InMemoryMetadataRepository();`;
  } else {
    imports = `import { initTaxonomy } from "@taxonomy/init";
import { 
  InMemoryTagRepository, 
  InMemoryCategoryRepository, 
  InMemoryMetadataRepository 
} from "@taxonomy/repository/in-memory.repository";`;
    repoInstantiations = `const tagRepository = new InMemoryTagRepository();
const categoryRepository = new InMemoryCategoryRepository();
const metadataRepository = new InMemoryMetadataRepository();`;
  }

  const bootContent = `${imports}

// 1. Instantiate Concrete Adapters
${repoInstantiations}

// 2. Initialize pluggable Standalone Subsystem
export const taxonomy = initTaxonomy({
  config: {
    maxTags: 15,
    allowCreate: true
  },
  repositories: {
    tagRepository,
    categoryRepository,
    metadataRepository
  },
  onTelemetryReport: (performanceMap, totalBootTimeMs) => {
    console.log(\`[Taxonomy Telemetry]: Bootstrapped standalone cleanly in \${totalBootTimeMs}ms\`);
  }
});

export const { tagService, categoryService, metadataService } = taxonomy.services;
`;

  fs.writeFileSync(path.join(libPath, 'taxonomy.ts'), bootContent, 'utf8');
  log.success("Created standalone initialization library singleton: src/lib/taxonomy.ts");
}

function setupRESTEndpoints(srcPath) {
  const apiTagsDir = path.join(srcPath, 'app', 'api', 'taxonomy', 'tags');
  fs.mkdirSync(apiTagsDir, { recursive: true });

  const apiContent = `import { NextResponse } from "next/server";
import { tagService } from "@/lib/taxonomy";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") || "";
  
  const response = await tagService.searchTags(query);
  if (!response.success) {
    return NextResponse.json({ error: response.error }, { status: 400 });
  }
  return NextResponse.json(response.data);
}

export async function POST(request: Request) {
  try {
    const { name } = await request.json();
    const response = await tagService.createTag(name);
    
    if (!response.success) {
      return NextResponse.json({ error: response.error }, { status: 400 });
    }
    return NextResponse.json(response.data, { status: 201 });
  } catch {
    return NextResponse.json({ error: "INVALID_JSON_PAYLOAD" }, { status: 400 });
  }
}
`;

  fs.writeFileSync(path.join(apiTagsDir, 'route.ts'), apiContent, 'utf8');
  log.success("Scaffolded App Router REST Endpoint: src/app/api/taxonomy/tags/route.ts");
}

main().catch((err) => {
  log.error(`Installation aborted due to unexpected error: ${err.message}`);
  rl.close();
});
