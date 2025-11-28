import Tesseract from 'tesseract.js';
import { validateMedicineData } from './medicineDatabase';

/**
 * Extract medicine information from prescription image using OCR
 * @param {string} imageData - Base64 encoded image data
 * @returns {Promise<Array>} Array of extracted and validated medicine objects
 */
export async function extractMedicineFromImage(imageData) {
  try {
    // Use Tesseract.js for OCR
    const result = await Tesseract.recognize(imageData, 'eng', {
      logger: (m) => console.log(m)
    });

    const text = result.data.text;
    console.log('Extracted text:', text);

    // Parse the extracted text to find medicine information
    const rawMedicines = parseMedicineText(text);
    
    // Validate and auto-correct each medicine
    const validatedMedicines = rawMedicines.map(medicine => {
      const validation = validateMedicineData(medicine);
      return {
        ...validation.validated,
        confidence: validation.confidence,
        needsReview: validation.needsReview,
        corrections: validation.corrections,
        original: validation.original
      };
    });
    
    return validatedMedicines;
  } catch (error) {
    console.error('OCR Error:', error);
    throw new Error('Failed to extract text from image');
  }
}

/**
 * Parse extracted text to identify medicine details
 * This is a simplified parser - can be enhanced with AI/ML
 */
function parseMedicineText(text) {
  const medicines = [];
  const lines = text.split('\n').filter(line => line.trim().length > 0);

  // Common medicine name patterns and dosage patterns
  const dosagePattern = /(\d+\s*(?:mg|mcg|g|ml|tablet|capsule|tab|cap))/gi;
  const frequencyPattern = /(once|twice|thrice|daily|morning|evening|night|after meals|before meals)/gi;

  let currentMedicine = null;

  lines.forEach((line, index) => {
    const trimmedLine = line.trim();
    
    // Skip very short lines or common prescription headers
    if (trimmedLine.length < 3 || 
        /^(rx|prescription|doctor|patient|date)/i.test(trimmedLine)) {
      return;
    }

    // Check if line contains dosage information
    const dosageMatch = trimmedLine.match(dosagePattern);
    const frequencyMatch = trimmedLine.match(frequencyPattern);

    // If we find a potential medicine name (capitalized or longer text)
    if (trimmedLine.length > 3 && !currentMedicine) {
      currentMedicine = {
        name: trimmedLine.split(/\s+/).slice(0, 3).join(' '), // Take first few words
        dosage: dosageMatch ? dosageMatch[0] : '1 tablet',
        frequency: frequencyMatch ? frequencyMatch.join(', ') : 'As directed',
        instructions: 'Take as prescribed by doctor'
      };
    }

    // If we have dosage info, update current medicine
    if (dosageMatch && currentMedicine) {
      currentMedicine.dosage = dosageMatch[0];
    }

    // If we have frequency info, update current medicine
    if (frequencyMatch && currentMedicine) {
      currentMedicine.frequency = frequencyMatch.join(', ');
    }

    // If we've collected enough info or reached a new medicine, save it
    if (currentMedicine && (index === lines.length - 1 || 
        (lines[index + 1] && lines[index + 1].trim().length > 10))) {
      medicines.push(currentMedicine);
      currentMedicine = null;
    }
  });

  // If no medicines were parsed, create a default entry for manual editing
  if (medicines.length === 0) {
    medicines.push({
      name: 'Medicine Name',
      dosage: '1 tablet',
      frequency: 'Twice daily',
      instructions: 'Please edit the extracted information'
    });
  }

  return medicines;
}

/**
 * Alternative: Use AI-based extraction (placeholder for Kiro AI integration)
 * This would connect to your backend AI service
 */
export async function extractMedicineWithAI(imageData) {
  try {
    // This is a placeholder for AI-based extraction
    // In production, this would call your Kiro AI backend
    const response = await fetch('/api/extract-medicine', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ image: imageData })
    });

    if (!response.ok) {
      throw new Error('AI extraction failed');
    }

    const data = await response.json();
    return data.medicines;
  } catch (error) {
    console.error('AI Extraction Error:', error);
    // Fallback to OCR
    return extractMedicineFromImage(imageData);
  }
}
