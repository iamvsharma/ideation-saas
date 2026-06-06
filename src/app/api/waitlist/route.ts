import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, role, painPoint, price, type } = body;

    // Validate request based on submission type
    if (type === "waitlist") {
      if (!email || !email.includes("@")) {
        return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
      }
    } else if (type === "survey") {
      if (!painPoint || painPoint.trim().length === 0) {
        return NextResponse.json({ error: "Please explain your biggest struggle." }, { status: 400 });
      }
    } else {
      return NextResponse.json({ error: "Invalid submission type." }, { status: 400 });
    }

    const dataDir = path.join(process.cwd(), "data");
    const dataFilePath = path.join(dataDir, "submissions.json");

    // Create the data folder if it doesn't exist
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    // Load existing submissions
    let submissions: { waitlist: Array<{ email: string; timestamp: string }>; survey: Array<{ role: string; painPoint: string; price: string; timestamp: string }> } = {
      waitlist: [],
      survey: [],
    };

    if (fs.existsSync(dataFilePath)) {
      try {
        const fileContent = fs.readFileSync(dataFilePath, "utf8");
        submissions = JSON.parse(fileContent);
      } catch (err) {
        // Safe fallback if JSON parsing fails or file is empty
      }
    }

    const timestamp = new Date().toISOString();

    if (type === "waitlist") {
      // Check for duplicate emails
      const isDuplicate = submissions.waitlist.some((item) => item.email.toLowerCase() === email.toLowerCase());
      if (isDuplicate) {
        return NextResponse.json({ error: "This email is already registered on our waitlist." }, { status: 400 });
      }

      submissions.waitlist.push({ email, timestamp });
    } else if (type === "survey") {
      submissions.survey.push({ role, painPoint, price, timestamp });
    }

    // Save back to JSON file
    fs.writeFileSync(dataFilePath, JSON.stringify(submissions, null, 2), "utf8");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Something went wrong on the server." }, { status: 500 });
  }
}
