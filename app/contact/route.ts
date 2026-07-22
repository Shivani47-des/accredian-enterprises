import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, company, message } = body;

    if (!name || !email || !company || !message) {
      return NextResponse.json(
        {
          success: false,
          message: "All fields are required.",
        },
        {
          status: 400,
        }
      );
    }

    // Placeholder for future integration
    // e.g. Resend, Nodemailer, SendGrid, Database

    console.log({
      name,
      email,
      company,
      message,
    });

    return NextResponse.json({
      success: true,
      message: "Thank you! We'll get back to you shortly.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong.",
      },
      {
        status: 500,
      }
    );
  }
}