# Junior PDF Hub - Free Educational Resource Platform

A decentralized education platform providing free access to organized learning materials for students in classes 5 through 10, built on the Internet Computer.

## Features

- 📚 Browse materials organized by Class → Subject → Chapter hierarchy
- 🔐 Admin-only document management with Internet Identity authentication
- 📤 Upload multiple file types (PDF, ZIP, DOC, DOCX, PPT, PPTX)
- 👁️ In-browser PDF viewing
- ⬇️ Free downloads for all users
- 📱 Beautiful, responsive UI with warm education theme
- 🌙 Light and dark mode support

## Local Development

### Prerequisites

- Node.js (v18 or higher)
- dfx (Internet Computer SDK)
- pnpm (or npm/yarn)

### Setup and Run Locally

1. **Install dependencies:**
   ```bash
   cd frontend
   pnpm install
   ```

2. **Start the local Internet Computer replica:**
   ```bash
   dfx start --clean --background
   ```

3. **Deploy the backend canister:**
   ```bash
   dfx deploy backend
   ```

4. **Generate backend bindings:**
   ```bash
   dfx generate backend
   ```

5. **Start the frontend development server:**
   ```bash
   pnpm start
   ```

6. **Open your browser:**
   Navigate to `http://localhost:3000`

### Development Workflow

The frontend connects to the backend canister automatically. The connection is configured in `frontend/src/config.ts` and resolves the correct canister ID based on your environment (local vs deployed).

## Deploying to Internet Computer

### Prerequisites

- Cycles wallet configured with dfx
- Sufficient cycles for deployment

### Deployment Steps

1. **Build the frontend:**
   ```bash
   cd frontend
   pnpm run prebuild
   pnpm run build:skip-bindings
   ```

2. **Deploy to IC mainnet:**
   ```bash
   dfx deploy --network ic
   ```

3. **Access your deployed app:**
   After deployment, dfx will output the canister URLs. The frontend canister URL will be something like:
   ```
   https://<canister-id>.ic0.app
   ```

### Post-Deployment

Once deployed:
- Log in with Internet Identity (first user becomes admin automatically)
- Create the class/subject/chapter hierarchy via Admin → Manage Hierarchy
- Upload documents via Admin → Manage Documents
- Public users can browse and download materials without authentication

## Project Structure

