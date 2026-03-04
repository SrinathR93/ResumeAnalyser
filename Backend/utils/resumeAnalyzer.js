/**
 * Resume Analyzer — Extracts text from PDF and produces a real ATS score
 * based on multiple criteria so that different resumes get different scores.
 */

// ─── Keyword & Section Dictionaries ────────────────────────────────────────

const TECHNICAL_SKILLS = [
    // Programming Languages
    'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'ruby', 'go',
    'rust', 'swift', 'kotlin', 'php', 'scala', 'perl', 'r', 'matlab', 'dart',
    // Frontend
    'react', 'angular', 'vue', 'next.js', 'nextjs', 'svelte', 'html', 'css',
    'sass', 'tailwind', 'bootstrap', 'jquery', 'redux', 'webpack', 'vite',
    // Backend
    'node.js', 'nodejs', 'express', 'django', 'flask', 'spring', 'fastapi',
    'rails', 'laravel', 'asp.net', 'graphql', 'rest', 'restful',
    // Databases
    'sql', 'mysql', 'postgresql', 'mongodb', 'redis', 'firebase', 'supabase',
    'dynamodb', 'cassandra', 'elasticsearch', 'oracle', 'sqlite',
    // Cloud & DevOps
    'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'jenkins', 'terraform',
    'ci/cd', 'linux', 'nginx', 'github actions', 'ansible',
    // Data Science & AI
    'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'pandas',
    'numpy', 'scikit-learn', 'nlp', 'computer vision', 'data analysis',
    'artificial intelligence', 'neural network',
    // Mobile
    'react native', 'flutter', 'ios', 'android', 'swiftui',
    // Tools
    'git', 'jira', 'figma', 'postman', 'vs code', 'agile', 'scrum',
];

const SOFT_SKILLS = [
    'leadership', 'communication', 'teamwork', 'problem solving',
    'problem-solving', 'collaboration', 'adaptability', 'critical thinking',
    'time management', 'creativity', 'mentoring', 'presentation',
    'project management', 'strategic', 'analytical',
];

const ACTION_VERBS = [
    'led', 'developed', 'implemented', 'designed', 'managed', 'created',
    'optimized', 'improved', 'built', 'delivered', 'launched', 'drove',
    'spearheaded', 'engineered', 'architected', 'collaborated', 'automated',
    'resolved', 'achieved', 'increased', 'decreased', 'reduced', 'mentored',
    'supervised', 'coordinated', 'established', 'initiated', 'streamlined',
    'transformed', 'analyzed', 'conducted', 'facilitated', 'generated',
    'negotiated', 'presented', 'published', 'researched', 'trained',
];

const EXPECTED_SECTIONS = [
    { names: ['experience', 'work experience', 'professional experience', 'employment', 'work history'], label: 'Experience' },
    { names: ['education', 'academic', 'academics', 'qualifications'], label: 'Education' },
    { names: ['skills', 'technical skills', 'core competencies', 'technologies', 'proficiencies'], label: 'Skills' },
    { names: ['projects', 'personal projects', 'academic projects', 'portfolio'], label: 'Projects' },
    { names: ['summary', 'objective', 'profile', 'about me', 'professional summary', 'career objective'], label: 'Summary' },
    { names: ['certifications', 'certificates', 'licenses', 'credentials'], label: 'Certifications' },
    { names: ['achievements', 'awards', 'honors', 'accomplishments'], label: 'Achievements' },
];

// ─── Analysis Functions ────────────────────────────────────────────────────

function analyzeSkills(text) {
    const lower = text.toLowerCase();
    const found = [];

    for (const skill of TECHNICAL_SKILLS) {
        // Use word-boundary matching for short skills to avoid false positives
        const pattern = skill.length <= 3
            ? new RegExp(`\\b${escapeRegex(skill)}\\b`, 'i')
            : new RegExp(escapeRegex(skill), 'i');
        if (pattern.test(lower)) {
            found.push(skill);
        }
    }
    return found;
}

function analyzeSoftSkills(text) {
    const lower = text.toLowerCase();
    return SOFT_SKILLS.filter(s => lower.includes(s));
}

function analyzeActionVerbs(text) {
    const lower = text.toLowerCase();
    const words = lower.split(/\s+/);
    return ACTION_VERBS.filter(v => words.includes(v));
}

function analyzeSections(text) {
    const lower = text.toLowerCase();
    const found = [];
    const missing = [];

    for (const section of EXPECTED_SECTIONS) {
        const hasSection = section.names.some(name => lower.includes(name));
        if (hasSection) {
            found.push(section.label);
        } else {
            missing.push(section.label);
        }
    }
    return { found, missing };
}

function analyzeContactInfo(text) {
    const checks = {
        email: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(text),
        phone: /(\+?\d{1,3}[-.\s]?)?(\(?\d{2,4}\)?[-.\s]?)?\d{3,4}[-.\s]?\d{4}/.test(text),
        linkedin: /linkedin\.com|linkedin/i.test(text),
        github: /github\.com|github/i.test(text),
        portfolio: /portfolio|website|\.com|\.io|\.dev/i.test(text),
    };
    return checks;
}

function analyzeQuantification(text) {
    // Look for numbers in context of achievements: percentages, dollar amounts, counts
    const percentages = (text.match(/\d+\s*%/g) || []).length;
    const dollars = (text.match(/\$[\d,.]+/g) || []).length;
    const bigNumbers = (text.match(/\b\d{2,}\b/g) || []).length; // numbers with 2+ digits
    return { percentages, dollars, bigNumbers, total: percentages + dollars + bigNumbers };
}

function analyzeFormatting(text) {
    const lines = text.split('\n').filter(l => l.trim().length > 0);
    const totalLength = text.length;
    const wordCount = text.split(/\s+/).filter(w => w.length > 0).length;
    const avgLineLength = lines.length > 0 ? totalLength / lines.length : 0;
    const hasBullets = /[•\-–—▪◦●]/.test(text);
    const bulletCount = (text.match(/[•\-–—▪◦●]\s/g) || []).length;

    return {
        lineCount: lines.length,
        wordCount,
        avgLineLength,
        hasBullets,
        bulletCount,
        isGoodLength: wordCount >= 200 && wordCount <= 1200,
    };
}

function analyzeExperience(text) {
    const lower = text.toLowerCase();
    // Try to detect years of experience
    const yearMatches = text.match(/(\d+)\+?\s*years?\s*(of\s*)?(experience|exp)/gi) || [];
    let maxYears = 0;
    for (const m of yearMatches) {
        const num = parseInt(m.match(/\d+/)?.[0] || '0');
        if (num > maxYears) maxYears = num;
    }

    // Count company/role-like mentions (date patterns like 2020-2023, Jan 2020 - Present, etc.)
    const dateRanges = (text.match(/\b(19|20)\d{2}\s*[-–—to]+\s*((19|20)\d{2}|present|current)/gi) || []).length;

    return { maxYears, dateRanges };
}

function analyzeEducation(text) {
    const lower = text.toLowerCase();
    const degrees = {
        phd: /ph\.?d|doctorate|doctoral/i.test(text),
        masters: /master'?s?|m\.?s\.?|m\.?a\.?|mba|m\.?tech/i.test(text),
        bachelors: /bachelor'?s?|b\.?s\.?|b\.?a\.?|b\.?e\.?|b\.?tech/i.test(text),
        associate: /associate'?s?|a\.?s\.?|a\.?a\.?/i.test(text),
    };

    const gpaMatch = text.match(/(?:gpa|cgpa|grade)[:\s]*(\d\.?\d*)/i);
    const gpa = gpaMatch ? parseFloat(gpaMatch[1]) : null;

    return { degrees, gpa };
}

// ─── Score Calculation ─────────────────────────────────────────────────────

function calculateATSScore(text) {
    const techSkills = analyzeSkills(text);
    const softSkills = analyzeSoftSkills(text);
    const actionVerbs = analyzeActionVerbs(text);
    const sections = analyzeSections(text);
    const contact = analyzeContactInfo(text);
    const quant = analyzeQuantification(text);
    const format = analyzeFormatting(text);
    const experience = analyzeExperience(text);
    const education = analyzeEducation(text);

    // ── Score Components (total = 100) ───────────────────────────────────

    // 1. Technical Skills (max 25 points)
    let skillScore = 0;
    if (techSkills.length >= 15) skillScore = 25;
    else if (techSkills.length >= 10) skillScore = 22;
    else if (techSkills.length >= 7) skillScore = 18;
    else if (techSkills.length >= 5) skillScore = 15;
    else if (techSkills.length >= 3) skillScore = 10;
    else if (techSkills.length >= 1) skillScore = 5;
    else skillScore = 2;

    // 2. Sections Completeness (max 20 points)
    const sectionRatio = sections.found.length / EXPECTED_SECTIONS.length;
    const sectionScore = Math.round(sectionRatio * 20);

    // 3. Action Verbs & Language (max 10 points)
    let verbScore = 0;
    if (actionVerbs.length >= 10) verbScore = 10;
    else if (actionVerbs.length >= 7) verbScore = 8;
    else if (actionVerbs.length >= 4) verbScore = 6;
    else if (actionVerbs.length >= 2) verbScore = 4;
    else if (actionVerbs.length >= 1) verbScore = 2;

    // 4. Quantification / Metrics (max 10 points)
    let quantScore = 0;
    if (quant.total >= 8) quantScore = 10;
    else if (quant.total >= 5) quantScore = 8;
    else if (quant.total >= 3) quantScore = 6;
    else if (quant.total >= 1) quantScore = 3;

    // 5. Contact Information (max 10 points)
    const contactPoints = [contact.email, contact.phone, contact.linkedin, contact.github, contact.portfolio];
    const contactScore = contactPoints.filter(Boolean).length * 2;

    // 6. Formatting (max 10 points)
    let formatScore = 0;
    if (format.hasBullets) formatScore += 3;
    if (format.isGoodLength) formatScore += 4;
    if (format.bulletCount >= 5) formatScore += 3;
    else if (format.bulletCount >= 2) formatScore += 1;
    formatScore = Math.min(formatScore, 10);

    // 7. Experience (max 8 points)
    let expScore = 0;
    if (experience.maxYears >= 5) expScore = 8;
    else if (experience.maxYears >= 3) expScore = 6;
    else if (experience.maxYears >= 1) expScore = 4;
    else if (experience.dateRanges >= 1) expScore = 3;
    else expScore = 1;

    // 8. Education (max 5 points)
    let eduScore = 0;
    if (education.degrees.phd) eduScore = 5;
    else if (education.degrees.masters) eduScore = 4;
    else if (education.degrees.bachelors) eduScore = 3;
    else if (education.degrees.associate) eduScore = 2;
    else eduScore = 1;

    // 9. Soft Skills (max 2 points)
    let softScore = softSkills.length >= 3 ? 2 : softSkills.length >= 1 ? 1 : 0;

    // ── Total ────────────────────────────────────────────────────────────
    const totalScore = skillScore + sectionScore + verbScore + quantScore
        + contactScore + formatScore + expScore + eduScore + softScore;

    // Clamp between 0 and 100
    const finalScore = Math.max(0, Math.min(100, totalScore));

    // ── Build improvements list ──────────────────────────────────────────
    const improvements = [];

    if (techSkills.length < 5) {
        improvements.push({
            title: 'Add More Technical Skills',
            description: `Only ${techSkills.length} technical skill(s) detected. Include relevant technologies, frameworks, and tools.`,
            type: 'critical',
        });
    }

    for (const missing of sections.missing) {
        if (missing === 'Certifications' || missing === 'Achievements') {
            improvements.push({
                title: `Missing "${missing}" Section`,
                description: `Adding a ${missing} section can boost your ATS score and credibility.`,
                type: 'info',
            });
        } else {
            improvements.push({
                title: `Missing "${missing}" Section`,
                description: `Most ATS systems expect a ${missing} section. Adding it can significantly improve your score.`,
                type: 'critical',
            });
        }
    }

    if (actionVerbs.length < 4) {
        improvements.push({
            title: 'Use Stronger Action Verbs',
            description: 'Start bullet points with verbs like "Led", "Developed", "Optimized", "Engineered" to show impact.',
            type: 'warning',
        });
    }

    if (quant.total < 3) {
        improvements.push({
            title: 'Add Quantifiable Results',
            description: 'Include metrics such as "Increased revenue by 20%" or "Managed team of 8" to demonstrate impact.',
            type: 'critical',
        });
    }

    if (!contact.linkedin) {
        improvements.push({
            title: 'Add LinkedIn Profile',
            description: 'Including your LinkedIn URL helps recruiters verify your background.',
            type: 'warning',
        });
    }

    if (!contact.github) {
        improvements.push({
            title: 'Add GitHub/Portfolio Link',
            description: 'A link to your code or portfolio demonstrates your technical abilities.',
            type: 'warning',
        });
    }

    if (!format.isGoodLength) {
        improvements.push({
            title: 'Adjust Resume Length',
            description: format.wordCount < 200
                ? 'Your resume is too short. Aim for 300-800 words with detailed achievements.'
                : 'Your resume is very long. Consider trimming to 1-2 pages for better readability.',
            type: 'warning',
        });
    }

    if (!format.hasBullets) {
        improvements.push({
            title: 'Use Bullet Points',
            description: 'Bullet points improve readability and are parsed better by ATS systems.',
            type: 'info',
        });
    }

    if (softSkills.length === 0) {
        improvements.push({
            title: 'Mention Soft Skills',
            description: 'Include soft skills like "Leadership", "Collaboration", or "Problem Solving" in context.',
            type: 'info',
        });
    }

    return {
        score: finalScore,
        breakdown: {
            skillScore,
            sectionScore,
            verbScore,
            quantScore,
            contactScore,
            formatScore,
            expScore,
            eduScore,
            softScore,
        },
        details: {
            technicalSkills: techSkills,
            softSkills,
            actionVerbs,
            sectionsFound: sections.found,
            sectionsMissing: sections.missing,
            contact,
            quantification: quant,
            formatting: {
                wordCount: format.wordCount,
                lineCount: format.lineCount,
                hasBullets: format.hasBullets,
                bulletCount: format.bulletCount,
            },
            experience,
            education,
        },
        improvements: improvements.slice(0, 6), // Return top 6 improvements
    };
}

// ── Helpers ──────────────────────────────────────────────────────────────

function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

module.exports = { calculateATSScore };
