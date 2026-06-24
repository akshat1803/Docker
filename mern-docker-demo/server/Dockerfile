# Start from an official, slim Node image
FROM node:20-alpine

# All following commands run inside this folder in the image
WORKDIR /app

# Copy ONLY package files first, then install.
# Docker caches this layer, so npm install re-runs
# only when dependencies actually change (huge rebuild speedup).
COPY package*.json ./
RUN npm install

# Now copy the rest of the source code
COPY . .

# Document the port the API listens on
EXPOSE 5000

# The command that starts the container
CMD ["node", "src/index.js"]
