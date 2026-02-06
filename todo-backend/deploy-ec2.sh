#!/bin/bash
# ==========================================================
#  EC2 Setup Script for Todo Backend
#  Run this ONCE after SSH-ing into your EC2 instance
# ==========================================================

set -e

echo "========================================="
echo " Updating system packages..."
echo "========================================="
sudo yum update -y

echo "========================================="
echo " Installing Docker..."
echo "========================================="
sudo yum install -y docker
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker ec2-user

echo "========================================="
echo " Installing Docker Compose..."
echo "========================================="
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

echo "========================================="
echo " Creating app directory..."
echo "========================================="
mkdir -p ~/todo-backend
cd ~/todo-backend

echo "========================================="
echo " Creating docker-compose.yml..."
echo "========================================="
cat > docker-compose.yml << 'EOF'
version: "3.8"

services:
  todo-backend:
    image: shekharshakti/todo-backend:latest
    container_name: todo-backend
    ports:
      - "8080:8080"
    environment:
      SPRING_DATA_MONGODB_URI: mongodb+srv://shekharrajput7050:7050382908@cluster0.hrlfj3h.mongodb.net/tododb?appName=Cluster0
      SPRING_DATA_MONGODB_DATABASE: tododb
      APP_JWT_SECRET: Y2hhbmdlLXRoaXMtdG8tYS1sb25nLXNlY3VyZS1yYW5kb20tc2VjcmV0LWtleS1mb3ItcHJvZHVjdGlvbg==
      APP_JWT_EXPIRATION_MS: "86400000"
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "wget", "--spider", "-q", "http://localhost:8080/v3/api-docs"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s
EOF

echo "========================================="
echo " Pulling and starting the container..."
echo "========================================="
sudo docker-compose pull
sudo docker-compose up -d

echo ""
echo "========================================="
echo " DEPLOYMENT COMPLETE!"
echo "========================================="
echo " Backend is running on port 8080"
echo " Swagger UI: http://<YOUR_EC2_PUBLIC_IP>:8080/swagger-ui.html"
echo " Health check: curl http://localhost:8080/v3/api-docs"
echo ""
echo " Useful commands:"
echo "   sudo docker-compose logs -f    # View logs"
echo "   sudo docker-compose restart    # Restart"
echo "   sudo docker-compose down       # Stop"
echo "   sudo docker-compose pull && sudo docker-compose up -d  # Update"
echo "========================================="
