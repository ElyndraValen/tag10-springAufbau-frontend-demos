#!/bin/bash

echo "🚀 Building all Frontend Demos..."
echo ""

GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m'

# Build parent first
echo "📦 Building parent POM..."
mvn clean install -N
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Parent POM built successfully${NC}"
else
    echo -e "${RED}✗ Parent POM build failed${NC}"
    exit 1
fi

echo ""
echo "📦 Building all modules..."
mvn clean install -DskipTests

if [ $? -eq 0 ]; then
    echo ""
    echo -e "${GREEN}✅ All frontend demos built successfully!${NC}"
    echo ""
    echo "📁 JAR files created in:"
    echo "  - react-demo/target/react-demo-1.0.0.jar"
    echo "  - vue-demo/target/vue-demo-1.0.0.jar"
    echo "  - angular-demo/target/angular-demo-1.0.0.jar"
    echo ""
    echo "🚀 Start individual demos:"
    echo "  cd react-demo && mvn spring-boot:run"
    echo "  cd vue-demo && mvn spring-boot:run"
    echo "  cd angular-demo && mvn spring-boot:run"
else
    echo -e "${RED}✗ Build failed${NC}"
    exit 1
fi
