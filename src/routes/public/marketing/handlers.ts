import type { AppRouteHandler } from '@/lib/types';

import { desc, eq } from 'drizzle-orm';
import { alias } from 'drizzle-orm/pg-core';
import * as HSCode from 'stoker/http-status-codes';

import db from '@/db';
import * as hrSchema from '@/routes/hr/schema';
import { createToast, DataNotFound, ObjectNotFound } from '@/utils/return';

import type { CreateRoute, GetOneRoute, ListRoute, PatchRoute, RemoveRoute } from './routes';

import { marketing } from '../schema';

const updatedByUser = alias(hrSchema.users, 'updated_by_user');
const marketingUser = alias(hrSchema.users, 'marketing_user');

export const create: AppRouteHandler<CreateRoute> = async (c: any) => {
  const value = c.req.valid('json');

  const [data] = await db.insert(marketing).values(value).returning({
    name: marketing.name,
  });

  return c.json(createToast('create', data.name), HSCode.OK);
};

export const patch: AppRouteHandler<PatchRoute> = async (c: any) => {
  const { uuid } = c.req.valid('param');
  const updates = c.req.valid('json');

  if (Object.keys(updates).length === 0)
    return ObjectNotFound(c);

  const [data] = await db.update(marketing)
    .set(updates)
    .where(eq(marketing.uuid, uuid))
    .returning({
      name: marketing.name,
    });

  if (!data)
    return DataNotFound(c);

  return c.json(createToast('update', data.name), HSCode.OK);
};

export const remove: AppRouteHandler<RemoveRoute> = async (c: any) => {
  const { uuid } = c.req.valid('param');

  const [data] = await db.delete(marketing)
    .where(eq(marketing.uuid, uuid))
    .returning({
      name: marketing.name,
    });

  if (!data)
    return DataNotFound(c);

  return c.json(createToast('delete', data.name), HSCode.OK);
};

export const list: AppRouteHandler<ListRoute> = async (c: any) => {
  const resultPromise = db.select({
    uuid: marketing.uuid,
    name: marketing.name,
    short_name: marketing.short_name,
    user_uuid: marketing.user_uuid,
    user_designation: hrSchema.designation.name,
    created_at: marketing.created_at,
    updated_at: marketing.updated_at,
    updated_by: marketing.updated_by,
    updated_by_name: updatedByUser.name,
    created_by: marketing.created_by,
    created_by_name: hrSchema.users.name,
    remarks: marketing.remarks,
  })
    .from(marketing)
    .leftJoin(hrSchema.users, eq(marketing.created_by, hrSchema.users.uuid))
    .leftJoin(updatedByUser, eq(marketing.updated_by, updatedByUser.uuid))
    .leftJoin(marketingUser, eq(marketing.user_uuid, marketingUser.uuid))
    .leftJoin(
      hrSchema.designation,
      eq(marketingUser.designation_uuid, hrSchema.designation.uuid),
    )
    .orderBy(desc(marketing.created_at));

  const data = await resultPromise;

  return c.json(data || [], HSCode.OK);
};

export const getOne: AppRouteHandler<GetOneRoute> = async (c: any) => {
  const { uuid } = c.req.valid('param');

  const resultPromise = db.select({
    uuid: marketing.uuid,
    name: marketing.name,
    short_name: marketing.short_name,
    user_uuid: marketing.user_uuid,
    user_designation: hrSchema.designation.name,
    created_at: marketing.created_at,
    updated_at: marketing.updated_at,
    updated_by: marketing.updated_by,
    updated_by_name: updatedByUser.name,
    created_by: marketing.created_by,
    created_by_name: hrSchema.users.name,
    remarks: marketing.remarks,
  })
    .from(marketing)
    .leftJoin(hrSchema.users, eq(marketing.created_by, hrSchema.users.uuid))
    .leftJoin(updatedByUser, eq(marketing.updated_by, updatedByUser.uuid))
    .leftJoin(marketingUser, eq(marketing.user_uuid, marketingUser.uuid))
    .leftJoin(
      hrSchema.designation,
      eq(marketingUser.designation_uuid, hrSchema.designation.uuid),
    )
    .where(eq(marketing.uuid, uuid));

  const [data] = await resultPromise;

  if (!data)
    return DataNotFound(c);

  return c.json(data || {}, HSCode.OK);
};
