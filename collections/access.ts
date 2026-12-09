import type { Access } from "payload";

export const authenticated: Access = ({ req: { user } }) => Boolean(user);

export const anyone: Access = () => true;

/** Logged-in editors can read drafts. Anonymous /api reads only see published docs. */
export const authenticatedOrPublished: Access = ({ req: { user } }) => {
  if (user) return true;
  return {
    _status: {
      equals: "published",
    },
  };
};
