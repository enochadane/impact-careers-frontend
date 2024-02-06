import { NextRequest, NextResponse } from "next/server";

export const GET = async (req: NextRequest, res: NextResponse) => {
  try {
    const response = await fetch(`${process.env.SERVER}/api/health`);

    return NextResponse.json({
      status: 200,
      message: "Frontend is healthy",
    });
  } catch (error) {
    console.error(error);
    return new NextResponse(
      JSON.stringify({ error: "Frontend is unhealthy" }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
};
