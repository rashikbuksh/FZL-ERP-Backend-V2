import type { AppRouteHandler } from '@/lib/types';

import { desc, eq } from 'drizzle-orm';
import { alias } from 'drizzle-orm/pg-core';
import * as HSCode from 'stoker/http-status-codes';

import db from '@/db';
import * as hrSchema from '@/routes/hr/schema';
import { createToast, DataNotFound, ObjectNotFound } from '@/utils/return';

import type { CreateRoute, GetOneRoute, ListRoute, PatchRoute, RemoveRoute } from './routes';

import { party } from '../schema';

const updatedByUser = alias(hrSchema.users, 'updated_by_user');

export const create: AppRouteHandler<CreateRoute> = async (c: any) => {
  const value = c.req.valid('json');

  const [data] = await db.insert(party).values(value).returning({
    name: party.name,
  });

  return c.json(createToast('create', data.name), HSCode.OK);
};

export const patch: AppRouteHandler<PatchRoute> = async (c: any) => {
  const { uuid } = c.req.valid('param');
  const updates = c.req.valid('json');

  if (Object.keys(updates).length === 0)
    return ObjectNotFound(c);

  const [data] = await db.update(party)
    .set(updates)
    .where(eq(party.uuid, uuid))
    .returning({
      name: party.name,
    });

  if (!data)
    return DataNotFound(c);

  return c.json(createToast('update', data.name), HSCode.OK);
};

export const remove: AppRouteHandler<RemoveRoute> = async (c: any) => {
  const { uuid } = c.req.valid('param');

  const [data] = await db.delete(party)
    .where(eq(party.uuid, uuid))
    .returning({
      name: party.name,
    });

  if (!data)
    return DataNotFound(c);

  return c.json(createToast('delete', data.name), HSCode.OK);
};

export const list: AppRouteHandler<ListRoute> = async (c: any) => {
  const resultPromise = db.select({
    uuid: party.uuid,
    name: party.name,
    short_name: party.short_name,
    created_at: party.created_at,
    updated_at: party.updated_at,
    updated_by: party.updated_by,
    updated_by_name: updatedByUser.name,
    created_by: party.created_by,
    created_by_name: hrSchema.users.name,
    remarks: party.remarks,
  })
    .from(party)
    .leftJoin(hrSchema.users, eq(party.created_by, hrSchema.users.uuid))
    .leftJoin(updatedByUser, eq(party.updated_by, updatedByUser.uuid))
    .orderBy(desc(party.created_at));

  const data = await resultPromise;

  return c.json(data || [], HSCode.OK);
};

export const getOne: AppRouteHandler<GetOneRoute> = async (c: any) => {
  const { uuid } = c.req.valid('param');

  const resultPromise = db.select({
    uuid: party.uuid,
    name: party.name,
    short_name: party.short_name,
    created_at: party.created_at,
    updated_at: party.updated_at,
    updated_by: party.updated_by,
    updated_by_name: updatedByUser.name,
    created_by: party.created_by,
    created_by_name: hrSchema.users.name,
    remarks: party.remarks,
  })
    .from(party)
    .leftJoin(hrSchema.users, eq(party.created_by, hrSchema.users.uuid))
    .leftJoin(updatedByUser, eq(party.updated_by, updatedByUser.uuid))
    .where(eq(party.uuid, uuid));

  const [data] = await resultPromise;

  if (!data)
    return DataNotFound(c);

  return c.json(data || {}, HSCode.OK);
};
