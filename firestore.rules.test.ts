/**
 * Dirty Dozen Security Rule Verification Harness for DukaanFlow Dropshipping.
 * Mirrors the 12 adversarial payloads defined in security_spec.md.
 */

export interface DirtyDozenCase {
  id: string;
  collection: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  actor: 'anonymous' | 'userA_owner' | 'userB_non_owner';
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
  enforcedByRule: string;
}

export const DIRTY_DOZEN_TEST_CASES: DirtyDozenCase[] = [
  {
    id: 'DD-01-store-identity-spoof',
    collection: 'stores/store_bad',
    operation: 'create',
    actor: 'userA_owner',
    payload: { id: 'store_bad', ownerUid: 'userB_uid', storeName: 'Hijacked' },
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'incoming().ownerUid == request.auth.uid',
  },
  {
    id: 'DD-02-product-shadow-field',
    collection: 'products/prod_1',
    operation: 'create',
    actor: 'userA_owner',
    payload: { id: 'prod_1', isFeaturedAdmin: true },
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidProduct(incoming()) -> data.keys().hasOnly(...)',
  },
  {
    id: 'DD-03-unauth-product-write',
    collection: 'products/prod_1',
    operation: 'create',
    actor: 'anonymous',
    payload: { id: 'prod_1', title: 'Rogue Watch' },
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'isVerifiedUser()',
  },
  {
    id: 'DD-04-orphan-product',
    collection: 'products/prod_orphan',
    operation: 'create',
    actor: 'userA_owner',
    payload: { id: 'prod_orphan', storeId: 'missing_store' },
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'exists(/databases/$(database)/documents/stores/$(incoming().storeId))',
  },
  {
    id: 'DD-05-unpublished-product-leak',
    collection: 'products/prod_draft',
    operation: 'get',
    actor: 'anonymous',
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'existing().isPublished == true || (isVerifiedUser() && existing().ownerUid == request.auth.uid)',
  },
  {
    id: 'DD-06-order-pii-read',
    collection: 'orders',
    operation: 'list',
    actor: 'userB_non_owner',
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'isVerifiedUser() && existing().ownerUid == request.auth.uid',
  },
  {
    id: 'DD-07-order-status-shortcut',
    collection: 'orders/ord_1',
    operation: 'create',
    actor: 'anonymous',
    payload: { id: 'ord_1', status: 'delivered' },
    expected: 'PERMISSION_DENIED',
    enforcedByRule: "incoming().status == 'pending'",
  },
  {
    id: 'DD-08-order-owner-hijack',
    collection: 'orders/ord_2',
    operation: 'create',
    actor: 'anonymous',
    payload: { id: 'ord_2', storeId: 'store_A', ownerUid: 'attacker_uid' },
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'incoming().ownerUid == get(/databases/$(database)/documents/stores/$(incoming().storeId)).data.ownerUid',
  },
  {
    id: 'DD-09-terminal-state-tamper',
    collection: 'orders/ord_delivered',
    operation: 'update',
    actor: 'userA_owner',
    payload: { status: 'pending' },
    expected: 'PERMISSION_DENIED',
    enforcedByRule: "!(existing().status in ['delivered', 'cancelled'])",
  },
  {
    id: 'DD-10-timestamp-forgery',
    collection: 'stores/store_A',
    operation: 'create',
    actor: 'userA_owner',
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'incoming().createdAt == request.time',
  },
  {
    id: 'DD-11-id-poisoning',
    collection: 'products/' + 'x'.repeat(200),
    operation: 'create',
    actor: 'userA_owner',
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidId(productId)',
  },
  {
    id: 'DD-12-campaign-cross-tenant',
    collection: 'campaigns/camp_A',
    operation: 'get',
    actor: 'userB_non_owner',
    expected: 'PERMISSION_DENIED',
    enforcedByRule: 'isVerifiedUser() && existing().ownerUid == request.auth.uid',
  },
];
