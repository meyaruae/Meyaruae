#!/bin/bash

echo "🏗️  Building Meyar Website (meyaruae.com)..."

# Build the project
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo "📁 Creating deployment folder..."
    
    # Create deployment directory
    mkdir -p deployment
    
    # Copy build files
    echo "📋 Copying build files..."
    cp -r build/* deployment/
    
    # Copy .htaccess file
    echo "⚙️  Copying .htaccess file..."
    cp public/.htaccess deployment/
    
    # Create deployment instructions
    echo "📝 Creating deployment instructions..."
    cat > deployment/DEPLOYMENT_INSTRUCTIONS.txt << EOF
MEYAR WEBSITE - GODADDY DEPLOYMENT (meyaruae.com)
=================================================

1. LOGIN TO YOUR GODADDY ACCOUNT
   - Go to https://godaddy.com
   - Sign in to your account
   - Navigate to "My Products" > "Web Hosting"

2. POINT DOMAIN TO HOSTING (if not already)
   - Ensure meyaruae.com is assigned to this hosting plan
   - In "My Products", click "DNS" for meyaruae.com and set A record to your hosting IP, or use GoDaddy's nameservers for the hosting plan

3. ACCESS FILE MANAGER
   - Click "Manage" on your hosting plan
   - Open "File Manager" or "cPanel File Manager"
   - Navigate to the "public_html" folder (this is the root for meyaruae.com)

4. UPLOAD FILES
   - Delete all existing files in public_html (if any), except keep a backup if needed
   - Upload ALL files from this deployment folder into public_html
   - Ensure .htaccess is uploaded (enable "Show hidden files" in File Manager if needed)

5. VERIFY DEPLOYMENT
   - Visit https://meyaruae.com
   - Test all navigation links and sections
   - Test the booking form
   - Check mobile responsiveness

6. TROUBLESHOOTING
   - Blank page: ensure .htaccess was uploaded (required for SPA)
   - 404 on refresh: .htaccess must be in public_html
   - Images/assets missing: upload entire build; check file permissions (644 for files, 755 for folders)
   - SSL: in GoDaddy hosting, enable free SSL (cPanel > SSL/TLS or "SSL Certificate")

TECHNICAL DETAILS:
- Domain: meyaruae.com
- Built with React + TypeScript, Tailwind CSS
- Static build; Apache .htaccess handles routing
EOF
    
    echo "🎉 Deployment package ready!"
    echo "📦 Files are in the 'deployment' folder"
    echo "📖 See DEPLOYMENT_INSTRUCTIONS.txt for detailed steps"
    echo ""
    echo "Next steps:"
    echo "1. Upload contents of 'deployment' folder to your GoDaddy public_html"
    echo "2. Visit your domain to verify the site works"
    echo "3. Test all functionality and responsiveness"
else
    echo "❌ Build failed!"
    exit 1
fi