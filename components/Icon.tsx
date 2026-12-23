const PATHS = {
  wa: (
    <path
      fill="currentColor"
      d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.300-.9.900-.9 2.200s.9 2.500 1.100 2.700c.1.2 1.800 2.800 4.400 3.900 1.600.7 2.300.8 3.100.6.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.5-.3Z"
    />
  ),
  ig: (
    <g fill="none" stroke="currentColor" strokeWidth="1.9">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <path d="M17.3 6.7h.01" strokeWidth="2.6" strokeLinecap="round" />
    </g>
  ),
  ph: (
    <g fill="none" stroke="currentColor" strokeWidth="1.9">
      <rect x="6" y="2.5" width="12" height="19" rx="3" />
      <path d="M10.5 18.5h3" strokeLinecap="round" />
    </g>
  ),
  pc: (
    <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8" />
    </g>
  ),
  apple: (
    <path
      fill="currentColor"
      d="M16.365 12.695c-.022-2.203 1.801-3.266 1.883-3.317-1.028-1.503-2.626-1.708-3.192-1.732-1.356-.138-2.652.8-3.341.8-.69 0-1.751-.781-2.882-.76-1.482.022-2.851.863-3.614 2.19-1.545 2.68-.395 6.648 1.108 8.821.736 1.064 1.612 2.259 2.762 2.216 1.11-.044 1.531-.717 2.874-.717 1.342 0 1.722.717 2.893.695 1.196-.022 1.953-1.084 2.683-2.151.847-1.238 1.196-2.438 1.216-2.5-.026-.011-2.333-.895-2.39-3.545ZM14.17 6.235c.611-.74 1.024-1.768.911-2.795-.881.036-1.95.588-2.581 1.326-.565.653-1.06 1.701-.927 2.707.983.076 1.986-.499 2.597-1.238Z"
    />
  ),
  play: (
    <g>
      <path
        fill="#4285F4"
        d="M3.609 2.814A1.5 1.5 0 0 0 3.25 3.8v16.4a1.5 1.5 0 0 0 .359.986l.058.055 9.188-9.188v-.216L3.667 2.759l-.058.055Z"
      />
      <path fill="#34A853" d="M15.915 15.115 12.855 12.055v-.11l3.06-3.06.069.04 3.627 2.06c1.036.588 1.036 1.552 0 2.14l-3.627 2.06-.069-.07Z" />
      <path fill="#FBBC04" d="m15.984 15.045-3.129-3.128-9.246 9.269c.342.362.905.407 1.542.045l10.833-6.186Z" />
      <path fill="#EA4335" d="M15.984 8.955 5.151 2.769c-.637-.362-1.2-.317-1.542.045l9.246 9.269 3.129-3.128Z" />
    </g>
  ),
  shield: (
    <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 5 6v5.5c0 4.5 3 8.2 7 9.5 4-1.3 7-5 7-9.5V6l-7-3Z" />
      <path d="m9.2 12.2 1.9 1.9 3.8-4" />
    </g>
  ),
  menu: <path d="M4 8h16M4 16h16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />,
  close: <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />,
};

export function Icon({ name }: { name: keyof typeof PATHS }) {
  return (
    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
