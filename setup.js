#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🧘‍♀️ Yoga Club NITK - Project Setup');
console.log('=====================================\n');

// Check if .env exists
if (!fs.existsSync('.env')) {
    console.log('📝 Creating .env file from template...');
    try {
        fs.copyFileSync('.env.example', '.env');
        console.log('✅ Created .env file');
        console.log('⚠️  Please update the database credentials in .env file\n');
    } catch (error) {
        console.log('❌ Error creating .env file:', error.message);
    }
} else {
    console.log('✅ .env file already exists\n');
}

// Create uploads directory
if (!fs.existsSync('uploads')) {
    console.log('📁 Creating uploads directory...');
    try {
        fs.mkdirSync('uploads');
        fs.writeFileSync('uploads/.gitkeep', '');
        console.log('✅ Created uploads directory\n');
    } catch (error) {
        console.log('❌ Error creating uploads directory:', error.message);
    }
} else {
    console.log('✅ Uploads directory already exists\n');
}

// Install dependencies
console.log('📦 Installing Node.js dependencies...');
try {
    execSync('npm install', { stdio: 'inherit' });
    console.log('✅ Dependencies installed successfully\n');
} catch (error) {
    console.log('❌ Error installing dependencies:', error.message);
    console.log('Please run "npm install" manually\n');
}

console.log('🎉 Setup Complete!');
console.log('\nNext steps:');
console.log('1. Update database credentials in .env file');
console.log('2. Make sure MySQL is running');
console.log('3. Create database: CREATE DATABASE yoga_club_nitk;');
console.log('4. Import schema: mysql -u root -p yoga_club_nitk < database/schema.sql');
console.log('5. (Optional) Import sample data: mysql -u root -p yoga_club_nitk < database/sample_data.sql');
console.log('6. Start the server: npm start');
console.log('\n🌐 Your app will be available at: http://localhost:3000');
console.log('\nFor detailed instructions, check the README.md file!');