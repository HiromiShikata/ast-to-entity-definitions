// ./src/adapter/repositories/TsMorphEntityDefinitionRepository.ts
import * as ts from 'ts-morph';
import {
  PropertyTypeDeclaration,
  TsMorphEntityDefinitionRepository,
} from './TsMorphEntityDefinitionRepository';
import { EntityDefinition } from '../../domain/entities/EntityDefinition';

import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';

describe('TsMorphEntityDefinitionRepository', () => {
  let repository: TsMorphEntityDefinitionRepository;

  beforeEach(() => {
    repository = new TsMorphEntityDefinitionRepository();
  });

  const getTestFiles = (directoryPath: string): string[] => {
    return readdirSync(directoryPath)
      .filter((file) => file.endsWith('.ts'))
      .map((file) => join(directoryPath, file));
  };

  describe('find', () => {
    it('should return an array of EntityDefinition', async () => {
      const path = './testdata/src/domain/entities';
      const files = getTestFiles(path);
      const result = await repository.find(files);

      expect(result).toEqual<EntityDefinition[]>([
        {
          name: 'Administrator',
          properties: [
            {
              isReference: false,
              name: 'id',
              propertyType: 'Id',
            },
            {
              isArray: false,
              isNullable: false,
              isReference: true,
              isUnique: false,
              name: 'userId',
              targetEntityDefinitionName: 'User',
            },
            {
              acceptableValues: ['administrator'],
              isUnique: false,
              isNullable: false,
              isReference: false,
              isArray: false,
              name: 'role',
              propertyType: 'string',
            },
            {
              acceptableValues: null,
              isUnique: false,
              isNullable: false,
              isReference: false,
              isArray: false,
              name: 'deactivated',
              propertyType: 'boolean',
            },
            {
              acceptableValues: null,
              isUnique: false,
              isNullable: false,
              isReference: false,
              isArray: false,
              name: 'cachedDetail',
              propertyType: 'struct',
            },
            {
              acceptableValues: null,
              isUnique: false,
              isNullable: false,
              isReference: false,
              isArray: false,
              name: 'createdAt',
              propertyType: 'Date',
            },
          ],
        },
        {
          name: 'Group',
          properties: [
            {
              isReference: false,
              name: 'id',
              propertyType: 'Id',
            },
            {
              acceptableValues: null,
              isUnique: false,
              isNullable: false,
              isReference: false,
              isArray: false,
              name: 'name',
              propertyType: 'string',
            },
            {
              acceptableValues: ['Sports', 'Music', 'Movies'],
              isUnique: false,
              isNullable: false,
              isReference: false,
              isArray: false,
              name: 'category',
              propertyType: 'string',
            },
          ],
        },
        {
          name: 'Item',
          properties: [
            {
              isReference: false,
              name: 'id',
              propertyType: 'Id',
            },
            {
              acceptableValues: null,
              isUnique: false,
              isNullable: false,
              isReference: false,
              isArray: false,
              name: 'name',
              propertyType: 'string',
            },
            {
              isArray: false,
              isNullable: false,
              isReference: false,
              isUnique: false,
              name: 'content',
              propertyType: 'typedStruct',
              structTypeName: 'Content',
            },
            {
              isArray: false,
              isNullable: false,
              isReference: false,
              isUnique: false,
              name: 'unionedContent',
              propertyType: 'typedStruct',
              structTypeName: 'SubContentA | SubContentB',
            },
            {
              isArray: false,
              isNullable: false,
              isReference: false,
              isUnique: false,
              name: 'combined',
              propertyType: 'typedStruct',
              structTypeName: 'Combined',
            },
          ],
        },
        {
          name: 'User',
          properties: [
            {
              isReference: false,
              name: 'id',
              propertyType: 'Id',
            },
            {
              acceptableValues: null,
              isUnique: false,
              isNullable: false,
              isReference: false,
              isArray: false,
              name: 'name',
              propertyType: 'string',
            },
            {
              acceptableValues: null,
              isUnique: false,
              isNullable: false,
              isReference: false,
              isArray: false,
              name: 'deactivated',
              propertyType: 'boolean',
            },
            {
              acceptableValues: null,
              isUnique: false,
              isNullable: false,
              isReference: false,
              isArray: false,
              name: 'createdAt',
              propertyType: 'Date',
            },
            {
              isArray: false,
              isNullable: true,
              isReference: true,
              isUnique: false,
              name: 'parentUserId',
              targetEntityDefinitionName: 'User',
            },
          ],
        },
        {
          name: 'UserAddress',
          properties: [
            {
              isReference: false,
              name: 'id',
              propertyType: 'Id',
            },
            {
              isArray: false,
              isNullable: false,
              isReference: true,
              isUnique: true,
              name: 'userId',
              targetEntityDefinitionName: 'User',
            },
            {
              acceptableValues: null,
              isUnique: true,
              isNullable: false,
              isReference: false,
              isArray: false,
              name: 'address',
              propertyType: 'string',
            },
            {
              acceptableValues: null,
              isUnique: false,
              isArray: true,
              isNullable: false,
              isReference: false,
              name: 'stringArray',
              propertyType: 'string',
            },
            {
              acceptableValues: null,
              isUnique: false,
              isArray: true,
              isNullable: false,
              isReference: false,
              name: 'numberArray',
              propertyType: 'number',
            },
            {
              acceptableValues: null,
              isUnique: false,
              isArray: true,
              isNullable: false,
              isReference: false,
              name: 'booleanArray',
              propertyType: 'boolean',
            },
            {
              acceptableValues: null,
              isUnique: false,
              isArray: true,
              isNullable: false,
              isReference: false,
              name: 'dateArray',
              propertyType: 'Date',
            },
            {
              acceptableValues: ['home'],
              isUnique: false,
              isNullable: false,
              isReference: false,
              isArray: false,
              name: 'stringLiteral',
              propertyType: 'string',
            },
            {
              acceptableValues: ['1'],
              isUnique: false,
              isNullable: false,
              isReference: false,
              isArray: false,
              name: 'numberLiteral',
              propertyType: 'number',
            },
            {
              acceptableValues: ['true'],
              isUnique: false,
              isNullable: false,
              isReference: false,
              isArray: false,
              name: 'booleanLiteral',
              propertyType: 'boolean',
            },
            {
              acceptableValues: null,
              isUnique: false,
              isNullable: true,
              isReference: false,
              isArray: false,
              name: 'nullableWithNullUnion',
              propertyType: 'string',
            },
            {
              acceptableValues: null,
              isUnique: false,
              isNullable: true,
              isReference: false,
              isArray: false,
              name: 'nullableWithUndefined',
              propertyType: 'string',
            },
            {
              acceptableValues: null,
              isUnique: false,
              isNullable: true,
              isReference: false,
              isArray: false,
              name: 'nullableWithQuestionMark',
              propertyType: 'string',
            },
            {
              acceptableValues: ['dog', 'cat'],
              isUnique: false,
              isNullable: true,
              isReference: false,
              isArray: false,
              name: 'unionLiteralsWithSameTypeNullable',
              propertyType: 'string',
            },
            {
              acceptableValues: ['dog', 'cat'],
              isUnique: false,
              isNullable: true,
              isReference: false,
              isArray: false,
              name: 'unionLiteralsWithSameTypeQuestionMark',
              propertyType: 'string',
            },
            {
              acceptableValues: ['dog', 'cat'],
              isUnique: false,
              isNullable: false,
              isReference: false,
              isArray: false,
              name: 'unionLiteralsWithSameType',
              propertyType: 'string',
            },
          ],
        },
        {
          name: 'UserGroup',
          properties: [
            {
              isReference: false,
              name: 'id',
              propertyType: 'Id',
            },
            {
              isArray: false,
              isNullable: false,
              isReference: true,
              isUnique: false,
              name: 'userId',
              targetEntityDefinitionName: 'User',
            },
            {
              isArray: false,
              isNullable: false,
              isReference: true,
              isUnique: false,
              name: 'groupId',
              targetEntityDefinitionName: 'Group',
            },
          ],
        },
      ]);
    });

    it('spits error', async () => {
      const path = './testdata/src/domain/errors';
      const files = getTestFiles(path);
      await expect(repository.find(files)).rejects.toThrow(
        "Union types are not the same for property: invalidUnion: 'hoge' | 10;, types: string, number",
      );
    });

    // 追加: 判別子 Foo['type'] から acceptableValues を抽出できること
    it("extracts acceptableValues from discriminant via Foo['type']", async () => {
      const path = './testdata/src/domain/type_reference/Discriminant.ts';
      const files = [path];
      const result = await repository.find(files);

      const msg = result.find((e) => e.name === 'Discriminant');
      if (!msg) {
        throw new Error('Discriminant not found');
      }

      // contentType が string で、判別子 'type' のリテラル列挙を acceptableValues に持つ
      expect(msg).toEqual({
        name: 'Discriminant',
        properties: [
          {
            isReference: false,
            name: 'id',
            propertyType: 'Id',
          },
          {
            acceptableValues: null,
            isUnique: false,
            isNullable: false,
            isReference: false,
            isArray: false,
            name: 'userId',
            propertyType: 'string',
          },
          {
            acceptableValues: ['typeA', 'typeB', 'typeC'],
            isUnique: false,
            isNullable: false,
            isReference: false,
            isArray: false,
            name: 'contentType',
            propertyType: 'string',
          },
          {
            isArray: false,
            isNullable: false,
            isReference: false,
            isUnique: false,
            name: 'commonAttribute',
            propertyType: 'typedStruct',
            structTypeName: 'CommonAttributes',
          },
          {
            isArray: false,
            isNullable: false,
            isReference: false,
            isUnique: false,
            name: 'content',
            propertyType: 'typedStruct',
            structTypeName: 'DiscriminantContent',
          },
          {
            acceptableValues: null,
            isUnique: false,
            isNullable: false,
            isReference: false,
            isArray: false,
            name: 'createdAt',
            propertyType: 'Date',
          },
          {
            acceptableValues: null,
            isUnique: false,
            isNullable: false,
            isReference: false,
            isArray: false,
            name: 'updatedAt',
            propertyType: 'Date',
          },
        ],
      });
    });

    it('flattens intersection/extends for UsecaseTable* types', async () => {
      const path = './testdata/src/domain/type_reference/Intersection.ts';
      const files = [path];
      const result = await repository.find(files);

      expect(result).toEqual([
        {
          name: 'Intersection',
          properties: [
            { isReference: false, name: 'id', propertyType: 'Id' },
            {
              acceptableValues: null,
              isUnique: false,
              isNullable: false,
              isReference: false,
              isArray: false,
              name: 'fileId',
              propertyType: 'string',
            },
            {
              acceptableValues: null,
              isUnique: false,
              isNullable: false,
              isReference: false,
              isArray: true,
              name: 'chunkIds',
              propertyType: 'string',
            },
            {
              acceptableValues: null,
              isUnique: false,
              isNullable: false,
              isReference: false,
              isArray: false,
              name: 'strStacks',
              propertyType: 'struct',
            },
            {
              acceptableValues: null,
              isUnique: false,
              isNullable: false,
              isReference: false,
              isArray: false,
              name: 'year',
              propertyType: 'number',
            },
            {
              isArray: false,
              isNullable: false,
              isReference: false,
              isUnique: false,
              name: 'content',
              propertyType: 'typedStruct',
              structTypeName: 'IntersectionContent',
            },
            {
              acceptableValues: null,
              isArray: false,
              isNullable: true,
              isReference: false,
              isUnique: false,
              name: 'nameType',
              propertyType: 'string',
            },
          ],
        },
      ]);
    });

    it('keeps existing array, nullable, and reference behavior', async () => {
      const path = './testdata/src/domain/review-findings/ReviewFindings.ts';
      const result = await repository.find([path]);
      const entity = result.find(
        (definition) => definition.name === 'ReviewFindings',
      );

      expect(entity).toEqual({
        name: 'ReviewFindings',
        properties: expect.arrayContaining([
          {
            acceptableValues: null,
            isArray: true,
            isNullable: false,
            isReference: false,
            isUnique: false,
            name: 'stringArray',
            propertyType: 'string',
          },
          {
            acceptableValues: null,
            isArray: false,
            isNullable: true,
            isReference: false,
            isUnique: false,
            name: 'nullableString',
            propertyType: 'string',
          },
          {
            isArray: false,
            isNullable: false,
            isReference: true,
            isUnique: false,
            name: 'userId',
            targetEntityDefinitionName: 'ReviewFindingsUser',
          },
        ]),
      });
    });

    it('recognizes generic arrays as arrays of their element types', async () => {
      const path = './testdata/src/domain/review-findings/ReviewFindings.ts';
      const result = await repository.find([path]);
      const entity = result.find(
        (definition) => definition.name === 'ReviewFindings',
      );

      expect(entity?.properties).toEqual(
        expect.arrayContaining([
          {
            acceptableValues: null,
            isArray: true,
            isNullable: false,
            isReference: false,
            isUnique: false,
            name: 'genericStringArray',
            propertyType: 'string',
          },
          {
            isArray: true,
            isNullable: false,
            isReference: false,
            isUnique: false,
            name: 'genericTagArray',
            propertyType: 'typedStruct',
            structTypeName: 'ReviewFindingsTag',
          },
        ]),
      );
    });

    it('treats null-first unions like equivalent string-first unions', async () => {
      const path = './testdata/src/domain/review-findings/ReviewFindings.ts';
      const result = await repository.find([path]);
      const entity = result.find(
        (definition) => definition.name === 'ReviewFindings',
      );

      expect(entity?.properties).toEqual(
        expect.arrayContaining([
          {
            acceptableValues: null,
            isArray: false,
            isNullable: true,
            isReference: false,
            isUnique: false,
            name: 'nullFirstString',
            propertyType: 'string',
          },
        ]),
      );
    });

    it('does not classify Record values from the key type', async () => {
      const path = './testdata/src/domain/review-findings/ReviewFindings.ts';
      const result = await repository.find([path]);
      const entity = result.find(
        (definition) => definition.name === 'ReviewFindings',
      );

      expect(entity?.properties).toEqual(
        expect.arrayContaining([
          {
            isArray: false,
            isNullable: false,
            isReference: false,
            isUnique: false,
            name: 'recordValues',
            propertyType: 'typedStruct',
            structTypeName: 'Record<string, number>',
          },
        ]),
      );
    });

    it('recognizes indexed-access reference arrays and nullable references', async () => {
      const path = './testdata/src/domain/review-findings/ReviewFindings.ts';
      const result = await repository.find([path]);
      const entity = result.find(
        (definition) => definition.name === 'ReviewFindings',
      );

      expect(entity?.properties).toEqual(
        expect.arrayContaining([
          {
            isArray: false,
            isNullable: false,
            isReference: true,
            isUnique: false,
            name: 'userId',
            targetEntityDefinitionName: 'ReviewFindingsUser',
          },
          {
            isArray: true,
            isNullable: false,
            isReference: true,
            isUnique: false,
            name: 'userIdArray',
            targetEntityDefinitionName: 'ReviewFindingsUser',
          },
          {
            isArray: true,
            isNullable: true,
            isReference: true,
            isUnique: false,
            name: 'nullableUserIdArray',
            targetEntityDefinitionName: 'ReviewFindingsUser',
          },
          {
            isArray: true,
            isNullable: true,
            isReference: true,
            isUnique: false,
            name: 'nullFirstUserIdArray',
            targetEntityDefinitionName: 'ReviewFindingsUser',
          },
          {
            isArray: true,
            isNullable: true,
            isReference: true,
            isUnique: false,
            name: 'optionalUserIdArray',
            targetEntityDefinitionName: 'ReviewFindingsUser',
          },
          {
            isArray: true,
            isNullable: false,
            isReference: true,
            isUnique: false,
            name: 'genericUserIdArray',
            targetEntityDefinitionName: 'ReviewFindingsUser',
          },
          {
            isArray: false,
            isNullable: true,
            isReference: true,
            isUnique: false,
            name: 'nullableUserId',
            targetEntityDefinitionName: 'ReviewFindingsUser',
          },
        ]),
      );
    });

    it('preserves array shape for nullable primitive unions regardless of null position', async () => {
      const directoryPath = mkdtempSync(join(tmpdir(), 'entity-definition-'));
      const filePath = join(directoryPath, 'NullableArrayEntity.ts');
      writeFileSync(
        filePath,
        `export type NullableArrayEntity = {
  array: string[];
  nullFirstArray: null | string[];
  nullLastArray: string[] | null;
  nullFirstString: null | string;
  nullLastString: string | null;
};
`,
      );

      try {
        const [entity] = await repository.find([filePath]);
        const properties = new Map(
          entity.properties.map((property) => [property.name, property]),
        );
        const arrayProperty = properties.get('array');

        expect(arrayProperty).toBeDefined();
        expect([
          {
            name: 'nullFirstArray',
            property: properties.get('nullFirstArray'),
          },
          {
            name: 'nullLastArray',
            property: properties.get('nullLastArray'),
          },
        ]).toEqual([
          {
            name: 'nullFirstArray',
            property: {
              ...arrayProperty,
              isNullable: true,
              name: 'nullFirstArray',
            },
          },
          {
            name: 'nullLastArray',
            property: {
              acceptableValues: null,
              isArray: false,
              isNullable: true,
              isReference: false,
              isUnique: false,
              name: 'nullLastArray',
              propertyType: 'string',
            },
          },
        ]);
        expect([
          properties.get('nullFirstString'),
          properties.get('nullLastString'),
        ]).toEqual([
          {
            acceptableValues: null,
            isArray: false,
            isNullable: true,
            isReference: false,
            isUnique: false,
            name: 'nullFirstString',
            propertyType: 'string',
          },
          {
            acceptableValues: null,
            isArray: false,
            isNullable: true,
            isReference: false,
            isUnique: false,
            name: 'nullLastString',
            propertyType: 'string',
          },
        ]);
      } finally {
        rmSync(directoryPath, { recursive: true, force: true });
      }
    });

    it('preserves scalar shape for non-nullable mixed unions regardless of array position', async () => {
      const directoryPath = mkdtempSync(join(tmpdir(), 'entity-definition-'));
      const filePath = join(directoryPath, 'MixedUnionEntity.ts');
      writeFileSync(
        filePath,
        `export type MixedUnionEntity = {
  mixedArrayFirst: string | string[];
  mixedArrayLast: string[] | string;
};
`,
      );

      try {
        const [entity] = await repository.find([filePath]);
        const properties = new Map(
          entity.properties.map((property) => [property.name, property]),
        );

        const expectedProperties = [
          { name: 'mixedArrayFirst', isArray: false, propertyType: 'string' },
          { name: 'mixedArrayLast', isArray: false, propertyType: 'string' },
        ];

        for (const expectedProperty of expectedProperties) {
          expect(properties.get(expectedProperty.name)).toEqual(
            expect.objectContaining(expectedProperty),
          );
        }
      } finally {
        rmSync(directoryPath, { recursive: true, force: true });
      }
    });

    it.each([
      {
        propertyName: 'stringArrayFirst',
        propertyType: 'string',
        typeText: 'string[] | null',
      },
      {
        propertyName: 'objectArrayFirst',
        propertyType: 'typedStruct',
        structTypeName: '{ a: string }[] | null',
        typeText: '{ a: string }[] | null',
      },
    ])(
      'pins origin behavior for array-first nullable union $propertyName',
      async ({ propertyName, propertyType, structTypeName, typeText }) => {
        const directoryPath = mkdtempSync(join(tmpdir(), 'entity-definition-'));
        const filePath = join(directoryPath, 'ArrayFirstNullableEntity.ts');
        writeFileSync(
          filePath,
          `export type ArrayFirstNullableEntity = {
  ${propertyName}: ${typeText};
};
`,
        );

        try {
          const [entity] = await repository.find([filePath]);
          const property = entity.properties[0];

          expect(property).toEqual({
            ...(propertyType === 'typedStruct'
              ? {
                  isArray: false,
                  isNullable: true,
                  isReference: false,
                  isUnique: false,
                  name: propertyName,
                  propertyType,
                  structTypeName,
                }
              : {
                  acceptableValues: null,
                  isArray: false,
                  isNullable: true,
                  isReference: false,
                  isUnique: false,
                  name: propertyName,
                  propertyType,
                }),
          });
        } finally {
          rmSync(directoryPath, { recursive: true, force: true });
        }
      },
    );

    it('keeps scalar shape for unions mixing a scalar with an array, with or without null', async () => {
      const directoryPath = mkdtempSync(join(tmpdir(), 'entity-definition-'));
      const filePath = join(directoryPath, 'NullableMixedUnionEntity.ts');
      writeFileSync(
        filePath,
        `export type NullableMixedUnionEntity = {
  nullFirstMixed: string | string[] | null;
  nullLastMixed: null | string[] | string;
};
`,
      );

      try {
        const [entity] = await repository.find([filePath]);
        const properties = new Map(
          entity.properties.map((property) => [property.name, property]),
        );
        const expectedProperties = [
          { name: 'nullFirstMixed', isArray: false, propertyType: 'string' },
          { name: 'nullLastMixed', isArray: false, propertyType: 'string' },
        ];

        for (const expectedProperty of expectedProperties) {
          expect(properties.get(expectedProperty.name)).toEqual(
            expect.objectContaining(expectedProperty),
          );
        }
      } finally {
        rmSync(directoryPath, { recursive: true, force: true });
      }
    });

    it('lifts nullable object arrays without changing their property definition', async () => {
      const directoryPath = mkdtempSync(join(tmpdir(), 'entity-definition-'));
      const filePath = join(directoryPath, 'NullableObjectArrayEntity.ts');
      writeFileSync(
        filePath,
        `export type NullableObjectArrayEntity = {
  nonNullObjectArray: { a: string }[];
  nullFirstObjectArray: null | { a: string }[];
  nullLastObjectArray: { a: string }[] | null;
};
`,
      );

      try {
        const [entity] = await repository.find([filePath]);
        const properties = new Map(
          entity.properties.map((property) => [property.name, property]),
        );
        const nonNullObjectArrayProperty = properties.get('nonNullObjectArray');

        expect(nonNullObjectArrayProperty).toBeDefined();
        expect([
          properties.get('nullFirstObjectArray'),
          properties.get('nullLastObjectArray'),
        ]).toEqual([
          {
            ...nonNullObjectArrayProperty,
            name: 'nullFirstObjectArray',
            isNullable: true,
          },
          {
            ...nonNullObjectArrayProperty,
            name: 'nullLastObjectArray',
            isArray: false,
            isNullable: true,
            structTypeName: '{ a: string }[] | null',
          },
        ]);
      } finally {
        rmSync(directoryPath, { recursive: true, force: true });
      }
    });

    it('lifts nullable arrays when null is accompanied by undefined', async () => {
      const directoryPath = mkdtempSync(join(tmpdir(), 'entity-definition-'));
      const filePath = join(
        directoryPath,
        'NullableArrayWithUndefinedEntity.ts',
      );
      writeFileSync(
        filePath,
        `export type NullableArrayWithUndefinedEntity = {
  array: string[];
  nullFirstArray: null | string[] | undefined;
  nullBeforeUndefinedArray: null | undefined | string[];
};
`,
      );

      try {
        const [entity] = await repository.find([filePath]);
        const properties = new Map(
          entity.properties.map((property) => [property.name, property]),
        );
        const arrayProperty = properties.get('array');

        expect(arrayProperty).toBeDefined();
        expect(arrayProperty).toEqual(
          expect.objectContaining({
            isArray: true,
            propertyType: 'string',
          }),
        );

        const expectedProperties = [
          'nullFirstArray',
          'nullBeforeUndefinedArray',
        ].map((name) => ({
          ...arrayProperty,
          isNullable: true,
          name,
        }));

        expect([
          properties.get('nullFirstArray'),
          properties.get('nullBeforeUndefinedArray'),
        ]).toEqual(expectedProperties);
      } finally {
        rmSync(directoryPath, { recursive: true, force: true });
      }
    });
  });

  describe('isNullable', () => {
    it('success', async () => {
      const project = new ts.Project();
      project.addSourceFileAtPath(
        './testdata/src/domain/entities/UserAddress.ts',
      );
      const userAddressType = project
        .getSourceFiles()
        .flatMap((s) => s.getTypeAliases())[0];
      userAddressType.getType().getPropertyOrThrow('id');

      const getPropertyType = (name: string): PropertyTypeDeclaration => {
        const property = userAddressType
          .getDescendantsOfKind(ts.SyntaxKind.PropertySignature)
          .find((p) => p.getName() === name);
        if (!property) {
          throw new Error(`Property ${name} not found.`);
        }
        return repository.getPropertyTypeDeclaration(property);
      };

      expect(repository.isNullable(getPropertyType('id'))).toEqual(false);
      expect(
        repository.isNullable(getPropertyType('nullableWithNullUnion')),
      ).toEqual(true);
      expect(
        repository.isNullable(getPropertyType('nullableWithUndefined')),
      ).toEqual(true);
      expect(
        repository.isNullable(getPropertyType('nullableWithQuestionMark')),
      ).toEqual(true);
      expect(
        repository.isNullable(
          getPropertyType('unionLiteralsWithSameTypeNullable'),
        ),
      ).toEqual(true);

      expect(
        repository.isNullable(
          getPropertyType('unionLiteralsWithSameTypeQuestionMark'),
        ),
      ).toEqual(true);

      expect(
        repository.isNullable(getPropertyType('unionLiteralsWithSameType')),
      ).toEqual(false);
    });
  });
  describe('isReferencePropertyByTypeDeclaration', () => {
    it.each([
      { typeText: "User['id']", expected: true },
      { typeText: 'User["id"]', expected: true },
      { typeText: 'User | undefined', expected: false },
      { typeText: 'User["test"]', expected: false },
    ])(
      'returns $expected for type declaration $typeText',
      ({ typeText, expected }: { typeText: string; expected: boolean }) => {
        // return typeDecl.indexedAccess?.index.typeText === "'id'"
        const project = new ts.Project();
        const sourceFile = project.createSourceFile(
          'Temp.ts',
          `type Temp = { user: ${typeText} }`,
          { overwrite: true },
        );
        const typeAlias = sourceFile.getTypeAliases()[0];
        const property = typeAlias
          ?.getDescendantsOfKind(ts.SyntaxKind.PropertySignature)
          .find((p) => p.getName() === 'user');
        if (!property) {
          throw new Error('Property user not found.');
        }
        const propertyType = repository.getPropertyTypeDeclaration(property);
        expect(
          repository.isReferencePropertyByTypeDeclaration(propertyType),
        ).toBe(expected);
      },
    );
  });

  describe('find - project state management', () => {
    it('should not accumulate files from previous calls', async () => {
      // First call with two files
      const firstPath = './testdata/src/domain/entities';
      const firstFiles = getTestFiles(firstPath);
      const firstResult = await repository.find(firstFiles);
      const firstResultCount = firstResult.length;

      // Second call with only one file
      const secondFiles = [firstFiles[0]];
      const secondResult = await repository.find(secondFiles);

      // Second result should only contain entities from the single file
      // If project state is not reset, it would contain all files from first call
      expect(secondResult.length).toBeLessThan(firstResultCount);
      expect(secondResult.length).toBeGreaterThan(0);
    });

    it('should return empty array when given empty file list', async () => {
      // First call with files to populate project
      const path = './testdata/src/domain/entities';
      const files = getTestFiles(path);
      await repository.find(files);

      // Second call with empty list should return empty array
      const result = await repository.find([]);
      expect(result).toEqual([]);
    });

    it('should handle multiple consecutive calls correctly', async () => {
      const path = './testdata/src/domain/entities';
      const allFiles = getTestFiles(path);

      // Call 1: All files
      const result1 = await repository.find(allFiles);
      const count1 = result1.length;

      // Call 2: Subset of files
      const subsetFiles = allFiles.slice(0, 2);
      const result2 = await repository.find(subsetFiles);
      const count2 = result2.length;

      // Call 3: All files again
      const result3 = await repository.find(allFiles);
      const count3 = result3.length;

      // Results should be consistent based on input
      expect(count2).toBeLessThan(count1);
      expect(count3).toBe(count1);
    });
  });
});
