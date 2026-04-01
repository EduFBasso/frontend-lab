export type IconName =
  | 'alert'
  | 'calendar'
  | 'check'
  | 'chat'
  | 'clock'
  | 'edit'
  | 'email'
  | 'eye1'
  | 'file'
  | 'money'
  | 'phone'
  | 'star'
  | 'trash'
  | 'x'
  | 'user'

type AppIconProps = {
  name: IconName
  size?: number
}

export const iconNames: IconName[] = [
  'eye1',
  'check',
  'x',
  'edit',
  'chat',
  'phone',
  'email',
  'calendar',
  'clock',
  'money',
  'file',
  'alert',
  'star',
  'trash',
  'user',
]

const icons: Record<IconName, React.ReactNode> = {
  alert: (
    <path d="M12 4.25 20 18H4l8-13.75ZM12 9.5v3.75m0 3.25h.01" />
  ),
  calendar: (
    <path d="M7.5 3.75v3m9-3v3M4.75 8.25h14.5M6.5 5.25h11a1.75 1.75 0 0 1 1.75 1.75v10.5A1.75 1.75 0 0 1 17.5 19.25h-11a1.75 1.75 0 0 1-1.75-1.75V7A1.75 1.75 0 0 1 6.5 5.25Z" />
  ),
  check: (
    <path d="m5.5 12.5 4 4L18.5 7.5" />
  ),
  chat: (
    <path d="M4 5.75A2.75 2.75 0 0 1 6.75 3h10.5A2.75 2.75 0 0 1 20 5.75v6.5A2.75 2.75 0 0 1 17.25 15H10l-4.5 4v-4H6.75A2.75 2.75 0 0 1 4 12.25z" />
  ),
  clock: (
    <path d="M12 4.25a7.75 7.75 0 1 1 0 15.5 7.75 7.75 0 0 1 0-15.5Zm0 3.25v4.5l2.75 1.75" />
  ),
  edit: (
    <path d="m15.2 4.2 2.6 2.6m-9.85 10.1H5.1v-2.85L14.7 4.45a1.5 1.5 0 0 1 2.12 0l1.73 1.73a1.5 1.5 0 0 1 0 2.12z" />
  ),
  email: (
    <path d="M4.75 6.25h14.5v11.5H4.75zm.5.5 6.75 5.25 6.75-5.25" />
  ),
  eye1: (
    <path d="M2.75 12s3.25-5 9.25-5 9.25 5 9.25 5-3.25 5-9.25 5-9.25-5-9.25-5Zm9.25-2.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z" />
  ),
  file: (
    <path d="M8 3.75h5.75l4.25 4.25v12a1.25 1.25 0 0 1-1.25 1.25H8A1.25 1.25 0 0 1 6.75 20V5A1.25 1.25 0 0 1 8 3.75Zm5.5.5V8.5h4.25" />
  ),
  money: (
    <path d="M12 5.25v13.5m3.75-10.5c0-1.1-1.57-2-3.5-2s-3.5.9-3.5 2 1.57 2 3.5 2 3.5.9 3.5 2-1.57 2-3.5 2-3.5-.9-3.5-2" />
  ),
  phone: (
    <path d="M7.75 4.75h2l1 3.75-1.5 1.5a13.08 13.08 0 0 0 4.75 4.75l1.5-1.5 3.75 1v2a1.5 1.5 0 0 1-1.5 1.5c-7.18 0-13-5.82-13-13a1.5 1.5 0 0 1 1.5-1.5Z" />
  ),
  star: (
    <path d="m12 4.5 2.3 4.66 5.15.75-3.72 3.63.88 5.12L12 16.24 7.4 18.66l.88-5.12-3.72-3.63 5.15-.75z" />
  ),
  trash: (
    <path d="M5.75 7.25h12.5m-9.5 0v9m6-9v9M9 4.75h6l.75 2.5H8.25zm-1.5 0h10.5v13.5A1.75 1.75 0 0 1 15.5 20.5h-7A1.75 1.75 0 0 1 6.75 18.75z" />
  ),
  x: (
    <path d="m6.5 6.5 11 11m0-11-11 11" />
  ),
  user: (
    <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8m-6.25 7.25c0-3.18 2.89-5.75 6.25-5.75s6.25 2.57 6.25 5.75" />
  ),
}

export function AppIcon({ name, size = 18 }: AppIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  )
}