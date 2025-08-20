import { relations, sql } from 'drizzle-orm';
import {
  boolean,
  index,
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
} from 'drizzle-orm/pg-core';

import {
  DateTime,
  defaultUUID,
  PG_DECIMAL,
  uuid_primary,
} from '@/lib/variables.js';

import * as hrSchema from '../hr/schema.js';

export const buyer = pgTable('buyer', {
  uuid: uuid_primary,
  name: text('name').notNull().unique(),
  short_name: text('short_name').default(sql`null`),
  created_at: DateTime('created_at').notNull(),
  updated_at: DateTime('updated_at').default(sql`null`),
  updated_by: defaultUUID('updated_by')
    .references(() => hrSchema.users.uuid)
    .default(sql`null`),
  created_by: defaultUUID('created_by').references(() => hrSchema.users.uuid),
  remarks: text('remarks').default(sql`null`),
});

export const party = pgTable('party', {
  uuid: uuid_primary,
  name: text('name').notNull().unique(),
  short_name: text('short_name').notNull(),
  address: text('address').default(sql`null`),
  created_at: DateTime('created_at').notNull(),
  updated_at: DateTime('updated_at').default(sql`null`),
  updated_by: defaultUUID('updated_by')
    .references(() => hrSchema.users.uuid)
    .default(sql`null`),
  created_by: defaultUUID('created_by').references(() => hrSchema.users.uuid),
  remarks: text('remarks').default(sql`null`),
});

export const marketing = pgTable('marketing', {
  uuid: uuid_primary,
  name: text('name').notNull().unique(),
  short_name: text('short_name').default(sql`null`),
  user_uuid: defaultUUID('user_uuid').references(() => hrSchema.users.uuid),
  created_at: DateTime('created_at').notNull(),
  updated_at: DateTime('updated_at').default(sql`null`),
  updated_by: defaultUUID('updated_by')
    .references(() => hrSchema.users.uuid)
    .default(sql`null`),
  created_by: defaultUUID('created_by').references(() => hrSchema.users.uuid),
  remarks: text('remarks').default(sql`null`),
});

export const merchandiser = pgTable('merchandiser', {
  uuid: uuid_primary,
  party_uuid: defaultUUID('party_uuid').references(() => party.uuid),
  name: text('name').notNull(),
  email: text('email').default(sql`null`),
  phone: text('phone').default(sql`null`),
  address: text('address').default(sql`null`),
  created_at: DateTime('created_at').notNull(),
  updated_at: DateTime('updated_at').default(sql`null`),
  updated_by: defaultUUID('updated_by')
    .references(() => hrSchema.users.uuid)
    .default(sql`null`),
  created_by: defaultUUID('created_by').references(() => hrSchema.users.uuid),
  remarks: text('remarks').default(sql`null`),
});

export const factory = pgTable('factory', {
  uuid: uuid_primary,
  party_uuid: defaultUUID('party_uuid').references(() => party.uuid),
  name: text('name').notNull().unique(),
  phone: text('phone').default(sql`null`),
  address: text('address').default(sql`null`),
  created_at: DateTime('created_at').notNull(),
  updated_at: DateTime('updated_at').default(sql`null`),
  updated_by: defaultUUID('updated_by')
    .references(() => hrSchema.users.uuid)
    .default(sql`null`),
  created_by: defaultUUID('created_by').references(() => hrSchema.users.uuid),
  remarks: text('remarks').default(sql`null`),
});

export const section = pgTable('section', {
  uuid: uuid_primary,
  name: text('name').notNull(),
  short_name: text('short_name').default(sql`null`),
  remarks: text('remarks').default(sql`null`),
});

export const properties = pgTable(
  'properties',
  {
    uuid: uuid_primary,
    item_for: text('item_for').notNull(),
    type: text('type').notNull(),
    name: text('name').notNull(),
    short_name: text('short_name').notNull(),
    order_sheet_name: text('order_sheet_name'),
    created_by: defaultUUID('created_by'),
    created_at: DateTime('created_at').notNull(),
    updated_at: DateTime('updated_at').default(sql`null`),
    updated_by: defaultUUID('updated_by')
      .references(() => hrSchema.users.uuid)
      .default(sql`null`),
    remarks: text('remarks').default(sql`null`),
  },
  table => [
    index('public_properties_type_idx').on(table.type),
    index('public_properties_name_idx').on(table.name),
  ],
);

export const machine = pgTable('machine', {
  uuid: uuid_primary,
  name: text('name').notNull(),
  is_vislon: integer('is_vislon').default(0),
  is_metal: integer('is_metal').default(0),
  is_nylon: integer('is_nylon').default(0),
  is_sewing_thread: integer('is_sewing_thread').default(0),
  is_bulk: integer('is_bulk').default(0),
  is_sample: integer('is_sample').default(0),
  min_capacity: PG_DECIMAL('min_capacity').notNull(),
  max_capacity: PG_DECIMAL('max_capacity').notNull(),
  water_capacity: PG_DECIMAL('water_capacity').default(sql`0`),
  created_by: defaultUUID('created_by')
    .notNull()
    .references(() => hrSchema.users.uuid),
  created_at: DateTime('created_at').notNull(),
  updated_at: DateTime('updated_at').default(sql`null`),
  updated_by: defaultUUID('updated_by')
    .references(() => hrSchema.users.uuid)
    .default(sql`null`),
  remarks: text('remarks').default(sql`null`),
});

export const marketing_team = pgTable('marketing_team', {
  uuid: uuid_primary,
  name: text('name').notNull().unique(),
  created_at: DateTime('created_at').notNull(),
  updated_at: DateTime('updated_at').default(sql`null`),
  updated_by: defaultUUID('updated_by')
    .references(() => hrSchema.users.uuid)
    .default(sql`null`),
  created_by: defaultUUID('created_by').references(() => hrSchema.users.uuid),
  remarks: text('remarks').default(sql`null`),
});

export const marketing_team_entry = pgTable('marketing_team_entry', {
  uuid: uuid_primary,
  marketing_team_uuid: defaultUUID('marketing_team_uuid').references(
    () => marketing_team.uuid,
  ),
  marketing_uuid: defaultUUID('marketing_uuid').references(
    () => marketing.uuid,
  ),
  is_team_leader: boolean('is_team_leader').default(false),
  created_at: DateTime('created_at').notNull(),
  updated_at: DateTime('updated_at').default(sql`null`),
  updated_by: defaultUUID('updated_by')
    .references(() => hrSchema.users.uuid)
    .default(sql`null`),
  created_by: defaultUUID('created_by').references(() => hrSchema.users.uuid),
  remarks: text('remarks').default(sql`null`),
});

export const marketing_team_member_target = pgTable(
  'marketing_team_member_target',
  {
    uuid: uuid_primary,
    marketing_uuid: defaultUUID('marketing_uuid').references(
      () => marketing.uuid,
    ),
    year: integer('year').notNull(),
    month: integer('month').notNull(),
    zipper_amount: PG_DECIMAL('zipper_amount').default(sql`0`),
    thread_amount: PG_DECIMAL('thread_amount').default(sql`0`),
    created_at: DateTime('created_at').notNull(),
    updated_at: DateTime('updated_at').default(sql`null`),
    updated_by: defaultUUID('updated_by')
      .references(() => hrSchema.users.uuid)
      .default(sql`null`),
    created_by: defaultUUID('created_by').references(
      () => hrSchema.users.uuid,
    ),
    remarks: text('remarks').default(sql`null`),
  },
);

export const product_enum = pgEnum('product_enum', ['zipper', 'thread']);

export const production_capacity = pgTable('production_capacity', {
  uuid: uuid_primary,
  product: product_enum().default('zipper'),
  item: defaultUUID('item').references(() => properties.uuid),

  nylon_stopper: defaultUUID('nylon_stopper').references(
    () => properties.uuid,
  ),
  zipper_number: defaultUUID('zipper_number').references(
    () => properties.uuid,
  ),
  end_type: defaultUUID('end_type').references(() => properties.uuid),
  quantity: PG_DECIMAL('quantity').notNull(),
  created_at: DateTime('created_at').notNull(),
  updated_at: DateTime('updated_at').default(sql`null`),
  updated_by: defaultUUID('updated_by')
    .references(() => hrSchema.users.uuid)
    .default(sql`null`),
  created_by: defaultUUID('created_by').references(() => hrSchema.users.uuid),
  remarks: text('remarks').default(sql`null`),
});

export const subscription = pgTable('subscription', {
  id: serial('id'),
  endpoint: text('endpoint').notNull().unique(),
  created_at: DateTime('created_at').notNull(),
});

//* relations

export const buyer_rel = relations(buyer, ({ one }) => ({
  created_by: one(hrSchema.users, {
    fields: [buyer.created_by],
    references: [hrSchema.users.uuid],
  }),
  updated_by: one(hrSchema.users, {
    fields: [buyer.updated_by],
    references: [hrSchema.users.uuid],
  }),
}));

export const party_rel = relations(party, ({ one }) => ({
  created_by: one(hrSchema.users, {
    fields: [party.created_by],
    references: [hrSchema.users.uuid],
  }),
  updated_by: one(hrSchema.users, {
    fields: [party.updated_by],
    references: [hrSchema.users.uuid],
  }),
}));

export const marketing_rel = relations(marketing, ({ one }) => ({
  user: one(hrSchema.users, {
    fields: [marketing.user_uuid],
    references: [hrSchema.users.uuid],
  }),
  created_by: one(hrSchema.users, {
    fields: [marketing.created_by],
    references: [hrSchema.users.uuid],
  }),
  updated_by: one(hrSchema.users, {
    fields: [marketing.updated_by],
    references: [hrSchema.users.uuid],
  }),
}));

export const merchandiser_rel = relations(merchandiser, ({ one }) => ({
  party: one(party, {
    fields: [merchandiser.party_uuid],
    references: [party.uuid],
  }),
  created_by: one(hrSchema.users, {
    fields: [merchandiser.created_by],
    references: [hrSchema.users.uuid],
  }),
  updated_by: one(hrSchema.users, {
    fields: [merchandiser.updated_by],
    references: [hrSchema.users.uuid],
  }),
}));

export const factory_rel = relations(factory, ({ one }) => ({
  party: one(party, {
    fields: [factory.party_uuid],
    references: [party.uuid],
  }),
  created_by: one(hrSchema.users, {
    fields: [factory.created_by],
    references: [hrSchema.users.uuid],
  }),
  updated_by: one(hrSchema.users, {
    fields: [factory.updated_by],
    references: [hrSchema.users.uuid],
  }),
}));

export const properties_rel = relations(properties, ({ one }) => ({
  created_by: one(hrSchema.users, {
    fields: [properties.created_by],
    references: [hrSchema.users.uuid],
  }),
  updated_by: one(hrSchema.users, {
    fields: [properties.updated_by],
    references: [hrSchema.users.uuid],
  }),
}));

export const machine_rel = relations(machine, ({ one }) => ({
  created_by: one(hrSchema.users, {
    fields: [machine.created_by],
    references: [hrSchema.users.uuid],
  }),
  updated_by: one(hrSchema.users, {
    fields: [machine.updated_by],
    references: [hrSchema.users.uuid],
  }),
}));

export const marketing_team_rel = relations(marketing_team, ({ one }) => ({
  created_by: one(hrSchema.users, {
    fields: [marketing_team.created_by],
    references: [hrSchema.users.uuid],
  }),
  updated_by: one(hrSchema.users, {
    fields: [marketing_team.updated_by],
    references: [hrSchema.users.uuid],
  }),
}));

export const marketing_team_entry_rel = relations(marketing_team_entry, ({ one }) => ({
  marketing_team: one(marketing_team, {
    fields: [marketing_team_entry.marketing_team_uuid],
    references: [marketing_team.uuid],
  }),
  marketing: one(marketing, {
    fields: [marketing_team_entry.marketing_uuid],
    references: [marketing.uuid],
  }),
  created_by: one(hrSchema.users, {
    fields: [marketing_team_entry.created_by],
    references: [hrSchema.users.uuid],
  }),
  updated_by: one(hrSchema.users, {
    fields: [marketing_team_entry.updated_by],
    references: [hrSchema.users.uuid],
  }),
}));

export const marketing_team_member_target_rel = relations(marketing_team_member_target, ({ one }) => ({
  marketing: one(marketing, {
    fields: [marketing_team_member_target.marketing_uuid],
    references: [marketing.uuid],
  }),
  created_by: one(hrSchema.users, {
    fields: [marketing_team_member_target.created_by],
    references: [hrSchema.users.uuid],
  }),
  updated_by: one(hrSchema.users, {
    fields: [marketing_team_member_target.updated_by],
    references: [hrSchema.users.uuid],
  }),
}));

export const production_capacity_rel = relations(production_capacity, ({ one }) => ({
  item: one(properties, {
    fields: [production_capacity.item],
    references: [properties.uuid],
  }),
  nylon_stopper: one(properties, {
    fields: [production_capacity.nylon_stopper],
    references: [properties.uuid],
  }),
  zipper_number: one(properties, {
    fields: [production_capacity.zipper_number],
    references: [properties.uuid],
  }),
  end_type: one(properties, {
    fields: [production_capacity.end_type],
    references: [properties.uuid],
  }),
  created_by: one(hrSchema.users, {
    fields: [production_capacity.created_by],
    references: [hrSchema.users.uuid],
  }),
  updated_by: one(hrSchema.users, {
    fields: [production_capacity.updated_by],
    references: [hrSchema.users.uuid],
  }),
}));

// No relations for section and subscription

export default buyer;
