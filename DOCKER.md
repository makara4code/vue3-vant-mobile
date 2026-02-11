# Docker Setup Guide

This project includes multiple Docker configurations for different use cases.

## 📦 Files Overview

- **`Dockerfile`** - Simple single-stage build (requires pre-built dist folder)
- **`Dockerfile.multistage`** - Multi-stage build (builds inside Docker)
- **`docker-compose.yml`** - Production deployment (single-stage)
- **`docker-compose.multistage.yml`** - Production deployment (multi-stage)
- **`docker-compose.dev.yml`** - Development environment with hot-reload
- **`.dockerignore`** - Excludes unnecessary files from build context

## 🚀 Quick Start

### Option 1: Simple Build (Fastest for local testing)

```bash
# Build the app first
pnpm build:pro

# Start with Docker Compose
docker-compose up -d

# Access at: http://localhost:8080
```

### Option 2: Multi-stage Build (Recommended for CI/CD)

```bash
# Build and start (no need to run pnpm build:pro)
docker-compose -f docker-compose.multistage.yml up -d

# Access at: http://localhost:8080
```

### Option 3: Development Mode (with hot-reload)

```bash
# Start dev server
docker-compose -f docker-compose.dev.yml up

# Access at: http://localhost:5173
```

## 📋 Common Commands

### Basic Operations

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Restart services
docker-compose restart

# Rebuild and start
docker-compose up -d --build
```

### Multi-stage Build

```bash
# Build and start
docker-compose -f docker-compose.multistage.yml up -d --build

# Stop
docker-compose -f docker-compose.multistage.yml down

# View logs
docker-compose -f docker-compose.multistage.yml logs -f
```

### Development Mode

```bash
# Start dev server
docker-compose -f docker-compose.dev.yml up

# Run in background
docker-compose -f docker-compose.dev.yml up -d

# Stop dev server
docker-compose -f docker-compose.dev.yml down
```

## 🔧 Advanced Usage

### Using plain Docker commands

```bash
# Build image
docker build -t vue3-vant-mobile:latest .

# Run container
docker run -d -p 8080:80 --name vue3-vant-mobile vue3-vant-mobile:latest

# Stop and remove
docker stop vue3-vant-mobile
docker rm vue3-vant-mobile
```

### Multi-stage with plain Docker

```bash
# Build multi-stage image
docker build -f Dockerfile.multistage -t vue3-vant-mobile:multistage .

# Run
docker run -d -p 8080:80 --name vue3-vant-mobile vue3-vant-mobile:multistage
```

### Custom port mapping

```bash
# Run on port 3000 instead of 8080
docker run -d -p 3000:80 --name vue3-vant-mobile vue3-vant-mobile:latest
```

### View container info

```bash
# List running containers
docker ps

# View all containers (including stopped)
docker ps -a

# View container logs
docker logs vue3-vant-mobile

# Follow logs in real-time
docker logs -f vue3-vant-mobile

# Execute commands inside container
docker exec -it vue3-vant-mobile sh
```

## 🌐 Accessing the Application

- **Production**: http://localhost:8080
- **Development**: http://localhost:5173

## 🐛 Troubleshooting

### Port already in use

```bash
# Change port in docker-compose.yml
ports:
  - "3000:80"  # Change 8080 to 3000
```

### Clear everything and rebuild

```bash
# Stop and remove all containers
docker-compose down

# Remove images
docker rmi vue3-vant-mobile:latest

# Rebuild from scratch
docker-compose up -d --build
```

### View container health

```bash
# Check health status (multi-stage only)
docker inspect --format='{{.State.Health.Status}}' vue3-vant-mobile-multistage
```

## 📊 Image Sizes

- **nginx:alpine**: ~25 MB
- **Simple build**: ~30 MB (with app)
- **Multi-stage**: ~35 MB (includes build artifacts)

## 🔐 Production Deployment

### Build for production

```bash
# Using multi-stage (recommended)
docker-compose -f docker-compose.multistage.yml up -d --build
```

### Push to Docker Hub

```bash
# Login to Docker Hub
docker login

# Tag image
docker tag vue3-vant-mobile:latest yourusername/vue3-vant-mobile:latest
docker tag vue3-vant-mobile:latest yourusername/vue3-vant-mobile:3.15.0

# Push image
docker push yourusername/vue3-vant-mobile:latest
docker push yourusername/vue3-vant-mobile:3.15.0
```

### Deploy on remote server

```bash
# Pull and run on server
docker pull yourusername/vue3-vant-mobile:latest
docker run -d -p 80:80 --name vue3-vant-mobile --restart=unless-stopped yourusername/vue3-vant-mobile:latest
```

## 🎯 Best Practices

1. **Development**: Use `docker-compose.dev.yml` for hot-reload
2. **Testing**: Use `docker-compose.yml` for quick local testing
3. **Production**: Use `docker-compose.multistage.yml` for deployment
4. **CI/CD**: Use `Dockerfile.multistage` in your pipeline

## 📝 Environment Variables

You can add environment variables in `docker-compose.yml`:

```yaml
environment:
  - NODE_ENV=production
  - API_URL=https://api.example.com
  - VITE_APP_TITLE=My App
```

## 🔄 Updates

To update the running container:

```bash
# Pull latest code
git pull

# Rebuild and restart
docker-compose up -d --build
```
