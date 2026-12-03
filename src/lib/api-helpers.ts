import { NextResponse } from "next/server";
import { ValidationError } from "./validation";

export function success<T>(data: T, status = 200) {
  return NextResponse.json({ success: true, data }, { status });
}

export function created<T>(data: T) {
  return success(data, 201);
}

export function noContent() {
  return new NextResponse(null, { status: 204 });
}

export function handleError(error: unknown) {
  if (error instanceof ValidationError) {
    return NextResponse.json(
      { success: false, error: error.message, field: error.field },
      { status: 400 },
    );
  }

  const message =
    error instanceof Error ? error.message : "Internal server error";
  console.error("[API Error]", error);
  return NextResponse.json(
    { success: false, error: message },
    { status: 500 },
  );
}

export async function parseBody<T>(request: Request): Promise<T> {
  try {
    return (await request.json()) as T;
  } catch {
    throw new ValidationError("Invalid JSON body");
  }
}
