import { test, expect } from 'vitest';
import { createMethods } from '../helpers/createMethods';
import { getSampleDMMF } from './testUtils';

test('createMethods with extraImport', async () => {
  const sampleDMMF = await getSampleDMMF();
  const extraImport = "import {myCustomFunction} from '../utils/fakeImports'";
  expect(
    await createMethods(sampleDMMF.datamodel, extraImport, undefined),
  ).toMatchSnapshot();
});

test('createMethods with extraExport', async () => {
  const sampleDMMF = await getSampleDMMF();
  const extraExport = "export * from '../utils/fakeImports'";
  expect(
    await createMethods(sampleDMMF.datamodel, undefined, extraExport),
  ).toMatchSnapshot();
});

test('createMethods with extraImport and extraExport', async () => {
  const sampleDMMF = await getSampleDMMF();
  const extraImport = "import {myCustomFunction} from '../utils/fakeImports'";
  const extraExport = "export * from '../utils/fakeImports'";
  expect(
    await createMethods(sampleDMMF.datamodel, extraImport, extraExport),
  ).toMatchSnapshot();
});

test('createMethods without extraImport', async () => {
  const sampleDMMF = await getSampleDMMF();
  expect(
    await createMethods(sampleDMMF.datamodel, undefined),
  ).toMatchSnapshot();
});

test('createMethods with `null` as `emptyValueAs`', async () => {
  const sampleDMMF = await getSampleDMMF();
  expect(
    await createMethods(sampleDMMF.datamodel, undefined, undefined, 'null'),
  ).toMatchSnapshot();
});

test('createMethods with default clientImportPath', async () => {
  const sampleDMMF = await getSampleDMMF();
  expect(
    await createMethods(
      sampleDMMF.datamodel,
      undefined,
      undefined,
      'null',
      undefined,
    ),
  ).toMatchSnapshot();
});

test('createMethods with custom clientImportPath', async () => {
  const sampleDMMF = await getSampleDMMF();
  expect(
    await createMethods(
      sampleDMMF.datamodel,
      undefined,
      undefined,
      'null',
      './src/generated/client',
    ),
  ).toMatchSnapshot();
});

test.each([
  ['fakeUser', 'int'],
  ['fakeUserComplete', 'int'],
  ['fakeUser2RelationComplete', 'user2Id'],
])('createMethods bounds %s.%s to a Prisma Int', async (method, field) => {
  const { datamodel } = await getSampleDMMF();
  const generated = await createMethods(datamodel);
  const body = generated
    .split(`export function ${method}() {`)[1]
    ?.split('\n}')[0];

  expect(body).toContain(`${field}: faker.number.int({ max: 2147483647 }),`);
});
