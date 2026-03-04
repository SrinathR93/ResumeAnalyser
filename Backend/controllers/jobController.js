const supabase = require('../config/supabaseClient');

const MOCK_JOBS = [
    {
        id: "mock-1",
        title: "Frontend Developer",
        company: "TechNova Solutions",
        location: "San Francisco, CA",
        salary: "$100k - $130k",
        type: "Full-time",
        level: "Entry/Mid",
        required_skills: ["React", "TypeScript", "Tailwind CSS"],
        logoColor: "bg-blue-100 text-blue-600"
    },
    {
        id: "mock-2",
        title: "Full Stack Engineer",
        company: "Innovate AI",
        location: "Remote",
        salary: "$110k - $140k",
        type: "Full-time",
        level: "Entry Level",
        required_skills: ["Node.js", "React", "PostgreSQL"],
        logoColor: "bg-purple-100 text-purple-600"
    },
    {
        id: "mock-3",
        title: "UI/UX Designer",
        company: "Creative Studio",
        location: "New York, NY",
        salary: "$90k - $120k",
        type: "Contract",
        level: "Mid Level",
        required_skills: ["Figma", "UI Design", "Prototyping"],
        logoColor: "bg-pink-100 text-pink-600"
    },
    {
        id: "mock-4",
        title: "Backend Reviewer",
        company: "CodeSecure",
        location: "Austin, TX",
        salary: "$105k - $135k",
        type: "Full-time",
        level: "Senior",
        required_skills: ["Python", "Django", "Security"],
        logoColor: "bg-green-100 text-green-600"
    }
];

const recommendJobs = async (req, res) => {
    try {
        const { skills = [] } = req.body;

        // Normalize requested skills
        const lowerRequestedSkills = skills.map(s => s.toLowerCase());

        let jobsList = MOCK_JOBS;

        // Try to fetch real jobs from Supabase if available
        if (supabase) {
            try {
                const { data, error } = await supabase.from('jobs').select('*');
                if (!error && data && data.length > 0) {
                    jobsList = data.map(dbJob => ({
                        id: dbJob.id,
                        title: dbJob.title,
                        company: dbJob.company_id || "Real Company", // Ideally we fetch company name too
                        location: "Remote", // Default
                        salary: "TBD",
                        type: "Full-time",
                        level: "Varies",
                        required_skills: dbJob.required_skills || [],
                        logoColor: "bg-indigo-100 text-indigo-600"
                    }));
                }
            } catch (err) {
                console.warn("Supabase fetch failed, using local mock jobs:", err.message);
            }
        }

        // Calculate match scores
        const recommendedJobs = jobsList.map(job => {
            let matchScore = 0;
            let matchedSkills = [];

            if (lowerRequestedSkills.length > 0) {
                // Determine overlaps
                const jobSkills = Array.isArray(job.required_skills) ? job.required_skills : [];

                matchedSkills = jobSkills.filter(js => {
                    const jsLower = js.toLowerCase();
                    return lowerRequestedSkills.some(rs => jsLower.includes(rs) || rs.includes(jsLower));
                });

                if (jobSkills.length > 0) {
                    matchScore = Math.floor((matchedSkills.length / jobSkills.length) * 100);
                }

                // Add a baseline score so jobs don't appear as 0%
                matchScore = Math.max(matchScore, Math.floor(Math.random() * 20) + 40);
            } else {
                // If no skills provided, give random good scores (baseline recommendation)
                matchScore = Math.floor(Math.random() * 30) + 70;
                matchedSkills = job.required_skills ? job.required_skills.slice(0, 3) : [];
            }

            return {
                ...job,
                matchScore,
                matchedSkills
            };
        });

        // Sort by match score
        recommendedJobs.sort((a, b) => b.matchScore - a.matchScore);

        res.json(recommendedJobs);
    } catch (err) {
        console.error("Critical Error recommending jobs:", err);
        res.status(500).json({ error: "Server Error", details: err.message });
    }
};

module.exports = { recommendJobs };
