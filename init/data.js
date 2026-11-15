const mongoose=require("mongoose");
const sampleEvents =  [
            {
                title: "TechFest 2026",
                description: "Join us for an exciting technology festival featuring coding competitions, technical presentations, innovative projects and networking opportunities. Connect with fellow technology enthusiasts and explore emerging technologies.",
                teamSize: "4",
                location: "NMAM Institute of Technology, Nitte",
                mode: "Offline",
                date: new Date("2026-12-05"),
                bannerImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
                owner: new mongoose.Types.ObjectId("6af98b0e7662cd242bd57f11")
            },
            {
                title: "AI Innovation Summit",
                description: "Explore the future of artificial intelligence through expert talks, interactive sessions and discussions on machine learning, generative AI and responsible AI development. Perfect for students and professionals interested in AI.",
                teamSize: "3",
                location: "Online",
                mode: "Online",
                date: new Date("2026-12-12"),
                bannerImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e",
                owner: new mongoose.Types.ObjectId("6af98b0e7662cd242bd57f11")
            },
            {
                title: "CodeSprint Hackathon",
                description: "Put your programming skills to the test in a 24-hour hackathon. Build innovative solutions, collaborate with talented developers and compete for exciting prizes. Bring your ideas to life!",
                teamSize: "5",
                location: "Innovation Centre, Mangalore",
                mode: "Offline",
                date: new Date("2026-12-20"),
                bannerImage: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678",
                owner: new mongoose.Types.ObjectId("6af98b0e7662cd242bd57f11")
            },

            // USER 2 - 3 EVENTS
            {
                title: "Creative Canvas Workshop",
                description: "Discover your artistic side in this hands-on painting workshop. Learn basic painting techniques, experiment with different art styles and create your own masterpiece. All materials will be provided.",
                teamSize: "2",
                location: "Art Studio, Udupi",
                mode: "Offline",
                date: new Date("2026-12-08"),
                bannerImage: "https://images.unsplash.com/photo-1513364776144-60967b0f800f",
                owner: new mongoose.Types.ObjectId("6af98b4f7662cd242bd57f13")
            },
            {
                title: "Photography Walk",
                description: "Explore the beauty around you through your camera lens. Join fellow photography enthusiasts for a guided photography walk, learn composition techniques and capture stunning moments.",
                teamSize: "1",
                location: "Panambur Beach, Mangalore",
                mode: "Offline",
                date: new Date("2026-12-15"),
                bannerImage: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
                owner: new mongoose.Types.ObjectId("6af98b4f7662cd242bd57f13")
            },
            {
                title: "Startup Founders Meetup",
                description: "An interactive networking event for aspiring entrepreneurs, startup founders and innovators. Share experiences, discuss business ideas, discover collaboration opportunities and learn from industry professionals.",
                teamSize: "3",
                location: "Online",
                mode: "Online",
                date: new Date("2027-01-10"),
                bannerImage: "https://images.unsplash.com/photo-1556761175-b413da4baf72",
                owner: new mongoose.Types.ObjectId("6af98b4f7662cd242bd57f13")
            },

            // USER 3 - 2 EVENTS
            {
                title: "Digital Marketing Masterclass",
                description: "Learn the fundamentals of digital marketing, social media strategy, search engine optimization and content creation. This masterclass includes practical examples and actionable strategies for growing your online presence.",
                teamSize: "2",
                location: "Online",
                mode: "Online",
                date: new Date("2026-12-18"),
                bannerImage: "https://images.unsplash.com/photo-1553877522-43269d4ea984",
                owner: new mongoose.Types.ObjectId("6af98b387662cd242bd57f12")
            },
            {
                title: "Robotics Expo",
                description: "Experience the exciting world of robotics through live demonstrations, student projects and interactive exhibits. Discover automation technologies, robotic applications and innovative engineering solutions.",
                teamSize: "4",
                location: "Manipal Institute of Technology, Manipal",
                mode: "Offline",
                date: new Date("2027-01-15"),
                bannerImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e",
                owner: new mongoose.Types.ObjectId("6af98b387662cd242bd57f12")
            },

            // USER 4 - 2 EVENTS
            {
                title: "Music & Arts Festival",
                description: "Celebrate creativity at a vibrant festival featuring live music, dance performances, art exhibitions and cultural activities. Enjoy an evening filled with entertainment, creativity and community spirit.",
                teamSize: "6",
                location: "Town Hall, Mangalore",
                mode: "Offline",
                date: new Date("2027-01-20"),
                bannerImage: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30",
                owner: new mongoose.Types.ObjectId("6af98b6b7662cd242bd57f14")
            },
            {
                title: "Career Connect 2026",
                description: "Connect with industry professionals, recruiters and experienced mentors. Explore career opportunities, receive resume guidance, participate in mock interviews and gain insights into different career paths.",
                teamSize: "3",
                location: "Online",
                mode: "Online",
                date: new Date("2027-01-25"),
                bannerImage: "https://images.unsplash.com/photo-1521737711867-e3b97375f902",
                owner: new mongoose.Types.ObjectId("6af98b6b7662cd242bd57f14")
            }
        ];


module.exports = sampleEvents;
