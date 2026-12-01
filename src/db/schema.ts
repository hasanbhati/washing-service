import { sql } from "drizzle-orm";
import { integer, sqliteTable, text, index } from "drizzle-orm/sqlite-core";

const createdAt = () =>
  integer("created_at", { mode: "timestamp" }).notNull().default(sql`(unixepoch())`);

export const categories = sqliteTable("categories", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  tagline: text("tagline").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
});

/** fixed = one price per job, per_day = rental, from = "od" price (quote still needed), quote = price on request */
export const PRICE_TYPES = ["fixed", "per_day", "from", "quote"] as const;
export type PriceType = (typeof PRICE_TYPES)[number];

export const services = sqliteTable(
  "services",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    slug: text("slug").notNull().unique(),
    categoryId: integer("category_id")
      .notNull()
      .references(() => categories.id),
    code: text("code").notNull().unique(),
    name: text("name").notNull(),
    summary: text("summary").notNull(),
    description: text("description").notNull(),
    priceType: text("price_type", { enum: PRICE_TYPES }).notNull().default("quote"),
    /** grosze; null when priceType = quote */
    price: integer("price"),
    unit: text("unit").notNull().default("usługa"),
    /** refundable deposit in grosze (rentals) */
    deposit: integer("deposit"),
    imagePath: text("image_path"),
    imageAlt: text("image_alt").notNull().default(""),
    active: integer("active", { mode: "boolean" }).notNull().default(true),
    sortOrder: integer("sort_order").notNull().default(0),
    updatedAt: integer("updated_at", { mode: "timestamp" }).notNull().default(sql`(unixepoch())`),
  },
  (t) => [index("services_category_idx").on(t.categoryId)],
);

export const ORDER_STATUSES = ["pending_payment", "paid", "confirmed", "completed", "cancelled"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const orders = sqliteTable("orders", {
  id: text("id").primaryKey(),
  status: text("status", { enum: ORDER_STATUSES }).notNull().default("pending_payment"),
  customerName: text("customer_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull(),
  preferredDate: text("preferred_date"),
  notes: text("notes").notNull().default(""),
  wantsInvoice: integer("wants_invoice", { mode: "boolean" }).notNull().default(false),
  nip: text("nip"),
  total: integer("total").notNull(),
  depositTotal: integer("deposit_total").notNull().default(0),
  stripeSessionId: text("stripe_session_id"),
  createdAt: createdAt(),
});

export const orderItems = sqliteTable("order_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  orderId: text("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  serviceId: integer("service_id").references(() => services.id, { onDelete: "set null" }),
  name: text("name").notNull(),
  unit: text("unit").notNull(),
  unitPrice: integer("unit_price").notNull(),
  quantity: integer("quantity").notNull(),
  deposit: integer("deposit").notNull().default(0),
});

export const QUOTE_STATUSES = ["new", "contacted", "closed"] as const;

export const quoteRequests = sqliteTable("quote_requests", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  serviceId: integer("service_id").references(() => services.id, { onDelete: "set null" }),
  serviceName: text("service_name").notNull().default(""),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull().default(""),
  address: text("address").notNull().default(""),
  message: text("message").notNull(),
  status: text("status", { enum: QUOTE_STATUSES }).notNull().default("new"),
  createdAt: createdAt(),
});

export const adminUsers = sqliteTable("admin_users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: createdAt(),
});

/** Fixed-window counter for login and public-form rate limiting. */
export const rateLimits = sqliteTable("rate_limits", {
  key: text("key").primaryKey(),
  count: integer("count").notNull(),
  windowStart: integer("window_start").notNull(),
});

export const auditLog = sqliteTable("audit_log", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  adminId: integer("admin_id"),
  action: text("action").notNull(),
  entity: text("entity").notNull(),
  entityId: text("entity_id"),
  detail: text("detail").notNull().default(""),
  createdAt: createdAt(),
});

export type Category = typeof categories.$inferSelect;
export type Service = typeof services.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;
export type QuoteRequest = typeof quoteRequests.$inferSelect;
