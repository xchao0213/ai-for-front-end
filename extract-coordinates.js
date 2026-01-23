const fs = require('fs');
const path = require('path');

// Function to extract coordinates from a JSON file
function extractCoordinates(filePath) {
  try {
    console.log(`Processing ${filePath}...`);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    
    if (data.data && data.data.posList && Array.isArray(data.data.posList)) {
      return data.data.posList.map(pos => `"${pos.lng},${pos.lat}"`);
    }
    return [];
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return [];
  }
}

// Main function
function main() {
  const file78Path = path.join(__dirname, '78.json');
  const file910Path = path.join(__dirname, '910.json');
  const outputPath = path.join(__dirname, 'coordinates-dot-format.csv');
  
  console.log('Starting coordinate extraction...');
  
  // Extract coordinates from both files
  const coordinates78 = extractCoordinates(file78Path);
  const coordinates910 = extractCoordinates(file910Path);
  
  console.log(`Extracted ${coordinates78.length} coordinates from 78.json`);
  console.log(`Extracted ${coordinates910.length} coordinates from 910.json`);
  
  // Combine all coordinates
  const allCoordinates = [...coordinates78, ...coordinates910];
  
  // Create CSV content
  const csvContent = allCoordinates.join('\n');
  
  // Write to CSV file
  fs.writeFileSync(outputPath, csvContent, 'utf8');
  
  console.log(`Successfully created ${outputPath} with ${allCoordinates.length} coordinate pairs`);
  console.log('Format: lng.lat (one value per line)');
}

// Run the script
main();