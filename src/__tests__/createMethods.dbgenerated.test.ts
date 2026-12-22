import { test, expect } from 'vitest';
import { getDMMF, getSchemaWithPath } from '@prisma/internals';
import path from 'path';
import { createMethods } from '../helpers/createMethods';

async function getDbGeneratedDMMF() {
  const { schemas } = await getSchemaWithPath({
    schemaPath: {
      cliProvidedPath: path.join(__dirname, './dbgenerated.prisma'),
    },
  });
  return getDMMF({
    datamodel: schemas,
  });
}

test('dbgenerated defaults fall back to type-based faker values', async () => {
  const { datamodel } = await getDbGeneratedDMMF();
  const generated = await createMethods(datamodel);

  expect(generated).not.toContain('[object Object]');
  expect(generated).toContain('someId: faker.number.int({ max: 2147483647 }),');
  expect(generated).toContain('someString: faker.lorem.words(5),');
  expect(generated).toContain('someNullable: undefined,');
  expect(generated).toContain(
    'someWithFake: faker.number.int({ min: 1, max: 9 }),',
  );
});

test('dbgenerated optional fields respect emptyValueAs', async () => {
  const { datamodel } = await getDbGeneratedDMMF();
  const generated = await createMethods(
    datamodel,
    undefined,
    undefined,
    'null',
  );

  expect(generated).not.toContain('[object Object]');
  expect(generated).toContain('someNullable: null,');
});
