#!/bin/bash

# add-hero-image.sh - Script to help add hero image to AppleVerse

echo "🍏 AppleVerse Hero Image Setup"
echo "================================"
echo ""

echo "📋 To add a beautiful apple orchard hero image:"
echo ""
echo "1. 📁 Copy your hero image to the server/images folder:"
echo "   cp /path/to/your/orchard-image.jpg server/images/hero-orchard.jpg"
echo ""
echo "2. 🎨 Supported formats: .jpg, .jpeg, .png, .webp"
echo ""
echo "3. 🌅 Recommended image specs:"
echo "   - Resolution: 1920x1080 or higher"
echo "   - Orientation: Landscape"
echo "   - Content: Beautiful apple orchard or farm scene"
echo "   - Quality: High contrast for text overlay"
echo ""
echo "4. 🔄 Refresh your browser to see the changes!"
echo ""

# Check if images directory exists
if [ -d "server/images" ]; then
    echo "✅ Images directory found: server/images/"
    echo ""
    echo "📸 Current images in directory:"
    ls -la server/images/ | head -5
    echo "..."
else
    echo "❌ Images directory not found. Please run this from the project root."
fi

echo ""
echo "💡 Suggested hero image names:"
echo "   - hero-orchard.jpg"
echo "   - apple-orchard-background.png"
echo "   - orchard-landscape.webp"
echo ""
echo "🎨 The homepage will automatically detect and use your hero image!"
