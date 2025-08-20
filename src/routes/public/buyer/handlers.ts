import type { AppRouteHandler } from '@/lib/types';

import { desc, eq } from 'drizzle-orm';
import { alias } from 'drizzle-orm/pg-core';
import * as HSCode from 'stoker/http-status-codes';

import db from '@/db';
import * as hrSchema from '@/routes/hr/schema';
import { createToast, DataNotFound, ObjectNotFound } from '@/utils/return';

import type { CreateRoute, GetOneRoute, ListRoute, PatchRoute, RemoveRoute } from './routes';

import { buyer } from '../schema';

const updatedByUser = alias(hrSchema.users, 'updated_by_user');

export const create: AppRouteHandler<CreateRoute> = async (c: any) => {
  const value = c.req.valid('json');

  const [data] = await db.insert(buyer).values(value).returning({
    name: buyer.name,
  });

  return c.json(createToast('create', data.name), HSCode.OK);
};

export const patch: AppRouteHandler<PatchRoute> = async (c: any) => {
  const { uuid } = c.req.valid('param');
  const updates = c.req.valid('json');

  if (Object.keys(updates).length === 0)
    return ObjectNotFound(c);

  const [data] = await db.update(buyer)
    .set(updates)
    .where(eq(buyer.uuid, uuid))
    .returning({
      name: buyer.name,
    });

  if (!data)
    return DataNotFound(c);

  return c.json(createToast('update', data.name), HSCode.OK);
};

export const remove: AppRouteHandler<RemoveRoute> = async (c: any) => {
  const { uuid } = c.req.valid('param');

  const [data] = await db.delete(buyer)
    .where(eq(buyer.uuid, uuid))
    .returning({
      name: buyer.name,
    });

  if (!data)
    return DataNotFound(c);

  return c.json(createToast('delete', data.name), HSCode.OK);
};

export const list: AppRouteHandler<ListRoute> = async (c: any) => {
  const resultPromise = db.select({
    uuid: buyer.uuid,
    name: buyer.name,
    short_name: buyer.short_name,
    created_at: buyer.created_at,
    updated_at: buyer.updated_at,
    updated_by: buyer.updated_by,
    updated_by_name: updatedByUser.name,
    created_by: buyer.created_by,
    created_by_name: hrSchema.users.name,
    remarks: buyer.remarks,
  })
    .from(buyer)
    .leftJoin(hrSchema.users, eq(buyer.created_by, hrSchema.users.uuid))
    .leftJoin(updatedByUser, eq(buyer.updated_by, updatedByUser.uuid))
    .orderBy(desc(buyer.created_at));

  const data = await resultPromise;

  return c.json(data || [], HSCode.OK);
};

export const getOne: AppRouteHandler<GetOneRoute> = async (c: any) => {
  const { uuid } = c.req.valid('param');

  const resultPromise = db.select({
    uuid: buyer.uuid,
    name: buyer.name,
    short_name: buyer.short_name,
    created_at: buyer.created_at,
    updated_at: buyer.updated_at,
    updated_by: buyer.updated_by,
    updated_by_name: updatedByUser.name,
    created_by: buyer.created_by,
    created_by_name: hrSchema.users.name,
    remarks: buyer.remarks,
  })
    .from(buyer)
    .leftJoin(hrSchema.users, eq(buyer.created_by, hrSchema.users.uuid))
    .leftJoin(updatedByUser, eq(buyer.updated_by, updatedByUser.uuid))
    .where(eq(buyer.uuid, uuid));

  const [data] = await resultPromise;

  if (!data)
    return DataNotFound(c);

  return c.json(data || {}, HSCode.OK);
};
