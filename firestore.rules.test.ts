/**
 * Adversarial "Dirty Dozen" Payload Specification for Firestore Security Rules
 * Target: /affiliates/{userId}
 */

export const DIRTY_DOZEN_PAYLOADS = {
  extraFieldInjection: {
    description: 'Reject payload containing undeclared key isSuperAdmin',
    expected: 'DENY',
    payload: {
      isSuperAdmin: true,
    },
  },
  commissionSelfInflationOnCreate: {
    description: 'Reject affiliate creation with pre-inflated pendingCommission > 0',
    expected: 'DENY',
    payload: {
      pendingCommission: 5000000,
    },
  },
  ownerUpdatingOwnCommissionBalance: {
    description: 'Reject owner attempting to modify pendingCommission or paidCommission on update',
    expected: 'DENY',
    payload: {
      pendingCommission: 999999,
    },
  },
  spoofedTimestamp: {
    description: 'Reject client-spoofed createdAt or updatedAt != request.time',
    expected: 'DENY',
    payload: {
      createdAt: '2020-01-01T00:00:00Z',
    },
  },
  oversizedStringPayload: {
    description: 'Reject displayName or bankAccountNumber exceeding max length bounds',
    expected: 'DENY',
    payload: {
      displayName: 'A'.repeat(200),
    },
  },
  crossTenantPiiRead: {
    description: 'Reject User A reading /affiliates/UserB (protects email and bankAccountNumber PII)',
    expected: 'DENY',
  },
};
