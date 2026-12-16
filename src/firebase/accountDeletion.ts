export interface AccountDeletionOperations {
  deleteFirestoreData: () => Promise<void>;
  deleteAuthenticationAccount: () => Promise<void>;
}

/**
 * Executes irreversible account-deletion steps in order.
 * Firestore and Firebase Authentication do not share a transaction boundary;
 * an Auth failure after Firestore cleanup is surfaced as partial completion.
 */
export async function runAccountDeletion(
  operations: AccountDeletionOperations
): Promise<void> {
  await operations.deleteFirestoreData();

  try {
    await operations.deleteAuthenticationAccount();
  } catch {
    throw new Error(
      'Your cloud data was deleted, but your sign-in account could not be deleted. Sign in again and retry account deletion.'
    );
  }
}
