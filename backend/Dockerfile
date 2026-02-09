FROM node:18-alpine

# Install OpenSSL for Prisma
RUN apk add --no-cache openssl openssl-dev

WORKDIR /app

# Copy package files
COPY backend/package.json ./
COPY backend/package-lock.json* ./

# Install all dependencies (including dev dependencies for building)
RUN npm install

# Copy source code and Prisma schema
COPY backend/src ./src
COPY backend/prisma ./prisma
COPY backend/tsconfig.json ./

# Generate Prisma Client
RUN npx prisma generate

# Build TypeScript
RUN npm run build

EXPOSE 5000

# Run the built application
CMD ["node", "dist/app.js"]
