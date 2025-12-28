import mongoose from 'mongoose';
import { ENV } from '../config/env.js';
import Event from '../models/Event.js';
import Project from '../models/Project.js';
import Member from '../models/Member.js';
import Timeline_events from '../models/Timeline_Events.js';

// Sample Events
const sampleEvents = [
    {
        name: "IoT Workshop: Getting Started with Arduino",
        date: "2024-02-15",
        time: "10:00 AM - 2:00 PM",
        location: "Tech Lab, Building A",
        description: "Learn the basics of IoT development with Arduino. Hands-on workshop covering sensors, actuators, and basic programming.",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
    },
    {
        name: "Smart Home Automation Hackathon",
        date: "2024-03-20",
        time: "9:00 AM - 6:00 PM",
        location: "Innovation Center",
        description: "24-hour hackathon focused on building smart home solutions using IoT devices and cloud platforms.",
        image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800"
    },
    {
        name: "Guest Lecture: Future of IoT in Healthcare",
        date: "2024-04-10",
        time: "3:00 PM - 5:00 PM",
        location: "Auditorium Hall",
        description: "Industry expert discusses the transformative role of IoT in modern healthcare systems and medical devices.",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800"
    },
    {
        name: "Raspberry Pi Project Showcase",
        date: "2024-05-05",
        time: "11:00 AM - 4:00 PM",
        location: "Exhibition Hall",
        description: "Students showcase their innovative Raspberry Pi projects ranging from home automation to robotics.",
        image: "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=800"
    },
    {
        name: "IoT Security Workshop",
        date: "2024-06-12",
        time: "2:00 PM - 5:00 PM",
        location: "Cyber Security Lab",
        description: "Learn about security challenges in IoT and best practices for securing connected devices.",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800"
    }
];

// Sample Projects
const sampleProjects = [
    {
        title: "Smart Irrigation System",
        description: "An IoT-based automated irrigation system using soil moisture sensors and weather API integration to optimize water usage in agriculture.",
        tags: ["IoT", "Arduino", "Sensors", "Agriculture"],
        github: "https://github.com/intel-iot-club/smart-irrigation",
        demo: "https://smart-irrigation-demo.netlify.app"
    },
    {
        title: "Home Energy Monitor",
        description: "Real-time energy consumption monitoring system with mobile app integration for tracking and reducing household electricity usage.",
        tags: ["ESP32", "Energy", "Mobile App", "Cloud"],
        github: "https://github.com/intel-iot-club/energy-monitor",
        demo: "https://energy-monitor-demo.netlify.app"
    },
    {
        title: "Air Quality Tracker",
        description: "Multi-sensor air quality monitoring device that tracks PM2.5, CO2, temperature, and humidity with data visualization dashboard.",
        tags: ["Raspberry Pi", "Sensors", "Data Viz", "Health"],
        github: "https://github.com/intel-iot-club/air-quality",
        demo: "https://air-quality-demo.netlify.app"
    },
    {
        title: "Smart Parking System",
        description: "Ultrasonic sensor-based parking slot detection system with real-time availability updates via web and mobile interfaces.",
        tags: ["IoT", "Ultrasonic", "Web App", "Smart City"],
        github: "https://github.com/intel-iot-club/smart-parking",
        demo: "https://smart-parking-demo.netlify.app"
    },
    {
        title: "Automated Plant Care",
        description: "Intelligent plant monitoring system that automatically waters plants based on soil moisture and provides growth analytics.",
        tags: ["Arduino", "Automation", "ML", "Agriculture"],
        github: "https://github.com/intel-iot-club/plant-care",
        demo: "https://plant-care-demo.netlify.app"
    }
];

// Sample Members
const sampleMembers = [
    {
        name: "Rajesh Kumar",
        role: ["President", "Core Team"],
        bio: "Passionate about IoT and embedded systems. Leading the club towards innovation in smart technology.",
        image: "https://i.pravatar.cc/300?img=12",
        github: "https://github.com/rajeshkumar",
        linkedin: "https://linkedin.com/in/rajeshkumar",
        email: "rajesh@example.com"
    },
    {
        name: "Priya Sharma",
        role: ["Vice President", "Core Team"],
        bio: "IoT enthusiast with expertise in cloud platforms and data analytics. Focused on building scalable IoT solutions.",
        image: "https://i.pravatar.cc/300?img=45",
        github: "https://github.com/priyasharma",
        linkedin: "https://linkedin.com/in/priyasharma",
        email: "priya@example.com"
    },
    {
        name: "Arjun Patel",
        role: ["Technical Lead", "Core Team"],
        bio: "Hardware hacker and maker. Specializes in Arduino, Raspberry Pi, and sensor integration.",
        image: "https://i.pravatar.cc/300?img=33",
        github: "https://github.com/arjunpatel",
        linkedin: "https://linkedin.com/in/arjunpatel",
        email: "arjun@example.com"
    },
    {
        name: "Sneha Reddy",
        role: ["Events Coordinator", "Core Team"],
        bio: "Organizing workshops and hackathons to spread IoT knowledge. Passionate about community building.",
        image: "https://i.pravatar.cc/300?img=47",
        github: "https://github.com/snehareddy",
        linkedin: "https://linkedin.com/in/snehareddy",
        email: "sneha@example.com"
    },
    {
        name: "Vikram Singh",
        role: ["Member"],
        bio: "Working on smart home automation projects. Interested in ESP32 and home assistant integration.",
        image: "https://i.pravatar.cc/300?img=15",
        github: "https://github.com/vikramsingh",
        linkedin: "https://linkedin.com/in/vikramsingh",
        email: "vikram@example.com"
    },
    {
        name: "Ananya Iyer",
        role: ["Member"],
        bio: "Exploring IoT applications in healthcare. Building wearable health monitoring devices.",
        image: "https://i.pravatar.cc/300?img=48",
        github: "https://github.com/ananyaiyer",
        linkedin: "https://linkedin.com/in/ananyaiyer",
        email: "ananya@example.com"
    }
];

// Sample Timeline Events
const sampleTimeline = [
    {
        title: "Club Foundation",
        date: new Date("2020-08-15"),
        description: "Intel IoT Club was officially established at Amrita Vishwa Vidyapeetham with 15 founding members.",
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800",
        isFirst: true
    },
    {
        title: "First Workshop",
        date: new Date("2020-10-20"),
        description: "Conducted our first Arduino workshop with over 50 participants learning the basics of IoT development.",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800",
        isFirst: false
    },
    {
        title: "Smart City Hackathon",
        date: new Date("2021-03-15"),
        description: "Organized a 24-hour hackathon focused on smart city solutions, with 20 teams participating.",
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800",
        isFirst: false
    },
    {
        title: "Industry Partnership",
        date: new Date("2022-01-10"),
        description: "Partnered with leading IoT companies for mentorship and project collaboration opportunities.",
        image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800",
        isFirst: false
    },
    {
        title: "100+ Members Milestone",
        date: new Date("2023-06-01"),
        description: "Reached 100+ active members, making us one of the largest technical clubs on campus.",
        image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800",
        isFirst: false
    }
];

async function connectWithRetry(maxRetries = 3) {
    for (let i = 0; i < maxRetries; i++) {
        try {
            console.log(`🔄 Connection attempt ${i + 1}/${maxRetries}...`);

            const options = {
                retryWrites: true,
                w: 'majority',
                serverSelectionTimeoutMS: 10000,
                socketTimeoutMS: 45000,
                tls: true,
                tlsAllowInvalidCertificates: true,
                tlsAllowInvalidHostnames: true,
            };

            await mongoose.connect(ENV.MONGO_URI, options);
            console.log('✅ Connected to MongoDB\n');
            return true;
        } catch (error) {
            console.error(`❌ Connection attempt ${i + 1} failed:`, error.message);
            if (i < maxRetries - 1) {
                console.log('⏳ Waiting 2 seconds before retry...\n');
                await new Promise(resolve => setTimeout(resolve, 2000));
            }
        }
    }
    throw new Error('Failed to connect after multiple attempts');
}

async function seedDatabase() {
    try {
        // Connect to MongoDB with retry
        await connectWithRetry();

        // Clear existing data
        console.log('🗑️  Clearing existing data...');
        await Event.deleteMany({});
        await Project.deleteMany({});
        await Member.deleteMany({});
        await Timeline_events.deleteMany({});
        console.log('✅ Cleared all collections\n');

        // Insert sample data
        console.log('📝 Inserting sample data...\n');

        await Event.insertMany(sampleEvents);
        console.log(`✅ Added ${sampleEvents.length} events`);

        await Project.insertMany(sampleProjects);
        console.log(`✅ Added ${sampleProjects.length} projects`);

        await Member.insertMany(sampleMembers);
        console.log(`✅ Added ${sampleMembers.length} members`);

        await Timeline_events.insertMany(sampleTimeline);
        console.log(`✅ Added ${sampleTimeline.length} timeline events`);

        console.log('\n🎉 Database seeded successfully!');

        // Close connection
        await mongoose.connection.close();
        console.log('✅ Connection closed');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error.message);
        process.exit(1);
    }
}

seedDatabase();
