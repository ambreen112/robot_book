export interface Chapter {
  id: string;
  title: string;
  description: string;
  imageDescription: string;
  content: string[];
  steamCategory: "Science" | "Technology" | "Engineering" | "Art" | "Math";
  quiz: {
    question: string;
    options: string[];
    answer: string;
  };
  reward?: {
    id: string;
    name: string;
    icon: string;
  };
}

export const chapters: Chapter[] = [
  {
    id: "introduction-to-robots",
    title: "Introduction to Robots",
    description: "Welcome to the world of robots! A robot is a machine that can perform tasks automatically.",
    imageDescription: "Cartoon robots doing everyday tasks like cleaning, helping, playing.",
    steamCategory: "Technology",
    content: [
      "Imagine a friend who never gets tired of cleaning their room, or a helper that can explore the deepest parts of the ocean where it's too cold for humans. That's a robot!",
      "A robot is a special kind of machine. Unlike a toaster or a vacuum cleaner that needs you to press buttons every second, a robot can 'think' and do things on its own after we give it instructions.",
      "Robots come in all shapes and sizes. Some look like humans (we call those androids!), while others look like arms in a factory or even tiny bugs!"
    ],
    quiz: {
      question: "What is a robot?",
      options: ["A living animal", "A machine that performs tasks automatically", "A type of plant"],
      answer: "A machine that performs tasks automatically"
    },
    reward: { id: "body", name: "Super Chassis", icon: "🏗️" }
  },
  {
    id: "parts-of-a-robot",
    title: "Parts of a Robot",
    description: "Just like humans have arms and legs, robots have special parts to interact with the world.",
    imageDescription: "Diagram of robot parts with labels: sensors, motors, brain.",
    steamCategory: "Engineering",
    content: [
      "To do their jobs, robots need three main things: a Body, a Brain, and Senses.",
      "The 'Body' is the mechanical part—the metal, plastic, and motors that let the robot move. These are like our muscles and bones.",
      "The 'Brain' is called a controller. It's a small computer that follows instructions we write in code.",
      "The 'Senses' are called sensors. Robots use light sensors to 'see', touch sensors to 'feel' walls, and even sound sensors to 'hear' your commands!"
    ],
    quiz: {
      question: "Which part of a robot acts like its brain?",
      options: ["The Battery", "The Motor", "The Controller"],
      answer: "The Controller"
    },
    reward: { id: "brain", name: "AI Mega-Brain", icon: "🧠" }
  },
  {
    id: "how-robots-move",
    title: "How Robots Move",
    description: "Robots can move in many ways! Discover the mechanics behind robot motion.",
    imageDescription: "Robots moving with wheels, legs, and arms.",
    steamCategory: "Engineering",
    content: [
      "Have you ever wondered how a robot walks or rolls? It's all thanks to something called Actuators—which is just a fancy word for motors!",
      "Wheels are great for robots that move on flat ground, like the ones that deliver food. But what if a robot needs to go up stairs? Then it might need legs, just like us!",
      "Some robots don't walk or roll at all. They might have propellers to fly like a drone, or flippers to swim like a mechanical fish."
    ],
    quiz: {
      question: "What do most robots use to move their parts?",
      options: ["Motors", "Glue", "Magic"],
      answer: "Motors"
    },
    reward: { id: "legs", name: "Turbo Wheels", icon: "🛞" }
  },
  {
    id: "how-robots-think",
    title: "How Robots Think",
    description: "Robots make decisions step by step, like 'If the light is red → stop. If the light is green → go.'",
    imageDescription: "Cartoon robot with thought bubbles showing step-by-step decisions (red light → stop, green light → go), playful style for children",
    steamCategory: "Technology",
    content: [
      "Have you ever wondered how a robot knows when to move and when to stay still? It's all about making decisions!",
      "Robots don't think exactly like humans, but they follow instructions called 'Logic'. Imagine if you were playing a game: 'If the light is red, I stop. If the light is green, I go.' That's exactly how a robot's brain works!",
      "By following these simple rules, robots can navigate mazes, sort recycling, or even drive cars safely. They just look at what's happening around them and follow their 'If... Then...' rules!"
    ],
    quiz: {
      question: "How do robots make decisions?",
      options: ["By following step-by-step logic", "By flipping a coin", "They just guess"],
      answer: "By following step-by-step logic"
    },
    reward: { id: "logic", name: "Logic Core", icon: "⚡" }
  },
  {
    id: "robots-and-coding",
    title: "Robots and Coding",
    description: "How do robots know what to do? They follow instructions called code!",
    imageDescription: "Robot following coding blocks like dance steps.",
    steamCategory: "Technology",
    content: [
      "Robots are smart, but they can't do anything without a human telling them how. We talk to robots using a language called Code.",
      "Coding is like writing a recipe. If you want a robot to make a sandwich, you have to tell it every single step: 'Pick up the bread', 'Put on the jam', 'Close the sandwich'.",
      "If you miss a step, the robot might get confused! That's why programmers have to be very careful and clear with their instructions."
    ],
    quiz: {
      question: "What do we call the instructions that tell a robot what to do?",
      options: ["Code", "Stories", "Music"],
      answer: "Code"
    },
    reward: { id: "coding", name: "Coder Antenna", icon: "📡" }
  },
  {
    id: "robots-in-real-life",
    title: "Robots in Real Life",
    description: "Robots are everywhere! Find out where robots are hard at work.",
    imageDescription: "Robots in hospital, factory, and space.",
    steamCategory: "Technology",
    content: [
      "You might not see them every day, but robots are busy helping people all over the world.",
      "In factories, giant robot arms build cars with amazing speed. In hospitals, tiny robots help doctors perform surgery safely.",
      "Robots even go where humans can't! Rover robots like 'Perseverance' are exploring Mars right now, sending back pictures of red rocks and dusty craters."
    ],
    quiz: {
      question: "Where might you find a robot working?",
      options: ["Only in movies", "Factories, homes, and even space", "Only under water"],
      answer: "Factories, homes, and even space"
    },
    reward: { id: "work", name: "Power Tool Arm", icon: "🔧" }
  },
  {
    id: "future-of-robots",
    title: "Future of Robots",
    description: "What's next for robotics? Imagine the amazing robots of tomorrow!",
    imageDescription: "Futuristic robot designed by kids, imaginative style.",
    steamCategory: "Science",
    content: [
      "The future of robots is only limited by your imagination! Soon, we might have robots that can help us clean up the entire ocean or build houses on the Moon.",
      "Scientists are working on 'Social Robots' that can understand our feelings and talk to us like real friends.",
      "Maybe one day, YOU will be the engineer who designs a robot that changes the world. What would your dream robot do?"
    ],
    quiz: {
      question: "What is one way robots might help in the future?",
      options: ["Making lunch", "Helping doctors in hospitals", "Both of the above"],
      answer: "Both of the above"
    },
    reward: { id: "future", name: "Hover Thrusters", icon: "💨" }
  },
  {
    id: "build-your-own-robot",
    title: "Build Your Own Robot!",
    description: "Are you ready to become a robot engineer? Let's look at what you need to build your very first robot at home!",
    imageDescription: "A collection of robot building supplies: cardboard boxes, batteries, wires, and shiny tape.",
    steamCategory: "Engineering",
    content: [
      "Building a robot is like putting together a puzzle, but you get to decide what the final picture looks like! You don't need fancy labs to start; you can find many 'robot parts' right in your recycling bin.",
      "First, you'll need the **Body**. Cardboard boxes, plastic bottles, or even old shoe boxes make great robot bodies. They are easy to cut and decorate!",
      "Next, you need **Connectors**. This is the 'glue' that holds your robot together. Duct tape, hot glue, or even simple rubber bands work perfectly.",
      "Finally, add the **Details**. Bottle caps make great eyes, and aluminum foil can make your robot look like it's made of shiny space-metal!"
    ],
    quiz: {
      question: "What is a great material to use for a DIY robot body?",
      options: ["A Cardboard Box", "A piece of bread", "A cloud"],
      answer: "A Cardboard Box"
    },
    reward: { id: "diy", name: "Shiny Armor", icon: "✨" }
  },
  {
    id: "biomimicry-nature-robots",
    title: "Biomimicry: Nature's Robots",
    description: "Did you know some robots are inspired by animals? Discover how nature helps us design better machines!",
    imageDescription: "A robot dog climbing rocks and a tiny robot bee flying near a flower.",
    steamCategory: "Science",
    content: [
      "Have you ever looked at a dog climbing a hill or a bird flying and thought, 'I wish a robot could do that?' Well, engineers do that every day! This is called Biomimicry.",
      "By copying nature, we can build robots that walk over rough ground like a goat, or tiny robot bees that can pollinate flowers just like real ones.",
      "Even the way a fish swims can help us build better submarines. Nature has already solved many problems, and robots are our way of learning from those solutions!"
    ],
    quiz: {
      question: "What is it called when we copy nature to build robots?",
      options: ["Biomimicry", "Copy-pasting", "Animal-botics"],
      answer: "Biomimicry"
    },
    reward: { id: "nature", name: "Paws & Claws", icon: "🐾" }
  },
  {
    id: "robot-senses-superpowers",
    title: "Robot Senses: The Super-Powers",
    description: "Robots don't have eyes or ears like us, but they have amazing sensors that give them super-powers!",
    imageDescription: "A robot using sound waves (sonar) to see in the dark.",
    steamCategory: "Science",
    content: [
      "Robots use special tools called Sensors to understand the world. These are like robot super-powers!",
      "An 'Ultrasonic' sensor works like a bat's ears—it sends out a sound wave and listens for the echo to know how far away a wall is. This helps the robot move without crashing.",
      "Robots can also 'see' heat using infrared sensors, or 'feel' how tilted they are using a gyroscope. They can even 'hear' your voice and follow your commands!"
    ],
    quiz: {
      question: "Which sensor helps a robot 'see' how far away a wall is using sound?",
      options: ["Ultrasonic sensor", "Taste sensor", "Heat sensor"],
      answer: "Ultrasonic sensor"
    },
    reward: { id: "senses", name: "Radar Eyes", icon: "👁️‍🗨️" }
  },
  {
    id: "space-explorers",
    title: "Space Explorers: Robots on Other Worlds",
    description: "Blast off! Explore the brave robots that travel to distant planets where humans can't go.",
    imageDescription: "Mars rover Perseverance and its helicopter friend Ingenuity on the red planet.",
    steamCategory: "Science",
    content: [
      "Space is a very dangerous place for humans, but it's the perfect playground for robots! We've sent brave machines to explore the Moon, Mars, and beyond.",
      "The 'Perseverance' rover is like a moving science lab on Mars. It even brought a tiny helicopter friend named 'Ingenuity' to fly in the thin Martian air!",
      "These robots send back beautiful photos and study rocks to see if there was ever life on Mars. They are our eyes and ears in the stars."
    ],
    quiz: {
      question: "Which planet is the 'Perseverance' rover currently exploring?",
      options: ["Mars", "Jupiter", "The Moon"],
      answer: "Mars"
    },
    reward: { id: "space", name: "Solar Panels", icon: "☀️" }
  },
  {
    id: "underwater-robots",
    title: "Underwater Robots: Deep Sea Divers",
    description: "Dive deep into the ocean with robots that can explore shipwrecks and meet mysterious sea creatures.",
    imageDescription: "A sleek robot fish swimming through a colorful coral reef.",
    steamCategory: "Science",
    content: [
      "The bottom of the ocean is dark, cold, and has a lot of pressure. It's hard for people to go there, so we send Underwater Robots!",
      "Some robots look like yellow submarines, while others look like mechanical fish with wagging tails. They use bright lights and cameras to find lost shipwreacks or discover new glowing sea creatures.",
      "These robots help us protect our oceans by checking if the water is clean and watching over the coral reefs."
    ],
    quiz: {
      question: "Why do we send robots to the deep ocean?",
      options: ["It's too dark and deep for humans", "To teach fish how to dance", "To find underwater pizza"],
      answer: "It's too dark and deep for humans"
    },
    reward: { id: "ocean", name: "Sub-Fins", icon: "🧜‍♂️" }
  },
  {
    id: "robot-teamwork-swarm",
    title: "Robot Teamwork: The Swarm!",
    description: "One robot is cool, but a thousand robots working together is amazing! Learn about robot swarms.",
    imageDescription: "A cloud of tiny drone robots forming a shape in the night sky.",
    steamCategory: "Technology",
    content: [
      "Have you ever seen a flock of birds or a colony of ants? They work together to do big things. Robots can do this too! This is called a Swarm.",
      "In a swarm, hundreds of tiny robots talk to each other to solve a puzzle. They can carry heavy boxes in a warehouse or even create giant shapes in the sky using lights.",
      "If one robot in the swarm breaks, the others just keep going! They are like a big family that always has each other's backs."
    ],
    quiz: {
      question: "What do we call a large group of robots working together?",
      options: ["A Swarm", "A Party", "A Robot Parade"],
      answer: "A Swarm"
    },
    reward: { id: "swarm", name: "Unity Link", icon: "🔗" }
  },
  {
    id: "logic-lab-challenge",
    title: "Logic Lab: If/Then Rules",
    description: "Every robot needs rules to follow. Let's learn how to create your own 'If... Then...' instructions!",
    imageDescription: "A flowchart showing a robot making a choice between two paths.",
    steamCategory: "Math",
    content: [
      "Being a robot programmer is like being a detective! you have to think about every possible situation.",
      "We use 'If... Then...' rules to help robots decide. For example: 'IF the battery is low, THEN go to the charger.' or 'IF a cat is nearby, THEN say meow!'",
      "By combining lots of these simple rules, we can make robots that seem very smart. What 'If/Then' rule would you give your robot?"
    ],
    quiz: {
      question: "Complete this rule: 'IF the light is red, THEN...'",
      options: ["Stop", "Dance", "Go faster"],
      answer: "Stop"
    },
    reward: { id: "lab", name: "Processor Chip", icon: "💾" }
  },
  {
    id: "history-of-robots",
    title: "History: The First Robots",
    description: "Robots aren't just from the future! People have been building 'moving machines' for hundreds of years.",
    imageDescription: "An old-fashioned wind-up mechanical duck with visible gears.",
    steamCategory: "Engineering",
    content: [
      "Long before computers, people built mechanical 'automata' using gears, springs, and weights. These were the very first robots!",
      "Over 200 years ago, an engineer built a mechanical duck that could walk, wag its tail, and even 'eat' food! It worked just like a giant wind-up toy.",
      "Today, our robots use electricity and computers, but we still use some of the same clever ideas from those old-fashioned machines."
    ],
    quiz: {
      question: "What did the very first robots use to move instead of batteries?",
      options: ["Gears and springs", "Solar power", "Hamsters in wheels"],
      answer: "Gears and springs"
    },
    reward: { id: "history", name: "Brass Gears", icon: "⚙️" }
  },
  {
    id: "robot-aesthetics-and-art",
    title: "Art: Aesthetics & Robot Personality",
    description: "Robots aren't just gears and chips! Designing their look, personality, and colors is a big part of creative engineering.",
    imageDescription: "A colorful robot being painted with vibrant colors and cool decals.",
    steamCategory: "Art",
    content: [
      "Industrial designers are the artists of the robotics world. They decide what a robot looks like, how it feels to touch, and even the sounds it makes!",
      "A robot's colors and shapes send messages to us. A robot with round, soft shapes and bright colors looks friendly and safe. A robot with sharp angles might look fast and powerful.",
      "Aesthetics matter! Adding custom paint jobs, glowing status lights, and choosing the right face expressions helps humans feel happy and comfortable working alongside robots."
    ],
    quiz: {
      question: "Why do we design friendly, rounded shapes for social robots?",
      options: ["To make them aerodynamic", "To make humans feel safe and happy", "To save battery"],
      answer: "To make humans feel safe and happy"
    },
    reward: { id: "art-shell", name: "Art Spray Decals", icon: "🎨" }
  },
  {
    id: "robot-math-navigation",
    title: "Math: Robot Navigation & Angles",
    description: "Robots use math every second to measure distances, turn specific degrees, and calculate speed.",
    imageDescription: "A robot navigating a grid, showing angles (90 degrees, 45 degrees) and coordinate lines.",
    steamCategory: "Math",
    content: [
      "To go from one room to another, a robot uses coordinate math and angles. It needs to know exactly how far to travel (distance) and which way to turn (angles).",
      "We measure angles in degrees. A right turn is exactly 90 degrees, while spinning completely around to head back is 180 degrees. If the robot turns 360 degrees, it ends up facing the exact same direction it started!",
      "Robots also use grid coordinates, like (X, Y) points. By calculating the shortest path between its current point and the target point, the robot saves energy and gets the job done faster."
    ],
    quiz: {
      question: "How many degrees does a robot turn to make a complete circle?",
      options: ["90 degrees", "180 degrees", "360 degrees"],
      answer: "360 degrees"
    },
    reward: { id: "math-sensor", name: "Laser Rangefinder", icon: "📐" }
  }
];
