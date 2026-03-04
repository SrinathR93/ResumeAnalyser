const express = require('express');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const path = require('path');
const fs = require('fs');
const { calculateATSScore } = require('../utils/resumeAnalyzer');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const fileFilter = (req, file, cb) => {
    const allowed = ['.pdf', '.doc', '.docx'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) {
        cb(null, true);
    } else {
        cb(new Error('Only PDF and Word documents are supported'), false);
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB max
});

/**
 * POST /api/upload/resume
 * Accepts a file upload, extracts text, and returns a real ATS score.
 */
router.post('/resume', upload.single('resume'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const ext = path.extname(req.file.originalname).toLowerCase();
        let extractedText = '';
        const fileBuffer = fs.readFileSync(req.file.path);

        if (ext === '.pdf') {
            // Parse PDF buffer
            try {
                const pdfData = await pdfParse(fileBuffer);
                extractedText = pdfData.text || '';
            } catch (pdfErr) {
                console.error('PDF parse error:', pdfErr.message);
                return res.status(400).json({
                    error: 'Could not parse the PDF. Ensure it is a text-based PDF (not a scanned image).',
                });
            }
        } else if (ext === '.doc' || ext === '.docx') {
            // For .docx, convert buffer to string (basic extraction)
            extractedText = fileBuffer.toString('utf-8');
            // Clean up binary characters for .docx (it's XML-based, so strip tags)
            extractedText = extractedText
                .replace(/<[^>]+>/g, ' ')
                .replace(/[^\x20-\x7E\n\r\t]/g, ' ')
                .replace(/\s+/g, ' ')
                .trim();
        }

        if (!extractedText || extractedText.trim().length < 20) {
            return res.status(400).json({
                error: 'Could not extract meaningful text from the file. Try uploading a text-based PDF.',
            });
        }

        // Analyze the resume
        const analysis = calculateATSScore(extractedText);

        // Generate Analysis Report File
        const reportContent = `===========================================
        ATS RESUME ANALYSIS REPORT
===========================================

File Name: ${req.file.originalname}
Overall ATS Match Score: ${analysis.score} / 100

-------------------------------------------
1. KEYWORD & SKILLS EXTRACTED
-------------------------------------------
Technical Skills: 
${analysis.details.technicalSkills.length > 0 ? analysis.details.technicalSkills.join(', ') : 'None detected'}

Soft Skills: 
${analysis.details.softSkills.length > 0 ? analysis.details.softSkills.join(', ') : 'None detected'}

Experience Range: Up to ${analysis.details.experience.maxYears} years detected

-------------------------------------------
2. IMPROVEMENT RECOMMENDATIONS
-------------------------------------------
${analysis.improvements.length > 0 ? analysis.improvements.map(imp => `[${imp.type.toUpperCase()}] ${imp.title}\n  - ${imp.description}`).join('\n\n') : 'No major improvements needed!'}

-------------------------------------------
Generated automatically by RecruitPro
`;

        const reportFilename = 'report-' + Date.now() + '.txt';
        fs.writeFileSync(path.join('uploads', reportFilename), reportContent);

        const fullUrl = `${req.protocol}://${req.get('host')}`;

        // Return the result
        res.json({
            success: true,
            fileName: req.file.originalname,
            fileUrl: `${fullUrl}/uploads/${req.file.filename}`,
            reportUrl: `${fullUrl}/uploads/${reportFilename}`,
            score: analysis.score,
            breakdown: analysis.breakdown,
            details: analysis.details,
            improvements: analysis.improvements,
        });

    } catch (err) {
        console.error('Upload/analysis error:', err);
        res.status(500).json({ error: 'Server error processing resume', details: err.message });
    }
});

module.exports = router;
