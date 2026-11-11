/**
 * The data-rights page's list of rights, moved out of `pages/DataRights.tsx`
 * unchanged so the prerendered document lists the same six rights in the same
 * words the page does.
 */
export const DATA_RIGHTS: { title: string; blurb: string }[] = [
  { title: "To be told", blurb: "What we hold, why, who else handles it and for how long — that is the Privacy Policy." },
  { title: "Access", blurb: "A copy of everything we hold about you. Download it below, immediately." },
  { title: "Correction", blurb: "Put right anything inaccurate or incomplete — file a request and say what is wrong." },
  { title: "Destruction", blurb: "Have your account and its data erased." },
  { title: "Portability", blurb: "Take it with you in a machine-readable file (the same download)." },
  { title: "Withdraw consent or object", blurb: "Unlink a parent, switch off analytics, or object to a use you did not expect." },
];
