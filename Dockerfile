# ==========================================
# STAGE 1: Build Environment (UBI 10 Node.js 24)
# ==========================================
# Use the official Red Hat UBI 10 Node.js 24 image
FROM registry.access.redhat.com/ubi10/nodejs-24 AS builder

# UBI Node images default to working in /opt/app-root/src as user 1001
WORKDIR /opt/app-root/src

# Copy lockfile and package.json first for layer caching
# Explicitly set ownership to the rootless user (1001) and root group (0)
COPY --chown=1001:0 package.json package-lock.json ./

# Execute a clean offline install strictly adhering to the lockfile
RUN npm ci

# Copy the rest of the application code
COPY --chown=1001:0 . .

# Compile the Vite React TypeScript application
RUN npm run build

# ==========================================
# STAGE 2: Production Server (UBI 10 Nginx 1.26)
# ==========================================
FROM registry.access.redhat.com/ubi10/nginx-126

# Copy your custom Nginx configuration, overwriting the default
COPY nginx.conf /etc/nginx/nginx.conf

# Copy the compiled static assets
COPY --from=builder /opt/app-root/src/dist /opt/app-root/src

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]