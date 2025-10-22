#!/bin/bash

# add-apple-garden-wallpaper.sh - Easy script to add apple garden wallpaper

echo "🍏🍎 Apple Garden Wallpaper Setup 🍎🍏"
echo "======================================"
echo ""

echo "📋 Quick Setup Instructions:"
echo ""
echo "1. 📁 Add your apple garden image to server/images/"
echo "   Example:"
echo "   cp /path/to/your/apple-garden.jpg server/images/apple-garden-wallpaper.jpg"
echo ""
echo "2. 🎨 Supported formats: .jpg, .jpeg, .png, .webp"
echo ""
echo "3. 🌅 Perfect apple garden wallpaper should have:"
echo "   ✅ Rows of apple trees"
echo "   ✅ Green grass or soil paths"
echo "   ✅ Natural lighting (golden hour is perfect!)"
echo "   ✅ Clear sky or tree canopy"
echo "   ✅ Sense of depth and perspective"
echo "   ✅ High resolution (1920x1080 or higher)"
echo ""
echo "4. 💡 Suggested filenames (any of these will work):"
echo "   • apple-garden-wallpaper.jpg"
echo "   • orchard-background.jpg"
echo "   • apple-garden-hero.jpg"
echo "   • garden-landscape.png"
echo "   • hero-orchard.jpg"
echo ""
echo "5. 🔄 Refresh your browser to see the beautiful wallpaper!"
echo ""

# Check current status
if [ -d "server/images" ]; then
    echo "✅ Images directory ready: server/images/"
    echo ""
    echo "🔍 Checking for existing garden images..."
    
    # Look for potential garden images
    garden_images=$(ls server/images/ 2>/dev/null | grep -i -E "(garden|orchard|field|trees|landscape|farm|hero|wallpaper|background)" | head -3)
    
    if [ ! -z "$garden_images" ]; then
        echo "📸 Found potential garden images:"
        echo "$garden_images" | while read img; do
            echo "   🍎 $img"
        done
        echo ""
        echo "💡 If any of these are garden/orchard images, rename them to:"
        echo "   mv server/images/[current-name] server/images/apple-garden-wallpaper.jpg"
    else
        echo "📸 No garden images found yet."
        echo ""
        echo "🎨 Current homepage uses a beautiful apple-themed gradient"
        echo "   that resembles a garden atmosphere!"
    fi
else
    echo "❌ Images directory not found. Please run from project root."
fi

echo ""
echo "🎯 What happens when you add your wallpaper:"
echo "   ✅ Automatic detection and loading"
echo "   ✅ Beautiful dark overlay for text readability"
echo "   ✅ Responsive design for all devices"
echo "   ✅ Subtle floating animation effect"
echo "   ✅ Apple and leaf pattern overlay"
echo ""
echo "🌐 Check your homepage: http://localhost:3000"
echo "📱 Your apple garden wallpaper will look stunning!"
