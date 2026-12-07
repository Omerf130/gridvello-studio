const email = process.env.SUPPORT_EMAIL?.trim();

export const supportEmail = email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : undefined;
