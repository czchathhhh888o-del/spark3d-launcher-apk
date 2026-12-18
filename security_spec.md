# Security Specification — DukaanFlow PKR Dropshipping

## 1. Data Invariants
1. **Store Ownership**: A `DropshipStore` document in `/stores/{storeId}` can only be created or modified by a verified Google-authenticated user whose `request.auth.uid == ownerUid`.
2. **Product Integrity**: A `DropshipProduct` document in `/products/{productId}` cannot exist without a valid parent `storeId` in `/stores/{storeId}` owned by `request.auth.uid`. Public shoppers can only read/list products where `isPublished == true`.
3. **Order PII Isolation**: `CustomerOrder` documents in `/orders/{orderId}` contain customer PII (`customerName`, `customerPhone`, `customerCity`, `customerAddress`). Only the verified store owner (`ownerUid == request.auth.uid`) may `get` or `list` orders.
4. **Order Origin & Financial Integrity**: Any storefront order created in `/orders/{orderId}` MUST reference an existing `/stores/{storeId}` and `/products/{productId}`, MUST have `ownerUid` matching the store's `ownerUid`, MUST start with `status == "pending"` and `paymentMethod == "COD"`, and MUST use server-verified `request.time` timestamps.
5. **Terminal State Locking**: Once an order reaches `status == "delivered"` or `status == "cancelled"`, no further updates are permitted.
6. **Campaign Ownership**: `MarketingCampaign` documents in `/campaigns/{campaignId}` are strictly private to the verified merchant (`ownerUid == request.auth.uid`) and must reference an existing product.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Identity Spoofing on Store Create**: Signed-in user A sends `ownerUid: "user_B"` to `/stores/store_bad`.
2. **Shadow Field on Product Create**: Owner sends valid product plus ghost field `isFeaturedAdmin: true`.
3. **Unauthenticated Product Write**: Anonymous user attempts to create or update `/products/prod_1`.
4. **Orphan Product Create**: Owner creates `/products/prod_orphan` pointing to non-existent `storeId: "missing_store"`.
5. **Unpublished Product Leak**: Anonymous shopper queries `/products` without `isPublished == true` (or tries to `get` an unpublished draft).
6. **Order PII Blanket Read**: Signed-in non-owner user B attempts `get` or `list` on `/orders` belonging to merchant A.
7. **Order Status Shortcutting**: Shopper submits new COD order with `status: "delivered"` instead of `"pending"`.
8. **Order Owner Hijack**: Shopper submits order for store A with `ownerUid: "attacker_uid"`.
9. **Terminal State Tampering**: Merchant attempts to update an order whose existing `status == "delivered"` back to `"pending"`.
10. **Timestamp Forgery**: Merchant sends `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`.
11. **ID Poisoning**: Attacker writes document to `/products/../../admin` or a 500-character document ID.
12. **Campaign Cross-Tenant Read**: User B attempts to `list` or `get` `/campaigns` owned by User A.
