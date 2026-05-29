const { neon } = require('@neondatabase/serverless');
const dotenv = require('dotenv');

dotenv.config({ path: '.env.local' });

async function restoreAuth() {
  if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL is not defined in .env.local');
    process.exit(1);
  }

  const sql = neon(process.env.DATABASE_URL);

  const statements = [
    `CREATE SCHEMA IF NOT EXISTS "neon_auth";`,
    
    `CREATE TABLE IF NOT EXISTS "neon_auth"."user" (
      "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
      "name" text NOT NULL,
      "email" text NOT NULL,
      "emailVerified" boolean NOT NULL,
      "image" text,
      "createdAt" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
      "updatedAt" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
      "role" text,
      "banned" boolean,
      "banReason" text,
      "banExpires" timestamp with time zone,
      CONSTRAINT "user_email_key" UNIQUE("email")
    );`,

    `CREATE TABLE IF NOT EXISTS "neon_auth"."session" (
      "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
      "expiresAt" timestamp with time zone NOT NULL,
      "token" text NOT NULL,
      "createdAt" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
      "updatedAt" timestamp with time zone NOT NULL,
      "ipAddress" text,
      "userAgent" text,
      "userId" uuid NOT NULL,
      "impersonatedBy" text,
      "activeOrganizationId" text,
      CONSTRAINT "session_token_key" UNIQUE("token")
    );`,

    `CREATE TABLE IF NOT EXISTS "neon_auth"."organization" (
      "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
      "name" text NOT NULL,
      "slug" text NOT NULL,
      "logo" text,
      "createdAt" timestamp with time zone NOT NULL,
      "metadata" text,
      CONSTRAINT "organization_slug_key" UNIQUE("slug")
    );`,

    `CREATE TABLE IF NOT EXISTS "neon_auth"."invitation" (
      "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
      "organizationId" uuid NOT NULL,
      "email" text NOT NULL,
      "role" text,
      "status" text NOT NULL,
      "expiresAt" timestamp with time zone NOT NULL,
      "createdAt" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
      "inviterId" uuid NOT NULL
    );`,

    `CREATE TABLE IF NOT EXISTS "neon_auth"."account" (
      "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
      "accountId" text NOT NULL,
      "providerId" text NOT NULL,
      "userId" uuid NOT NULL,
      "accessToken" text,
      "refreshToken" text,
      "idToken" text,
      "accessTokenExpiresAt" timestamp with time zone,
      "refreshTokenExpiresAt" timestamp with time zone,
      "scope" text,
      "password" text,
      "createdAt" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
      "updatedAt" timestamp with time zone NOT NULL
    );`,

    `CREATE TABLE IF NOT EXISTS "neon_auth"."verification" (
      "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
      "identifier" text NOT NULL,
      "value" text NOT NULL,
      "expiresAt" timestamp with time zone NOT NULL,
      "createdAt" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
      "updatedAt" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
    );`,

    `CREATE TABLE IF NOT EXISTS "neon_auth"."jwks" (
      "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
      "publicKey" text NOT NULL,
      "privateKey" text NOT NULL,
      "createdAt" timestamp with time zone NOT NULL,
      "expiresAt" timestamp with time zone
    );`,

    `CREATE TABLE IF NOT EXISTS "neon_auth"."member" (
      "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
      "organizationId" uuid NOT NULL,
      "userId" uuid NOT NULL,
      "role" text NOT NULL,
      "createdAt" timestamp with time zone NOT NULL
    );`,

    `CREATE TABLE IF NOT EXISTS "neon_auth"."project_config" (
      "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
      "name" text NOT NULL,
      "endpoint_id" text NOT NULL,
      "created_at" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
      "updated_at" timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
      "trusted_origins" jsonb NOT NULL,
      "social_providers" jsonb NOT NULL,
      "email_provider" jsonb,
      "email_and_password" jsonb,
      "allow_localhost" boolean NOT NULL,
      "plugin_configs" jsonb,
      "webhook_config" jsonb,
      CONSTRAINT "project_config_endpoint_id_key" UNIQUE("endpoint_id")
    );`,

    `ALTER TABLE "neon_auth"."invitation" ADD CONSTRAINT "invitation_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "neon_auth"."organization"("id") ON DELETE cascade ON UPDATE no action;`,
    `ALTER TABLE "neon_auth"."invitation" ADD CONSTRAINT "invitation_inviterId_fkey" FOREIGN KEY ("inviterId") REFERENCES "neon_auth"."user"("id") ON DELETE cascade ON UPDATE no action;`,
    `ALTER TABLE "neon_auth"."session" ADD CONSTRAINT "session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "neon_auth"."user"("id") ON DELETE cascade ON UPDATE no action;`,
    `ALTER TABLE "neon_auth"."account" ADD CONSTRAINT "account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "neon_auth"."user"("id") ON DELETE cascade ON UPDATE no action;`,
    `ALTER TABLE "neon_auth"."member" ADD CONSTRAINT "member_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "neon_auth"."organization"("id") ON DELETE cascade ON UPDATE no action;`,
    `ALTER TABLE "neon_auth"."member" ADD CONSTRAINT "member_userId_fkey" FOREIGN KEY ("userId") REFERENCES "neon_auth"."user"("id") ON DELETE cascade ON UPDATE no action;`
  ];

  console.log('Restoring neon_auth schema and tables...');

  for (const statement of statements) {
    const trimmed = statement.trim();
    console.log('Executing:', trimmed.substring(0, 50) + '...');
    try {
      await sql.query(trimmed);
      console.log('Success.');
    } catch (err) {
      if (err.message.includes('already exists') || err.message.includes('already defined')) {
        console.warn('Skipping (already exists):', err.message);
      } else {
        console.error('Failed to execute statement:', err.message || err);
      }
    }
  }

  console.log('Re-inserting default project_config record...');
  try {
    // Check if configuration already exists
    const configs = await sql.query('SELECT count(*) from "neon_auth"."project_config";');
    if (configs[0] && Number(configs[0].count) === 0) {
      await sql.query(`
        INSERT INTO "neon_auth"."project_config" (
          "name", "endpoint_id", "trusted_origins", "social_providers", "allow_localhost"
        ) VALUES (
          'ideation-saas',
          'dev-endpoint',
          '[]'::jsonb,
          '[]'::jsonb,
          true
        );
      `);
      console.log('Successfully inserted default project_config.');
    } else {
      console.log('project_config already has records.');
    }
  } catch (err) {
    console.error('Failed to insert default project_config:', err.message || err);
  }

  console.log('Restoration completed.');
}

restoreAuth().catch(console.error);
