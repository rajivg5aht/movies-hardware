import React from "react";

export type IconName =
  | "arrow"
  | "chevron"
  | "phone"
  | "message"
  | "pin"
  | "menu"
  | "close"
  | "search"
  | "pipe"
  | "shield"
  | "layers"
  | "building"
  | "check"
  | "plus"
  | "home"
  | "clock"
  | "users"
  | "star"
  | "waterSaving"
  | "smartControls"
  | "advancedFinishes"
  | "sustainableManufacturing"
  | "truck"
  | "whatsapp"
  | "cart"
  | "profile";

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: name === "whatsapp" ? "0 0 448 512" : "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    chevron: <path d="m7 10 5 5 5-5" />,
    phone: (
      <path d="M5.2 4.8 8.1 4l1.7 4-1.9 1.4a15.1 15.1 0 0 0 6.7 6.7l1.4-1.9 4 1.7-.8 2.9c-.3 1-1.4 1.6-2.4 1.4C9.9 19 5 14.1 3.8 7.2c-.2-1 .4-2.1 1.4-2.4Z" />
    ),
    message: (
      <>
        <path d="M20 11.5a7.8 7.8 0 0 1-8 7.5c-1.1 0-2.1-.2-3-.6L4 20l1.6-4.2A7.2 7.2 0 0 1 4 11.5 7.8 7.8 0 0 1 12 4a7.8 7.8 0 0 1 8 7.5Z" />
        <path d="M8 12h.01M12 12h.01M16 12h.01" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4 4" />
      </>
    ),
    pipe: (
      <>
        <path d="M5 5v5h4v4H5v5h14v-5h-4v-4h4V5H5Z" />
        <path d="M9 10h6v4H9z" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 19 6v5c0 4.7-2.8 8.1-7 10-4.2-1.9-7-5.3-7-10V6l7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </>
    ),
    building: (
      <>
        <path d="M4 21V5l8-3 8 3v16" />
        <path d="M8 21v-4h8v4M8 7h.01M12 7h.01M16 7h.01M8 11h.01M12 11h.01M16 11h.01" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    plus: (
      <>
        <path d="M12 5v14M5 12h14" />
      </>
    ),
    home: (
      <>
        <path d="m3 12 9-8 9 8" />
        <path d="M5 10v9a1 1 0 0 0 1 1h4v-5h4v5h4a1 1 0 0 0 1-1v-9" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    star: (
      <path d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2Z" />
    ),
    waterSaving: (
      <>
        <path d="M12 2.5c-1.9 2.7-3.5 4.6-3.5 6.7a3.5 3.5 0 0 0 7 0c0-2.1-1.6-4-3.5-6.7Z" />
        <path d="M2.5 15.5h5.2l2.5-1.7a2.5 2.5 0 0 1 2.7.1l2.1 1.4 4.6-2.4a1.8 1.8 0 0 1 1.9 3.1l-6.8 4.3a4.5 4.5 0 0 1-2.4.7H7.2l-4.7 1.4Z" />
        <path d="M2.5 15.5v6.8" />
      </>
    ),
    smartControls: (
      <>
        <path d="M5 6a10 10 0 0 1 14 0M8 9a5.7 5.7 0 0 1 8 0" />
        <path d="M5 14v7M12 11v10M19 14v7" />
        <circle cx="5" cy="14" r="1.8" />
        <circle cx="12" cy="15" r="1.8" />
        <circle cx="19" cy="18" r="1.8" />
      </>
    ),
    advancedFinishes: (
      <>
        <path d="M4 12h16l-.7 5a4 4 0 0 1-4 3.5H8.7a4 4 0 0 1-4-3.5L4 12Z" />
        <path d="M4 12V8a2 2 0 0 1 4 0v1M6.5 20.5V22M17.5 20.5V22M3 22h18" />
        <path d="M12 2v3M9 4.5 10 6M15 4.5 14 6M8 12v-2h8v2" />
      </>
    ),
    sustainableManufacturing: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 19v-8M12 14c-3.6 0-5.2-1.6-5.2-4.2 3.5 0 5.2 1.5 5.2 4.2ZM12 11.5c0-3.3 1.7-5 4.8-5.2 0 3.4-1.7 5.2-4.8 5.2ZM8 18h8" />
      </>
    ),
    truck: (
      <>
        <path d="M1 3h15v13H1zM16 8h4l3 4v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </>
    ),
    whatsapp: (
      // Font Awesome Free 6.7.2 by Fonticons, Inc.; CC BY 4.0:
      // https://fontawesome.com/license/free
      <path
        fill="currentColor"
        stroke="none"
        d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"
      />
    ),
    cart: (
      <>
        <path d="M5 8h14l1 12H4L5 8Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </>
    ),
    profile: (
      <>
        <circle cx="12" cy="8" r="3.25" />
        <path d="M5 21a7 7 0 0 1 14 0" />
      </>
    ),
  };
  return <svg {...common}>{paths[name]}</svg>;
}
