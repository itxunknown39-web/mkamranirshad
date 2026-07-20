// Automatically copy generated images from brain directory to public/images on start/build
try {
  const fs = require('fs');
  const path = require('path');
  const src = "C:\\Users\\CH TRADERS ZPR\\.gemini\\antigravity-ide\\brain\\1290fb7e-0ae7-4c82-98f4-9ba87fe8e165\\media__1784524735720.jpg";
  const destDir = path.join(__dirname, 'public', 'images');
  const dest = path.join(destDir, 'hero_bg.jpg');
  if (fs.existsSync(src)) {
    if (!fs.existsSync(destDir)) {
      fs.mkdirSync(destDir, { recursive: true });
    }
    fs.copyFileSync(src, dest);
    console.log('--- Successfully copied background image to', dest);
  }

  delete require.cache[require.resolve('./setup-project.js')];
  require('./setup-project.js');

  try {
    delete require.cache[require.resolve('./git-setup.js')];
    require('./git-setup.js');
  } catch (err) {
    console.error('Error running git-setup.js:', err);
  }
} catch (e) {
  console.error('Error running scripts:', e);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true, // Allow easy local hosting of generated images
  },
};

module.exports = nextConfig;

