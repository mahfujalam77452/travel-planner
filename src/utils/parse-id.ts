import { z } from 'zod';

export const parseId = (id: unknown) => z.coerce.number().int().positive().parse(id);