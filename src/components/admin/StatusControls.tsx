"use client";

import { StatusSelect } from "./StatusSelect";
import {
  setApplicationStatus,
  setMaintenanceStatus,
  setPaymentStatus,
  setInquiryStatus,
} from "@/app/admin/submissions-actions";
import type {
  ApplicationStatus,
  MaintenanceStatus,
  PaymentStatus,
  InquiryStatus,
} from "@prisma/client";

export function ApplicationStatusControl({ id, value }: { id: string; value: string }) {
  return (
    <StatusSelect
      value={value}
      onChange={(next) => setApplicationStatus(id, next as ApplicationStatus)}
      options={[
        { value: "PENDING", label: "Pending" },
        { value: "REVIEWING", label: "Reviewing" },
        { value: "APPROVED", label: "Approved" },
        { value: "REJECTED", label: "Rejected" },
      ]}
    />
  );
}

export function MaintenanceStatusControl({ id, value }: { id: string; value: string }) {
  return (
    <StatusSelect
      value={value}
      onChange={(next) => setMaintenanceStatus(id, next as MaintenanceStatus)}
      options={[
        { value: "OPEN", label: "Open" },
        { value: "IN_PROGRESS", label: "In progress" },
        { value: "RESOLVED", label: "Resolved" },
        { value: "CLOSED", label: "Closed" },
      ]}
    />
  );
}

export function PaymentStatusControl({ id, value }: { id: string; value: string }) {
  return (
    <StatusSelect
      value={value}
      onChange={(next) => setPaymentStatus(id, next as PaymentStatus)}
      options={[
        { value: "PENDING", label: "Pending" },
        { value: "PAID", label: "Paid" },
        { value: "FAILED", label: "Failed" },
        { value: "REFUNDED", label: "Refunded" },
      ]}
    />
  );
}

export function InquiryStatusControl({ id, value }: { id: string; value: string }) {
  return (
    <StatusSelect
      value={value}
      onChange={(next) => setInquiryStatus(id, next as InquiryStatus)}
      options={[
        { value: "NEW", label: "New" },
        { value: "CONTACTED", label: "Contacted" },
        { value: "CLOSED", label: "Closed" },
      ]}
    />
  );
}
