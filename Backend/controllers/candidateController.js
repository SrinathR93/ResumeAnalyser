const supabase = require('../config/supabaseClient');

// In-memory fallback
let localCandidates = [
    { id: 1, name: "Maria Garcia", email: "maria.g@tech.com", score: 95, gpa: 3.95, skills: ["React", "Node.js", "AWS"], exp: "5 Years" }
];

const getCandidates = async (req, res) => {
    // Try Supabase first
    if (supabase) {
        try {
            const { data, error } = await supabase.from('candidates').select('*');
            if (!error && data) {
                return res.json(data);
            }
        } catch (err) {
            console.warn("Supabase fetch failed, using local data:", err.message);
        }
    }
    // Fallback
    res.json(localCandidates);
};

const createCandidate = async (req, res) => {
    try {
        const { name, email, skills, exp, gpa } = req.body;

        const newCandidate = {
            name: name || "Unknown Candidate",
            email: email || "no-email@example.com",
            skills: skills || [],
            exp: exp || "0 Years",
            gpa: gpa || 0,
            score: Math.floor(Math.random() * 30) + 70,
        };

        let savedCandidate = null;

        // Try Supabase
        if (supabase) {
            try {
                const { data, error } = await supabase
                    .from('candidates')
                    .insert([newCandidate])
                    .select();

                if (data && !error) {
                    savedCandidate = data[0];
                } else {
                    console.error("Supabase insert error:", error);
                }
            } catch (err) {
                console.error("Supabase connection error:", err);
            }
        }

        // Fallback if Supabase failed
        if (!savedCandidate) {
            console.log("Using local fallback for storage");
            savedCandidate = { ...newCandidate, id: localCandidates.length + 1 };
            localCandidates.push(savedCandidate);
        }

        res.status(201).json(savedCandidate);
    } catch (err) {
        console.error("Critical Error:", err);
        res.status(500).json({ error: "Server Error", details: err.message });
    }
};

module.exports = { getCandidates, createCandidate };
