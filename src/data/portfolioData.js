// src/data/portfolioData.js

export const projectList = [
    {
        id: 1,
        title: "E-commerce App",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
        tag: "Capstone Project",
        size: "large", // col-md-8
        shortDesc: "Full-scale MERN platform with real-time search, secure checkout, and a comprehensive admin dashboard.",
        desc: "MERN E-Commerce Platform. The platform features dynamic product catalog with filtering and sorting, real-time search seamless cart updates, secure checkout, and a comprehensive admin dashboard with real-time analytics and user management capabilities."
    },
    {
        id: 2,
        title: "E-commerce API Documentation",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop",
        tag: "Backend API",
        size: "small", // col-md-4
        shortDesc: "Secure, real-time inventory and order management with full Postman documentation.",
        desc: "Dynamic E-Commerce Workflow Management. The system features dynamic routes for order processing, real-time inventory updates, and secure user authentication. It also supports seamless automated order reporting and comprehensive product management. Documented Backend API published publicly using Postman."
    },
    {
        id: 3,
        title: "Course Booking API Documentation",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
        tag: "Backend API",
        size: "small",
        shortDesc: "RESTful API for management of course enrollments, featuring user registration and student processing.",
        desc: "RESTful API for managing course enrollments, featuring user registration authentication, and retrieval of user details. Supports course creation, updates, archiving, activation, and student enrollment. Publicly documented using Postman."
    },
    {
        id: 4,
        title: "Course Booking App",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
        tag: "Capstone Project",
        size: "large",
        shortDesc: "A MERN-stack system for seamless course browsing and secure enrollment with profile management.",
        desc: "A MERN-stack course enrollment system featuring user registration, authentication and profile management. Authenticated users can create, update, archive and activate courses. The platform also allows users to browse available courses and enroll seamlessly."
    },
    {
        id: 5,
        title: "Airline Booking System Prototype",
        image: "./img/airline-booking.webp",
        tag: "Interactive Prototype",
        size: "large",
        shortDesc: "Interactive prototype simulating end-to-end airline booking functionality including flight search, reservation, and payment.",
        desc: "Side Project: Interactive prototype simulating end-to-end airline booking functionalities, including flight search reservation, payment, processing and real-time ticket management."
    },
    {
        id: 6,
        title: "Airline Booking Mockup",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop",
        tag: "Side Project",
        size: "small",
        shortDesc: "Conceptual design showcasing an intuitive UI for flight search, seat selection, and booking confirmation.",
        desc: "Side Project: Conceptual design showcasing an intuitive UI for flight search, seat selection and booking confirmation, focusing on user experience and workflow efficiency."
    },
    {
        id: 7,
        title: "Multifunctional Student Organizational System (MSOS)",
        image: "./img/attendance_dashboard.webp",
        tag: "Full Stack System",
        size: "small",
        shortDesc: "A 3-in-1 web application that aids student leaders perform tasks efficiently.",
        desc: "A Multi-functional Student Organizational System, developed with Laravel and MySQL, streamlines student organization tasks and enhances communication. It features an automated attendance system using barcode or RFID scanners for faster and more efficient tracking. An integrated eCommerce platform allows student leaders to sell and manage campus merchandise."
    },
    {
        id: 8,
        title: "Point of Sale System",
        image: "./img/pos.webp",
        tag: "POS System",
        size: "small",
        shortDesc: "A simple Point of Sale System that monitors sales and inventory of a small business.",
        desc: "This web-based Point of Sale (POS) application is designed to streamline sales and inventory management for businesses. It provides a user-friendly interface to display available products and enables the generation of purchase receipts for each transaction. The system tracks monthly revenue and serves as a full inventory management tool."
    },
    {
        id: 9,
        title: "Pennywise Budget Tracking System",
        image: "./img/pennywise-login.webp",
        tag: "FinTech App",
        size: "small",
        shortDesc: "Web application that helps users manage finances by automatically allocating income and tracking expenses.",
        desc: "Pennywise is a web application that helps users manage their finances by automatically allocating income into multiple savings categories and tracking expenses in real-time. Key features include one-click income allocation, category management, report generation, and data export."
    }
];

export const techStack = [
    {
        title: "Frontend",
        icon: "code",
        bgClass: "bg-primary-alpha",
        iconClass: "text-primary",
        desc: "Developing high-performance, pixel-perfect user interfaces with a focus on responsiveness and accessibility.",
        tags: ["HTML", "CSS", "JS", "React", "TypeScript", "Tailwind", "Bootstrap"]
    },
    {
        title: "Backend",
        icon: "storage",
        bgClass: "bg-tertiary-alpha",
        iconClass: "text-tertiary",
        desc: "Building scalable server-side architectures, robust API systems, and managing complex database environments.",
        tags: ["Node.js", "Express", "MongoDB", "Firebase", "SQL", "Java", "C#", "PHP", "Laravel"]
    },
    {
        title: "Other Tools",
        icon: "architecture",
        bgClass: "bg-primary-container-alpha",
        iconClass: "text-primary-container",
        desc: "Utilizing industry-leading creative software and productivity tools for design, production, and collaboration.",
        tags: ["Postman", "VS Code", "GitHub", "Figma", "Canva", "Photoshop", "Premiere Pro", "Jira"]
    }
];