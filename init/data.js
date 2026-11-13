
const sampleEvents = [

    {
        title: "CodeStorm 2026",
        description: "A 24-hour coding hackathon where developers collaborate to build innovative solutions to real-world problems.",
        teamSize: 4,
        location: "NMAM Institute of Technology, Nitte",
        mode: "Offline",
        date: new Date("2026-11-15"),
        bannerImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800"
    },

    {
        title: "AI Innovation Summit",
        description: "Explore the latest advancements in artificial intelligence, machine learning and generative AI.",
        teamSize: 2,
        location: "Online",
        mode: "Online",
        date: new Date("2026-11-20"),
        bannerImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800"
    },

    {
        title: "Battle of Bands",
        description: "An exciting musical competition where college bands compete and showcase their talent.",
        teamSize: 5,
        location: "Mangalore",
        mode: "Offline",
        date: new Date("2026-11-25"),
        bannerImage: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800"
    },

    {
        title: "Web Development Bootcamp",
        description: "A hands-on workshop covering HTML, CSS, JavaScript and modern web development practices.",
        teamSize: 1,
        location: "Online",
        mode: "Online",
        date: new Date("2026-12-01"),
        bannerImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
    },

    {
        title: "Campus Photography Contest",
        description: "Capture beautiful moments around campus and showcase your creativity through photography.",
        teamSize: 1,
        location: "NMAM Institute of Technology, Nitte",
        mode: "Offline",
        date: new Date("2026-12-05"),
        bannerImage: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800"
    },

    {
        title: "Startup Pitch Arena",
        description: "Present your startup ideas to industry experts and receive feedback from experienced entrepreneurs.",
        teamSize: 3,
        location: "Online",
        mode: "Online",
        date: new Date("2026-12-10"),
        bannerImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800"
    },

    {
        title: "Intercollege Football Cup",
        description: "A competitive football tournament bringing together teams from different colleges.",
        teamSize: 11,
        location: "Manipal Sports Complex",
        mode: "Offline",
        date: new Date("2026-12-12"),
        bannerImage: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800"
    },

    {
        title: "Dance Fusion Night",
        description: "An evening of energetic performances featuring classical, contemporary and western dance styles.",
        teamSize: 6,
        location: "Mangalore",
        mode: "Offline",
        date: new Date("2026-12-15"),
        bannerImage: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800"
    },

    {
        title: "Cybersecurity Essentials",
        description: "Learn about ethical hacking, network security, common vulnerabilities and digital safety.",
        teamSize: 1,
        location: "Online",
        mode: "Online",
        date: new Date("2026-12-18"),
        bannerImage: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800"
    },

    {
        title: "Robotics Challenge",
        description: "Design, build and program robots to complete exciting engineering challenges.",
        teamSize: 4,
        location: "NMAM Institute of Technology, Nitte",
        mode: "Offline",
        date: new Date("2026-12-20"),
        bannerImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800"
    },

    {
        title: "Creative Writing Workshop",
        description: "Improve storytelling, creative expression and writing skills with interactive activities.",
        teamSize: 1,
        location: "Online",
        mode: "Online",
        date: new Date("2027-01-05"),
        bannerImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800"
    },

    {
        title: "Business Case Competition",
        description: "Analyze real-world business problems and present strategic solutions to a judging panel.",
        teamSize: 4,
        location: "Manipal",
        mode: "Offline",
        date: new Date("2027-01-10"),
        bannerImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800"
    },

    {
        title: "Marathon for Change",
        description: "Participate in a community marathon promoting fitness, health and social awareness.",
        teamSize: 1,
        location: "Mangalore City",
        mode: "Offline",
        date: new Date("2027-01-15"),
        bannerImage: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800"
    },

    {
        title: "UI/UX Design Masterclass",
        description: "Explore user research, wireframing, prototyping and modern interface design principles.",
        teamSize: 1,
        location: "Online",
        mode: "Online",
        date: new Date("2027-01-18"),
        bannerImage: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800"
    },

    {
        title: "Cultural Fest - Utsav",
        description: "Celebrate art, culture and talent through music, dance, drama and traditional performances.",
        teamSize: 8,
        location: "NMAM Institute of Technology, Nitte",
        mode: "Offline",
        date: new Date("2027-01-22"),
        bannerImage: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800"
    },

    {
        title: "Photography Walk",
        description: "Explore the city through your camera lens with fellow photography enthusiasts.",
        teamSize: 2,
        location: "Udupi",
        mode: "Offline",
        date: new Date("2027-01-25"),
        bannerImage: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800"
    },

    {
        title: "Data Science with Python",
        description: "An introductory session on data analysis, visualization and machine learning using Python.",
        teamSize: 1,
        location: "Online",
        mode: "Online",
        date: new Date("2027-02-01"),
        bannerImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800"
    },

    {
        title: "Battle of Brains",
        description: "Test your general knowledge, logical reasoning and problem-solving abilities in an exciting quiz.",
        teamSize: 3,
        location: "Manipal Institute of Technology",
        mode: "Offline",
        date: new Date("2027-02-05"),
        bannerImage: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=800"
    },

    {
        title: "Open Mic Evening",
        description: "Showcase your poetry, comedy, music and storytelling talents on an open stage.",
        teamSize: 1,
        location: "Mangalore",
        mode: "Offline",
        date: new Date("2027-02-10"),
        bannerImage: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800"
    },

    {
        title: "Flutter App Development",
        description: "Build your first cross-platform mobile application through a practical development workshop.",
        teamSize: 2,
        location: "Online",
        mode: "Online",
        date: new Date("2027-02-15"),
        bannerImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9?w=800"
    },

    {
        title: "Green Earth Campaign",
        description: "Join environmental enthusiasts for a tree plantation and sustainability awareness drive.",
        teamSize: 5,
        location: "Nitte",
        mode: "Offline",
        date: new Date("2027-02-20"),
        bannerImage: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800"
    },

    {
        title: "Entrepreneurship Conclave",
        description: "Connect with entrepreneurs, investors and innovators to explore business opportunities.",
        teamSize: 1,
        location: "Bengaluru",
        mode: "Offline",
        date: new Date("2027-02-25"),
        bannerImage: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800"
    },

    {
        title: "Game Development Jam",
        description: "Collaborate with developers and designers to create an original game within a limited time.",
        teamSize: 4,
        location: "Online",
        mode: "Online",
        date: new Date("2027-03-05"),
        bannerImage: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800"
    },

    {
        title: "Annual Sports Meet",
        description: "Compete in athletics, badminton, basketball and several other sporting activities.",
        teamSize: 6,
        location: "NMAM Institute of Technology, Nitte",
        mode: "Offline",
        date: new Date("2027-03-12"),
        bannerImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800"
    },

    {
        title: "Digital Marketing Workshop",
        description: "Understand SEO, social media marketing, content strategy and digital branding.",
        teamSize: 1,
        location: "Online",
        mode: "Online",
        date: new Date("2027-03-20"),
        bannerImage: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800"
    }

];

module.exports = sampleEvents;
