# Figma Token Synchronization Guide (DesignOps)

This document establishes the DesignOps synchronization workflow between **Figma** (design environment) and **GitHub** (code environment). It outlines the token mapping schema, plugin setups, bi-directional sync, CI/CD automated pipeline, and collaborative best practices.

---

## 1. Single Source of Truth Strategy

To prevent divergence between design mocks and production UI, the design system utilizes a **bi-directional sync** with **GitHub** as the canonical single source of truth for compiled variables:

```mermaid
sequenceDiagram
    autonumber
    actor Designer as Figma Designer
    participant Figma as Figma Variables / Tokens Studio
    participant GitHub as GitHub Repository (main)
    participant CI as GitHub Actions Pipeline
    participant Code as Codebase (@system/tokens)

    Designer->>Figma: Updates UI values (colors, spacing, radii)
    Figma->>GitHub: Push JSON exports via Git Sync (new branch/PR)
    GitHub->>CI: Trigger Build & Validation tests
    CI->>Code: Transform W3C JSON -> base.ts & theme.css
    CI->>GitHub: Merge PR to main / Auto-commit updates
    Code->>Figma: Pull compiled variables / updates (optional)
```

1. **Designers** modify variables or styles in Figma.
2. **Tokens Studio for Figma** (or native Figma Variables via GitHub actions) exports a W3C-compliant JSON token file and commits it to a feature branch in GitHub, opening a Pull Request.
3. **GitHub Actions** runs the validation pipeline, converts the JSON format to our TypeScript `base.ts` token structure, compiles the final `theme.css` stylesheets, and runs the Storybook test suite.
4. Once verified, the code is merged, auto-updating our `@system/tokens` package.

---

## 2. Naming Conventions & Mapping Rules

We enforce a strict **1:1 name equivalence** across design files and CSS files. The only difference is the delimiter style due to tool requirements:

*   **Figma (Slash Delimited)**: `sys/ref/color/blue/600`
*   **CSS Custom Properties (Kebab Case)**: `--sys-ref-color-blue-600`
*   **TypeScript / JSON (Nested Object)**: `baseTokens.color.blue[600]` or `colors.brandPrimary` (semantic)

### Token Mapping Matrix

| Token Tier | Figma Variable Group | Figma Name | CSS Variable | TypeScript Reference |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1: Reference** | `System / Reference` | `sys/ref/color/blue/600` | `--sys-ref-color-blue-600` | `baseTokens.color.blue[600]` |
| **Tier 1: Reference** | `System / Reference` | `sys/ref/space/4` | `--sys-ref-space-4` | `baseTokens.spacing[4]` |
| **Tier 2: Semantic** | `System / Semantic` | `sys/sem/color/brand/primary` | `--sys-sem-color-brand-primary` | `colors.brandPrimary` |
| **Tier 2: Semantic** | `System / Semantic` | `sys/sem/radius/control` | `--sys-sem-radius-control` | `radius.md` |
| **Tier 3: Component** | `System / Component` | `sys/cmp/button/primary/bg` | `--sys-cmp-button-primary-bg` | *CSS Variable Only* |

> [!WARNING]
> Do not use spaces, capital letters, or special characters in Figma Variable names. Always use `sys/` prefixing to prevent overlaps with native Figma local variables.

---

## 3. Figma Token Structure (W3C DTCG Standard)

We use the standard [W3C Design Tokens Community Group (DTCG)](https://design-tokens.github.io/community-group/format/) format. This ensures out-of-the-box compatibility with **Tokens Studio for Figma**, **Figma Variables**, and translation engines.

### Example: `tokens.json`
```json
{
  "sys": {
    "ref": {
      "color": {
        "blue": {
          "500": {
            "$value": "#635bff",
            "$type": "color"
          },
          "600": {
            "$value": "#4b44e0",
            "$type": "color"
          }
        }
      },
      "space": {
        "1": {
          "$value": "0.25rem",
          "$type": "dimension"
        },
        "2": {
          "$value": "0.5rem",
          "$type": "dimension"
        },
        "4": {
          "$value": "1rem",
          "$type": "dimension"
        }
      },
      "radius": {
        "md": {
          "$value": "0.375rem",
          "$type": "dimension"
        }
      }
    },
    "sem": {
      "color": {
        "brand": {
          "primary": {
            "$value": "{sys.ref.color.blue.600}",
            "$type": "color"
          }
        }
      },
      "radius": {
        "control": {
          "$value": "{sys.ref.radius.md}",
          "$type": "dimension"
        }
      }
    }
  }
}
```

---

## 4. Setup & Synchronization Workflow

### 4.1. Figma Setup with Tokens Studio
To configure sync using the **Tokens Studio for Figma** plugin:

1. Open the plugin in Figma, go to **Settings** -> **Sync Providers**.
2. Select **GitHub** and enter:
   * **Repository**: `mvp-sass/ideation-saas`
   * **Branch**: `main` or a specific branch (e.g. `design/figma-tokens`)
   * **File Path**: `packages/tokens/figma/tokens.json`
   * **Personal Access Token (PAT)**: A secure GitHub token with write access to the repository.
3. Under **Save Metadata**, choose **DTCG Standard format** (`$value` and `$type`).
4. Click **Push** to commit the tokens from Figma to GitHub.

### 4.2. Figma Setup with Native Figma Variables (API)
If using Figma Enterprise with native Variables:
1. Store a Figma Access Token in your repository secrets as `FIGMA_ACCESS_TOKEN`.
2. Configure a sync action using a Figma CLI runner to query variables from your Figma Library File ID and write them to `packages/tokens/figma/tokens.json` during a cron build.

---

## 5. Token Import Pipeline (Figma -> Code)

To transform the exported W3C JSON tokens file (`figma/tokens.json`) into our TypeScript code tokens (`src/base.ts`), we use a custom import script in the build chain.

### Parser Script: `packages/tokens/scripts/figma-import.ts`
The import script parses the `$value` aliases, updates units, and outputs a formatted TypeScript export file matching our design system schemas.

```typescript
// Located at packages/tokens/scripts/figma-import.ts
// Invoked via: pnpm figma:import
```

---

## 6. Continuous Integration (CI) Workflow

To automate the import pipeline, add a GitHub Action workflow to detect token changes and rebuild the design packages.

### Workflow: `.github/workflows/figma-token-sync.yml`
```yaml
name: Figma Design Tokens Sync

on:
  push:
    paths:
      - 'packages/tokens/figma/tokens.json'
    branches:
      - main
  pull_request:
    paths:
      - 'packages/tokens/figma/tokens.json'

jobs:
  sync-tokens:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Install Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22.14.0

      - name: Install pnpm
        uses: pnpm/action-setup@v3
        with:
          version: 9.0.0

      - name: Install Dependencies
        run: pnpm install --frozen-lockfile

      - name: Transform Figma Tokens to TypeScript base.ts
        run: pnpm --filter @system/tokens figma:import

      - name: Compile CSS & TypeScript Themes
        run: pnpm --filter @system/tokens build

      - name: Run Quality Verification Tests
        run: pnpm test

      - name: Auto-Commit Changes (Only on main branch sync)
        if: github.ref == 'refs/heads/main' && github.event_name == 'push'
        uses: stefanzweifel/git-auto-commit-action@v5
        with:
          commit_message: "chore(design-tokens): synchronize compiled tokens from Figma"
          file_pattern: "packages/tokens/src/base.ts packages/tokens/src/theme.css"
```

---

## 7. Collaborative Best Practices

1. **No Manual CSS Editing**: Developers should never modify hex/pixel values directly in `theme.css`. If a value changes, update `base.ts` (or Figma) and re-run the build.
2. **Lint Token Naming**: Run script validations to verify no token breaks the triple-tier standard (`sys/ref/*`, `sys/sem/*`, `sys/cmp/*`).
3. **Design Review (Design QA)**: Always run a preview of the Storybook sandbox (`pnpm dev`) with the designer before merging token PRs to verify margins, line-height ratios, and contrast ratios.
4. **Alias Everything**: Ensure designers use aliases (`sys.ref` values) inside Figma components instead of hardcoded hex values to support instant theming pivots.
