'use client';

// The initializeFirebase function has been moved to client-provider.tsx
// to ensure it is only ever executed on the client.

export * from './provider';
export * from './client-provider';
export * from './config';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './errors';
export * from './error-emitter';
