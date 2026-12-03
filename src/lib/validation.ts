export class ValidationError extends Error {
  constructor(
    message: string,
    public field?: string,
  ) {
    super(message);
    this.name = "ValidationError";
  }
}

export function requireString(value: unknown, field: string): string {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new ValidationError(`${field} is required`, field);
  }
  return value.trim();
}

export function optionalString(value: unknown): string | undefined {
  if (value === null || value === undefined || value === "") return undefined;
  if (typeof value !== "string") throw new ValidationError("Expected string");
  return value.trim();
}

export function optionalDate(value: unknown): Date | undefined {
  if (value === null || value === undefined || value === "") return undefined;
  const d = new Date(String(value));
  if (isNaN(d.getTime())) throw new ValidationError("Invalid date format");
  return d;
}

export function requireEnum<T extends string>(
  value: unknown,
  allowed: readonly T[],
  field: string,
): T {
  const str = requireString(value, field);
  if (!allowed.includes(str as T)) {
    throw new ValidationError(
      `${field} must be one of: ${allowed.join(", ")}`,
      field,
    );
  }
  return str as T;
}

export function optionalEnum<T extends string>(
  value: unknown,
  allowed: readonly T[],
): T | undefined {
  if (value === null || value === undefined || value === "") return undefined;
  if (!allowed.includes(String(value) as T)) return undefined;
  return String(value) as T;
}

export function clampInt(value: unknown, min: number, max: number): number {
  const n = Number(value);
  if (isNaN(n)) return min;
  return Math.max(min, Math.min(max, Math.round(n)));
}
