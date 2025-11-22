import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Email tidak valid"),
  company: z.string().optional(),
  service: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().min(10, "Pesan minimal 10 karakter"),
});

// Simple in-memory storage for now (replace with database in production)
let submissions: any[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate the request body
    const validatedData = contactSchema.parse(body);

    // Create submission object
    const submission = {
      id: Date.now(),
      ...validatedData,
      status: "new",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Store the submission (in production, this would be saved to database)
    submissions.push(submission);

    // Log the submission for debugging
    console.log("New contact submission:", submission);

    // In a real application, you would:
    // 1. Save to database using Drizzle ORM
    // 2. Send email notification
    // 3. Send confirmation to customer
    // 4. Maybe create a ticket in your CRM

    return NextResponse.json(
      {
        success: true,
        message: "Pesan Anda telah berhasil dikirim. Kami akan menghubungi Anda segera.",
        data: submission,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: "Data tidak valid. Silakan periksa kembali formulir Anda.",
          errors: error.errors,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan server. Silakan coba lagi nanti.",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  // For admin purposes - return all submissions
  // In production, you would add authentication here
  return NextResponse.json({
    success: true,
    data: submissions,
  });
}