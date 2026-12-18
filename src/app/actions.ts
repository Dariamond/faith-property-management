"use server";

import { prisma, isDbConfigured } from "@/lib/prisma";
import {
  MaintenanceCategory,
  MaintenancePriority,
  PaymentType,
} from "@prisma/client";

export interface ActionResult {
  ok: boolean;
  message: string;
  saved: boolean; // true if persisted to DB, false if accepted without DB
}

function str(data: FormData, key: string): string {
  const v = data.get(key);
  return typeof v === "string" ? v.trim() : "";
}

function optStr(data: FormData, key: string): string | null {
  const v = str(data, key);
  return v.length ? v : null;
}

function optDate(data: FormData, key: string): Date | null {
  const v = str(data, key);
  if (!v) return null;
  const d = new Date(v);
  return isNaN(d.getTime()) ? null : d;
}

function optInt(data: FormData, key: string): number | null {
  const v = str(data, key);
  if (!v) return null;
  const n = parseInt(v, 10);
  return isNaN(n) ? null : n;
}

function optDecimal(data: FormData, key: string): number | null {
  const v = str(data, key);
  if (!v) return null;
  const n = Number(v);
  return isNaN(n) ? null : n;
}

/** When no DB is configured we accept the submission so the UI still works. */
const NO_DB: ActionResult = {
  ok: true,
  saved: false,
  message:
    "Submission received. (Connect the database to store and manage submissions.)",
};

// ---------------- Rental Application ----------------

export async function submitRentalApplication(
  data: FormData,
): Promise<ActionResult> {
  const firstName = str(data, "firstName");
  const lastName = str(data, "lastName");
  const email = str(data, "email");
  const phone = str(data, "phone");

  if (!firstName || !lastName || !email || !phone) {
    return { ok: false, saved: false, message: "Please fill in all required fields." };
  }

  if (!isDbConfigured) return NO_DB;

  try {
    await prisma.rentalApplication.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        dob: optDate(data, "dob"),
        occupants: optInt(data, "occupants"),
        employer: optStr(data, "employer"),
        jobTitle: optStr(data, "jobTitle"),
        monthlyIncome: optDecimal(data, "income"),
        employmentType: optStr(data, "employmentType"),
        currentAddress: optStr(data, "currentAddress"),
        rentOrOwn: optStr(data, "rentOrOwn"),
        moveInDate: optDate(data, "moveDate"),
        propertyOfInterest: optStr(data, "property"),
        notes: optStr(data, "notes"),
      },
    });
    return { ok: true, saved: true, message: "Application received. Our team will contact you shortly." };
  } catch (err) {
    console.error("submitRentalApplication failed", err);
    return { ok: false, saved: false, message: "Something went wrong. Please try again." };
  }
}

// ---------------- Maintenance Request ----------------

const CATEGORY_MAP: Record<string, MaintenanceCategory> = {
  Plumbing: MaintenanceCategory.PLUMBING,
  Electrical: MaintenanceCategory.ELECTRICAL,
  Appliances: MaintenanceCategory.APPLIANCES,
  "Heating / Cooling": MaintenanceCategory.HVAC,
  Structural: MaintenanceCategory.STRUCTURAL,
  "Pest Control": MaintenanceCategory.PEST_CONTROL,
  Other: MaintenanceCategory.OTHER,
};

const PRIORITY_MAP: Record<string, MaintenancePriority> = {
  Low: MaintenancePriority.LOW,
  Normal: MaintenancePriority.NORMAL,
  High: MaintenancePriority.HIGH,
  Emergency: MaintenancePriority.EMERGENCY,
};

export async function submitMaintenanceRequest(
  data: FormData,
): Promise<ActionResult> {
  const name = str(data, "name");
  const email = str(data, "email");
  const phone = str(data, "phone");
  const unit = str(data, "unit");
  const description = str(data, "description");

  if (!name || !email || !phone || !unit || !description) {
    return { ok: false, saved: false, message: "Please fill in all required fields." };
  }

  if (!isDbConfigured) return NO_DB;

  try {
    await prisma.maintenanceRequest.create({
      data: {
        name,
        email,
        phone,
        unit,
        description,
        category: CATEGORY_MAP[str(data, "category")] ?? MaintenanceCategory.OTHER,
        priority: PRIORITY_MAP[str(data, "priority")] ?? MaintenancePriority.NORMAL,
        entryPermission: data.get("permission") != null,
      },
    });
    return { ok: true, saved: true, message: "Your maintenance request has been logged." };
  } catch (err) {
    console.error("submitMaintenanceRequest failed", err);
    return { ok: false, saved: false, message: "Something went wrong. Please try again." };
  }
}

// ---------------- Newsletter ----------------

export async function subscribeNewsletter(email: string): Promise<ActionResult> {
  const clean = email.trim().toLowerCase();
  if (!clean || !clean.includes("@")) {
    return { ok: false, saved: false, message: "Please enter a valid email address." };
  }

  if (!isDbConfigured) return NO_DB;

  try {
    await prisma.newsletterSubscriber.upsert({
      where: { email: clean },
      update: {},
      create: { email: clean },
    });
    return { ok: true, saved: true, message: "You're subscribed to our updates!" };
  } catch (err) {
    console.error("subscribeNewsletter failed", err);
    return { ok: false, saved: false, message: "Something went wrong. Please try again." };
  }
}

// ---------------- Contact / Inquiry ----------------

export async function submitInquiry(data: FormData): Promise<ActionResult> {
  const name = str(data, "name");
  const email = str(data, "email");
  const message = str(data, "message");

  if (!name || !email || !message) {
    return { ok: false, saved: false, message: "Please fill in your name, email and message." };
  }

  if (!isDbConfigured) return NO_DB;

  try {
    await prisma.inquiry.create({
      data: {
        name,
        email,
        phone: optStr(data, "phone"),
        subject: optStr(data, "subject"),
        message,
      },
    });
    return { ok: true, saved: true, message: "Thanks! A member of our team will reach out soon." };
  } catch (err) {
    console.error("submitInquiry failed", err);
    return { ok: false, saved: false, message: "Something went wrong. Please try again." };
  }
}
