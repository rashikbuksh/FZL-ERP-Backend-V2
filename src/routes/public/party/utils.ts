import { createInsertSchema, createSelectSchema } from 'drizzle-zod';

import { dateTimePattern } from '@/utils';

import { party } from '../schema';

//* crud
export const selectSchema = createSelectSchema(party);

export const insertSchema = createInsertSchema(
  party,
  {
    uuid: schema => schema.uuid.length(15),
    name: schema => schema.name.min(1),
    short_name: schema => schema.short_name.optional(),
    created_at: schema => schema.created_at.regex(dateTimePattern, {
      message: 'created_at must be in the format "YYYY-MM-DD HH:MM:SS"',
    }),
    created_by: schema => schema.created_by.length(15),
    updated_at: schema => schema.updated_at.regex(dateTimePattern, {
      message: 'updated_at must be in the format "YYYY-MM-DD HH:MM:SS"',
    }),
    updated_by: schema => schema.updated_by.length(15).optional(),
  },
).required({
  uuid: true,
  name: true,
  created_at: true,
  created_by: true,
}).partial({
  short_name: true,
  updated_at: true,
  updated_by: true,
  remarks: true,
});

export const patchSchema = insertSchema.partial();
