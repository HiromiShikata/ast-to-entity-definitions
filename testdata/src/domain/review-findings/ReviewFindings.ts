import type { Id } from 'ast-to-entity-definitions';

export type ReviewFindingsTag = {
  id: Id;
};

export type ReviewFindingsUser = {
  id: Id;
};

export type ReviewFindings = {
  stringArray: string[];
  genericStringArray: Array<string>;
  tagArray: ReviewFindingsTag[];
  genericTagArray: Array<ReviewFindingsTag>;
  nullableString: string | null;
  nullFirstString: null | string;
  recordValues: Record<string, number>;
  userId: ReviewFindingsUser['id'];
  userIdArray: ReviewFindingsUser['id'][];
  nullableUserIdArray: ReviewFindingsUser['id'][] | null;
  nullFirstUserIdArray: null | ReviewFindingsUser['id'][];
  optionalUserIdArray?: ReviewFindingsUser['id'][];
  genericUserIdArray: Array<ReviewFindingsUser['id']>;
  nullableUserId: ReviewFindingsUser['id'] | null;
};
