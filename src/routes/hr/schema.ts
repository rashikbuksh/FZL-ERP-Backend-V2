import { relations, sql } from 'drizzle-orm';
import { integer, pgSchema, text } from 'drizzle-orm/pg-core';

import { DateTime, defaultUUID, uuid_primary } from '@/lib/variables';

const hr = pgSchema('hr');

//* Department
export const department = hr.table('department', {
  uuid: uuid_primary,
  name: text('name').notNull().unique(),
  created_at: DateTime('created_at').notNull(),
  updated_at: DateTime('updated_at'),
  remarks: text('remarks'),
});

//* Designation
export const designation = hr.table('designation', {
  uuid: uuid_primary,
  name: text('name').notNull().unique(),
  created_at: DateTime('created_at').notNull(),
  updated_at: DateTime('updated_at'),
  remarks: text('remarks'),
});

//* Users
export const users = hr.table('users', {
  uuid: uuid_primary,
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  pass: text('pass').notNull(),
  designation_uuid: defaultUUID('designation_uuid').references(
    () => designation.uuid,
  ),
  department_uuid: defaultUUID('department_uuid').references(
    () => department.uuid,
  ),
  can_access: text('can_access').default(sql`null`),
  ext: text('ext').default(sql`null`),
  phone: text('phone').default(sql`null`),
  created_at: text('created_at').notNull(),
  updated_at: text('updated_at').default(sql`null`),
  updated_by: defaultUUID('updated_by')
    .references((): any => users.uuid)
    .default(sql`null`),
  status: text('status').default(sql`0`),
  remarks: text('remarks').default(sql`null`),
  image: text('image').default(sql`null`),
  office: text('office').default(sql`null`),
});

export const policy_and_notice = hr.table('policy_and_notice', {
  uuid: uuid_primary,
  type: text('type').notNull(),
  title: text('title').notNull(),
  sub_title: text('sub_title').notNull(),
  url: text('url').notNull(),
  created_by: defaultUUID('created_by').references(() => users.uuid),
  created_at: text('created_at').notNull(),
  updated_at: text('updated_at').default(sql`null`),
  updated_by: defaultUUID('updated_by')
    .references(() => users.uuid)
    .default(sql`null`),
  status: integer('status').notNull(),
  remarks: text('remarks').default(sql`null`),
});

//* relations
export const hr_department_rel = relations(department, ({ one }) => ({
  department: one(users, {
    fields: [department.uuid],
    references: [users.department_uuid],
  }),
}));

export const hr_designation_rel = relations(designation, ({ one }) => ({
  designation: one(users, {
    fields: [designation.uuid],
    references: [users.designation_uuid],
  }),
}));

export const hr_users_rel = relations(users, ({ one }) => ({
  designation: one(designation, {
    fields: [users.designation_uuid],
    references: [designation.uuid],
  }),
  department: one(department, {
    fields: [users.department_uuid],
    references: [department.uuid],
  }),
}));

export default hr;
