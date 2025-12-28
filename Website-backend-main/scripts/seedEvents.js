import mongoose from 'mongoose';
import { ENV } from '../config/env.js';
import Event from '../models/Event.js';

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

async function seedDatabase() {
    try {
        // Connect to MongoDB
        await mongoose.connect(ENV.MONGO_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing events
        await Event.deleteMany({});
        console.log('🗑️  Cleared existing events');

        // Insert sample events
        await Event.insertMany(sampleEvents);
        console.log(`✅ Added ${sampleEvents.length} sample events`);

        console.log('\n📋 Sample events added:');
        sampleEvents.forEach((event, index) => {
            console.log(`${index + 1}. ${event.name} - ${event.date}`);
        });

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();
