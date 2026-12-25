// data.js
// Editable club content — update FORM_URL, events, resources, or quiz questions here.

const FORM_URL = "https://docs.google.com/forms/";

// Sample events and workshops (each marked "Sample" in the UI)
const EVENTS_DATA = [
  {
    id: 1,
    title: "Cloud Kickoff",
    type: "event",
    typeLabel: "Event",
    description: "Introduction to the club and cloud computing basics for beginners.",
    date: "Date to be announced"
  },
  {
    id: 2,
    title: "Host Your First Website",
    type: "workshop",
    typeLabel: "Workshop",
    description: "Deploy a static website from GitHub using AWS Amplify Hosting.",
    date: "Date to be announced"
  },
  {
    id: 3,
    title: "Serverless Basics",
    type: "workshop",
    typeLabel: "Workshop",
    description: "Write and test your first AWS Lambda function without managing servers.",
    date: "Date to be announced"
  },
  {
    id: 4,
    title: "Cloud Quiz Night",
    type: "event",
    typeLabel: "Event",
    description: "Friendly team quiz covering core AWS services and cloud concepts.",
    date: "Date to be announced"
  }
];

// Core AWS learning resources with official documentation links
const RESOURCES_DATA = [
  {
    id: "ec2",
    name: "EC2",
    fullName: "Amazon EC2",
    category: "Compute",
    summary: "Virtual servers in the cloud.",
    example: "Running a web server or backend API on a Linux instance.",
    url: "https://aws.amazon.com/ec2/"
  },
  {
    id: "s3",
    name: "S3",
    fullName: "Amazon S3",
    category: "Storage",
    summary: "File storage for objects like images, videos, and backups.",
    example: "Storing user uploads, PDFs, or dataset backups.",
    url: "https://aws.amazon.com/s3/"
  },
  {
    id: "lambda",
    name: "Lambda",
    fullName: "AWS Lambda",
    category: "Serverless",
    summary: "Run code without managing servers.",
    example: "Resizing an uploaded image automatically when a file arrives.",
    url: "https://aws.amazon.com/lambda/"
  },
  {
    id: "dynamodb",
    name: "DynamoDB",
    fullName: "Amazon DynamoDB",
    category: "Database",
    summary: "NoSQL database for fast, managed key-value data.",
    example: "Saving user profiles, game scores, or event sign-ups.",
    url: "https://aws.amazon.com/dynamodb/"
  },
  {
    id: "iam",
    name: "IAM",
    fullName: "AWS IAM",
    category: "Security",
    summary: "Control who can access what in your AWS account.",
    example: "Giving a student project permission to read only one bucket.",
    url: "https://aws.amazon.com/iam/"
  },
  {
    id: "cloudfront",
    name: "CloudFront",
    fullName: "Amazon CloudFront",
    category: "CDN",
    summary: "Delivers content from locations near users.",
    example: "Serving website files faster across different cities.",
    url: "https://aws.amazon.com/cloudfront/"
  }
];

// Five beginner quiz questions based on the six services above
const QUIZ_DATA = [
  {
    question: "Which AWS service lets you store files like images, videos, and backups?",
    options: ["Amazon S3", "Amazon EC2", "AWS IAM", "Amazon CloudFront"],
    answer: 0,
    explanation: "Amazon S3 is object storage built for storing and retrieving files of any size."
  },
  {
    question: "You want to run a small piece of backend code without setting up or managing a server. Which service fits best?",
    options: ["Amazon DynamoDB", "AWS Lambda", "Amazon S3", "AWS IAM"],
    answer: 1,
    explanation: "AWS Lambda runs your code on demand and handles the servers for you."
  },
  {
    question: "Which service provides virtual servers that you can configure and manage?",
    options: ["Amazon CloudFront", "AWS Lambda", "Amazon EC2", "Amazon DynamoDB"],
    answer: 2,
    explanation: "Amazon EC2 gives you resizable virtual machines in the cloud."
  },
  {
    question: "Which AWS service is used to manage permissions and control who can access what?",
    options: ["AWS IAM", "Amazon S3", "Amazon EC2", "Amazon CloudFront"],
    answer: 0,
    explanation: "IAM controls users, roles, and permissions so resources stay protected."
  },
  {
    question: "How does Amazon CloudFront make a website load faster for visitors around the world?",
    options: [
      "It acts as a NoSQL database",
      "It replaces your GitHub repository",
      "It delivers content from locations near users",
      "It creates virtual servers automatically"
    ],
    answer: 2,
    explanation: "CloudFront caches copies of your site at edge locations close to visitors."
  }
];
