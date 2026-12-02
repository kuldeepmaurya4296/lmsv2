export function BellIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}



export function DownArrowIcon(props) {
  return (
    <svg
      {...props}
      width="7"
      height="6"
      viewBox="0 0 7 6"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M3.5 6L6.53109 0.75H0.468911L3.5 6Z" fill="#646464" />
    </svg>
  );
}
export function ArrowRightIcon(props) {
  return (
    <svg
      {...props}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.68815 18.3333L5.20898 16.8542L12.0632 9.99999L5.20898 3.14582L6.68815 1.66666L15.0215 9.99999L6.68815 18.3333Z"
        fill="currentColor"
      />
    </svg>
  );
}
export function ArrowLeftIcon(props) {
  return (
    <svg
      {...props}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M13.3118 18.3333L14.791 16.8542L7.93685 9.99999L14.791 3.14582L13.3118 1.66666L4.97852 9.99999L13.3118 18.3333Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Filter(props) {
  return (
    <svg
      {...props}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8.77083 17.4485V12.6985H10.3542V14.2818H16.6875V15.8652H10.3542V17.4485H8.77083ZM2.4375 15.8652V14.2818H7.1875V15.8652H2.4375ZM5.60417 12.6985V11.1152H2.4375V9.53182H5.60417V7.94849H7.1875V12.6985H5.60417ZM8.77083 11.1152V9.53182H16.6875V11.1152H8.77083ZM11.9375 7.94849V3.19849H13.5208V4.78182H16.6875V6.36515H13.5208V7.94849H11.9375ZM2.4375 6.36515V4.78182H10.3542V6.36515H2.4375Z"
        fill="#5F6368"
      />
    </svg>
  );
}

export function SortBy(props) {
  return (
    <svg
      {...props}
      width="19"
      height="19"
      viewBox="0 0 19 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.0625 10.5735V5.19224L4.13125 7.12349L3.0625 6.07349L6.8125 2.32349L10.5625 6.07349L9.49375 7.12349L7.5625 5.19224V10.5735H6.0625ZM11.3125 17.3235L7.5625 13.5735L8.63125 12.5235L10.5625 14.4547V9.07349H12.0625V14.4547L13.9938 12.5235L15.0625 13.5735L11.3125 17.3235Z"
        fill="#5F6368"
      />
    </svg>
  );
}

export function SearchIcon2(props) {
  return (
    <svg
      {...props}
      width="34"
      height="33"
      viewBox="0 0 34 33"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M27.7725 28.8744L18.8475 20.2119C18.1392 20.7619 17.3246 21.1973 16.4038 21.5181C15.4829 21.839 14.5031 21.9994 13.4642 21.9994C10.8906 21.9994 8.71246 21.1343 6.92982 19.4041C5.14718 17.6739 4.25586 15.5598 4.25586 13.0619C4.25586 10.564 5.14718 8.44991 6.92982 6.7197C8.71246 4.98949 10.8906 4.12439 13.4642 4.12439C16.0378 4.12439 18.2159 4.98949 19.9986 6.7197C21.7812 8.44991 22.6725 10.564 22.6725 13.0619C22.6725 14.0702 22.5072 15.0213 22.1767 15.915C21.8461 16.8088 21.3975 17.5994 20.8309 18.2869L29.7559 26.9494L27.7725 28.8744ZM13.4642 19.2494C15.235 19.2494 16.7402 18.6478 17.9798 17.4447C19.2194 16.2416 19.8392 14.7806 19.8392 13.0619C19.8392 11.3431 19.2194 9.8822 17.9798 8.67908C16.7402 7.47595 15.235 6.87439 13.4642 6.87439C11.6934 6.87439 10.1882 7.47595 8.94857 8.67908C7.70898 9.8822 7.08919 11.3431 7.08919 13.0619C7.08919 14.7806 7.70898 16.2416 8.94857 17.4447C10.1882 18.6478 11.6934 19.2494 13.4642 19.2494Z"
        fill="#5F6368"
      />
    </svg>
  );
}
export function Star(props) {
  const { className, ...rest } = props;
  return (
    <svg
      className={className}
      width="22"
      height="20"
      viewBox="0 0 22 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <path
        d="M10.7967 -0.000976562L13.2488 7.54572L21.1838 7.54572L14.7642 12.2098L17.2163 19.7565L10.7967 15.0924L4.37708 19.7565L6.82915 12.2098L0.409545 7.54572L8.34462 7.54572L10.7967 -0.000976562Z"
        fill="#047857"
      />
    </svg>
  );
}

export function ThreeDots(props) {
  return (
    <svg
      {...props}
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className=" cursor-pointer"
    >
      <path
        d="M12.9941 16.001C12.9941 17.655 14.3401 19.001 15.9941 19.001C17.6481 19.001 18.9941 17.655 18.9941 16.001C18.9941 14.347 17.6481 13.001 15.9941 13.001C14.3401 13.001 12.9941 14.347 12.9941 16.001Z"
        fill="#646464"
      />
      <path
        d="M12.9941 26.001C12.9941 27.655 14.3401 29.001 15.9941 29.001C17.6481 29.001 18.9941 27.655 18.9941 26.001C18.9941 24.347 17.6481 23.001 15.9941 23.001C14.3401 23.001 12.9941 24.347 12.9941 26.001Z"
        fill="#646464"
      />
      <path
        d="M12.9941 5.99902C12.9941 7.65302 14.3401 8.99902 15.9941 8.99902C17.6481 8.99902 18.9941 7.65302 18.9941 5.99902C18.9941 4.34502 17.6481 2.99902 15.9941 2.99902C14.3401 2.99902 12.9941 4.34502 12.9941 5.99902Z"
        fill="#646464"
      />
    </svg>
  );
}

export function EditIcon(props) {
  return (
    <svg
      {...props}
      width="23"
      height="23"
      viewBox="0 0 23 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_576_14921)">
        <rect width="23" height="23" fill="white" />
        <path
          d="M20.7335 6.10075C20.2859 5.36091 19.7339 4.63641 19.0583 3.96462C18.375 3.28612 17.638 2.73029 16.8838 2.2837L18.2083 0.958328C18.2083 0.958328 20.1249 0.958328 21.0833 1.91666C22.0416 2.87499 22.0416 4.79166 22.0416 4.79166L20.7335 6.10075ZM9.58325 17.25H5.74992V13.4167L6.20992 12.9567C6.98904 13.3256 7.76338 13.8441 8.46009 14.5398C9.15775 15.2385 9.67525 16.0109 10.0433 16.79L9.58325 17.25ZM19.6266 7.20666L11.1492 15.6831C10.7016 14.9442 10.1496 14.2178 9.474 13.547C8.79167 12.8675 8.05375 12.3127 7.29954 11.8661L15.7933 3.37333C16.5724 3.74037 17.3467 4.25883 18.0434 4.95554C18.742 5.6532 19.2595 6.42754 19.6266 7.20666ZM3.83325 3.83333V19.1667H19.1666V12.4583L22.0416 9.54691V20.125C22.0416 21.184 21.1829 22.0417 20.1249 22.0417H2.87492C1.81692 22.0417 0.958252 21.184 0.958252 20.125V2.87499C0.958252 1.81699 1.81692 0.958328 2.87492 0.958328H13.4262L10.5502 3.83333H3.83325Z"
          fill="#686666"
        />
      </g>
      <defs>
        <clipPath id="clip0_576_14921">
          <rect width="23" height="23" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function AllSelectIcon(props) {
  return (
    <svg
      {...props}
      width="21"
      height="21"
      viewBox="0 0 21 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_576_14932)">
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M0 2.33333H2.33333V0C1.05 0 0 1.05 0 2.33333ZM0 11.6667H2.33333V9.33333H0V11.6667ZM4.66667 21H7V18.6667H4.66667V21ZM0 7H2.33333V4.66667H0V7ZM11.6667 0H9.33333V2.33333H11.6667V0ZM18.6667 0V2.33333H21C21 1.05 19.95 0 18.6667 0ZM2.33333 21V18.6667H0C0 19.95 1.05 21 2.33333 21ZM0 16.3333H2.33333V14H0V16.3333ZM7 0H4.66667V2.33333H7V0ZM9.33333 21H11.6667V18.6667H9.33333V21ZM18.6667 11.6667H21V9.33333H18.6667V11.6667ZM18.6667 21C19.95 21 21 19.95 21 18.6667H18.6667V21ZM18.6667 7H21V4.66667H18.6667V7ZM18.6667 16.3333H21V14H18.6667V16.3333ZM14 21H16.3333V18.6667H14V21ZM14 2.33333H16.3333V0H14V2.33333ZM4.66667 16.3333H16.3333V4.66667H4.66667V16.3333ZM7 7H14V14H7V7Z"
          fill="#686666"
        />
      </g>
      <defs>
        <clipPath id="clip0_576_14932">
          <rect width="21" height="21" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function DeleteIcon(props) {
  return (
    <svg
      {...props}
      width="21"
      height="22"
      viewBox="0 0 21 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16.5376 7.33333H4.46262C3.93762 7.33333 3.50012 7.79166 3.58762 8.34166L4.98762 20.35C5.07512 21.2667 5.86262 21.9083 6.73762 21.9083H14.1751C15.0501 21.9083 15.8376 21.2667 15.9251 20.35L17.3251 8.34166C17.4126 7.79166 17.0626 7.33333 16.5376 7.33333Z"
        fill="#686666"
      />
      <path
        d="M17.5 1.83333H13.125C13.125 0.825 12.3375 0 11.375 0H9.625C8.6625 0 7.875 0.825 7.875 1.83333H3.5C2.5375 1.83333 1.75 2.65833 1.75 3.66667V4.58333C1.75 5.13333 2.1 5.5 2.625 5.5H18.375C18.9 5.5 19.25 5.13333 19.25 4.58333V3.66667C19.25 2.65833 18.4625 1.83333 17.5 1.83333Z"
        fill="#686666"
      />
    </svg>
  );
}

export function BookIcon(props) {
  return (
    <svg
    {...props}
      width="29"
      height="29"
      viewBox="0 0 29 29"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7.25 26.5833C6.24306 26.5833 5.38715 26.2309 4.68229 25.526C3.97743 24.8212 3.625 23.9653 3.625 22.9583V6.04166C3.625 5.03471 3.97743 4.17881 4.68229 3.47395C5.38715 2.76909 6.24306 2.41666 7.25 2.41666H20.5417V21.75H7.25C6.90764 21.75 6.62066 21.8658 6.38906 22.0974C6.15747 22.329 6.04167 22.616 6.04167 22.9583C6.04167 23.3007 6.15747 23.5877 6.38906 23.8193C6.62066 24.0509 6.90764 24.1667 7.25 24.1667H22.9583V4.83332H25.375V26.5833H7.25ZM10.875 19.3333H18.125V4.83332H10.875V19.3333ZM8.45833 19.3333V4.83332H7.25C6.90764 4.83332 6.62066 4.94912 6.38906 5.18072C6.15747 5.41232 6.04167 5.6993 6.04167 6.04166V19.5448C6.24306 19.4844 6.43941 19.434 6.63073 19.3937C6.82205 19.3535 7.02847 19.3333 7.25 19.3333H8.45833Z"
        fill="currentColor"
      />
    </svg>
  );
}
export function PopupCloseButton(props) {
  return (
    <svg
      {...props}
      width="17"
      height="17"
      viewBox="0 0 17 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1.7 17L0 15.3L6.8 8.5L0 1.7L1.7 0L8.5 6.8L15.3 0L17 1.7L10.2 8.5L17 15.3L15.3 17L8.5 10.2L1.7 17Z"
        fill="white"
      />
    </svg>
  );
}

export function BotIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 8V4H8" />
      <rect width="16" height="12" x="4" y="8" rx="2" />
      <path d="M2 14h2" />
      <path d="M20 14h2" />
      <path d="M15 13v2" />
      <path d="M9 13v2" />
    </svg>
  );
}

export function CalendarIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  );
}

export function HomeIcon(props) {
  return (
    <svg
      {...props}
      width="25"
      height="27"
      viewBox="0 0 25 27"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3.75065 23.7083H8.12565V14.9583H16.8757V23.7083H21.2507V10.5833L12.5007 4.02083L3.75065 10.5833V23.7083ZM0.833984 26.625V9.125L12.5007 0.375L24.1673 9.125V26.625H13.959V17.875H11.0423V26.625H0.833984Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BadgeIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
    </svg>
  );
}

export function LeafIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

export function MenuIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

export function MountainIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
    </svg>
  );
}

export function PieChartIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
      <path d="M22 12A10 10 0 0 0 12 2v10z" />
    </svg>
  );
}

export function SearchIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

export function SettingsIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function UsersIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export function VideoIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m22 8-6 4 6 4V8Z" />
      <rect width="14" height="12" x="2" y="6" rx="2" ry="2" />
    </svg>
  );
}

export function PlayerIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="21"
      height="15"
      fill="none"
      viewBox="0 0 21 15"
    >
      <rect
        width="18.3"
        height="12.2"
        x="1.161"
        y="1.291"
        fill="#fff"
        stroke="#047857"
        strokeWidth="1.743"
        rx="2.614"
      ></rect>
      <path
        fill="#047857"
        d="M14.232 7.391L7.696 3.618v7.546l6.536-3.773z"
      ></path>
    </svg>
  );
}

export function ChapterIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="19"
      fill="none"
      viewBox="0 0 16 19"
    >
      <rect
        width="13.071"
        height="16.97"
        x="1.775"
        y="1.037"
        fill="#fff"
        stroke="#047857"
        strokeWidth="1.743"
        rx="2.614"
      ></rect>
      <path
        stroke="#047857"
        strokeLinecap="round"
        strokeWidth="1.743"
        d="M4.39 4.522h7.842M4.39 11.494h7.842M4.39 14.98h5.228M4.39 8.008h7.842"
      ></path>
    </svg>
  );
}
